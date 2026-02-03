/**
 * Nano Banana Pro Prompt Builder - API Integration Module
 *
 * Handles communication with Google AI Studio / Gemini API
 * and provides a model-agnostic interface for LLM-powered refinement.
 */

const NB_API = (() => {
  'use strict';

  const PRO_MODEL_ID = 'gemini-3-pro-image-preview';
  const FLASH_MODEL_ID = 'gemini-2.5-flash';

  let _apiKey = '';
  let _isConnected = false;
  let _requestQueue = [];
  let _batchMode = false;

  // ─── API Key Management ───
  function setApiKey(key) {
    _apiKey = key;
    _isConnected = !!key;
    _saveKeyToStorage(key);
    return _isConnected;
  }

  function getApiKey() {
    return _apiKey;
  }

  function isConnected() {
    return _isConnected;
  }

  function loadSavedKey() {
    try {
      const saved = localStorage.getItem('nb_api_key');
      if (saved) {
        _apiKey = saved;
        _isConnected = true;
      }
    } catch (e) {
      // Storage not available
    }
    return _isConnected;
  }

  function _saveKeyToStorage(key) {
    try {
      if (key) {
        localStorage.setItem('nb_api_key', key);
      } else {
        localStorage.removeItem('nb_api_key');
      }
    } catch (e) {
      // Storage not available
    }
  }

  // ─── Generate Image via Gemini API ───
  async function generateImage(scene, options = {}) {
    if (!_apiKey) {
      throw new Error('API key not configured. Please set your Google AI Studio API key.');
    }

    const payload = PromptEngine.buildApiPayload(scene, options.includeThinking !== false);
    const textPrompt = payload._text_prompt;
    const modelId = options.model || PRO_MODEL_ID;

    const requestBody = {
      contents: [{
        parts: [{ text: textPrompt }]
      }],
      generationConfig: {
        responseMimeType: 'image/png',
        responseModalities: ['IMAGE'],
      }
    };

    // Add image config
    if (scene.meta.aspect_ratio) {
      requestBody.generationConfig.imageConfig = {
        aspectRatio: scene.meta.aspect_ratio.replace(':', ':')
      };
    }

    // Add thinking config for Pro model
    if (modelId === PRO_MODEL_ID && options.includeThinking !== false) {
      requestBody.generationConfig.thinkingConfig = {
        includeThoughts: true
      };
    }

    // Add reference images if present
    if (scene.input_images && scene.input_images.length > 0) {
      for (const img of scene.input_images) {
        if (img.data) {
          requestBody.contents[0].parts.push({
            inlineData: {
              mimeType: img.mimeType || 'image/png',
              data: img.data
            }
          });
        }
      }
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${_apiKey}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`API Error ${response.status}: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      return _parseImageResponse(data, scene);
    } catch (error) {
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        throw new Error('Network error. Check your internet connection and API key.');
      }
      throw error;
    }
  }

  // ─── Parse image generation response ───
  function _parseImageResponse(data, scene) {
    const result = {
      success: false,
      images: [],
      thoughts: null,
      metadata: {
        model: scene.meta.model,
        timestamp: new Date().toISOString(),
        prompt: PromptEngine.buildTextPrompt(scene)
      }
    };

    if (data.candidates && data.candidates.length > 0) {
      for (const candidate of data.candidates) {
        if (candidate.content && candidate.content.parts) {
          for (const part of candidate.content.parts) {
            if (part.inlineData) {
              result.images.push({
                data: part.inlineData.data,
                mimeType: part.inlineData.mimeType,
                dataUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`
              });
              result.success = true;
            }
            if (part.thought) {
              result.thoughts = part.thought;
            }
          }
        }
      }
    }

    return result;
  }

  // ─── Batch generation for cost savings ───
  async function generateBatch(scenes, options = {}) {
    _batchMode = true;
    const results = [];
    const concurrency = options.concurrency || 2;
    const delay = options.delayMs || 1000;

    for (let i = 0; i < scenes.length; i += concurrency) {
      const batch = scenes.slice(i, i + concurrency);
      const batchPromises = batch.map(scene => generateImage(scene, options).catch(err => ({
        success: false,
        error: err.message,
        scene
      })));

      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);

      // Rate limiting delay between batches
      if (i + concurrency < scenes.length) {
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    _batchMode = false;
    return results;
  }

  // ─── Generate storyboard (multi-angle) ───
  async function generateStoryboard(scene, options = {}) {
    const variants = PromptEngine.generateStoryboardVariants(scene);
    return generateBatch(variants, { ...options, concurrency: 1, delayMs: 2000 });
  }

  // ─── Generate sequential shots ───
  async function generateSequence(scene, progression, options = {}) {
    const variants = PromptEngine.generateSequentialShots(scene, progression);
    return generateBatch(variants, { ...options, concurrency: 1, delayMs: 2000 });
  }

  // ─── LLM Prompt Refinement ───
  async function refinePrompt(rawPrompt, options = {}) {
    if (!_apiKey) {
      throw new Error('API key not configured.');
    }

    const systemInstruction = `You are an expert AI prompt engineer specializing in text-to-image generation for the Gemini model (Nano Banana Pro). Your task is to take a rough prompt idea and transform it into a professional-grade, structured prompt.

Rules:
1. Add specific camera and lens details when appropriate
2. Include precise lighting descriptions
3. Specify materials, textures, and surface finishes
4. Add composition and framing instructions
5. Include atmospheric and environmental details
6. Maintain the original creative intent
7. Use professional photography/cinematography terminology
8. Structure the output as a clear, detailed prompt
9. If the prompt involves a person, add pose and expression details
10. End with quality indicators appropriate for professional output

Format your response as:
OPTIMIZED PROMPT:
[The refined prompt text]

SUGGESTIONS:
[2-3 brief suggestions for further improvement]`;

    const refinementModel = options.model || FLASH_MODEL_ID;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${refinementModel}:generateContent?key=${_apiKey}`;

    const requestBody = {
      contents: [{
        parts: [{ text: `Refine this prompt for high-quality image generation:\n\n"${rawPrompt}"` }]
      }],
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      },
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048
      }
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Refinement Error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return _parseRefinementResponse(text);
    } catch (error) {
      throw error;
    }
  }

  function _parseRefinementResponse(text) {
    const result = {
      optimizedPrompt: '',
      suggestions: []
    };

    const promptMatch = text.match(/OPTIMIZED PROMPT:\s*([\s\S]*?)(?=SUGGESTIONS:|$)/i);
    if (promptMatch) {
      result.optimizedPrompt = promptMatch[1].trim();
    } else {
      result.optimizedPrompt = text.trim();
    }

    const suggestionsMatch = text.match(/SUGGESTIONS:\s*([\s\S]*?)$/i);
    if (suggestionsMatch) {
      result.suggestions = suggestionsMatch[1]
        .split('\n')
        .map(s => s.replace(/^[-*\d.)\s]+/, '').trim())
        .filter(s => s.length > 0);
    }

    return result;
  }

  // ─── Validate API key ───
  async function validateApiKey(key) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
    try {
      const response = await fetch(endpoint);
      return response.ok;
    } catch {
      return false;
    }
  }

  // ─── Cost estimation ───
  function estimateCost(scene, count = 1) {
    const baseCost = scene.meta.model === PRO_MODEL_ID ? 0.04 : 0.01;
    const resolutionMultiplier = { '1k': 0.5, '2k': 1.0, '4k': 2.0 };
    const multiplier = resolutionMultiplier[scene.meta.resolution] || 1.0;
    const batchDiscount = count >= 10 ? 0.5 : 1.0;
    return {
      perImage: baseCost * multiplier,
      total: baseCost * multiplier * count * batchDiscount,
      currency: 'USD',
      batchDiscount: count >= 10 ? '50%' : 'none',
      note: 'Estimated. Actual costs may vary based on Google AI Studio pricing.'
    };
  }

  return {
    setApiKey,
    getApiKey,
    isConnected,
    loadSavedKey,
    validateApiKey,
    generateImage,
    generateBatch,
    generateStoryboard,
    generateSequence,
    refinePrompt,
    estimateCost,
    PRO_MODEL_ID,
    FLASH_MODEL_ID
  };
})();
