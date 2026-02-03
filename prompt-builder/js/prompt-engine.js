/**
 * Nano Banana Pro Prompt Builder - Prompt Engine
 *
 * Generates structured JSON scene blueprints and natural language prompts
 * from user-selected cinematography parameters.
 */

const PromptEngine = (() => {
  'use strict';

  // ─── Default scene state ───
  function createDefaultScene() {
    return {
      meta: {
        version: '2.0',
        generator: 'Nano Banana Pro Prompt Builder',
        aspect_ratio: '16:9',
        quality: 'production',
        resolution: '2k',
        seed: null,
        steps: 50,
        cfg_scale: 8,
        model: 'gemini-3-pro-image-preview'
      },
      style: {
        aesthetic: '',
        tone: '',
        era: '',
        effects: [],
        film_stock: null
      },
      subject: {
        id: null,
        type: 'person',
        description: '',
        age: '',
        gender: '',
        ethnicity: '',
        build: '',
        hair: '',
        expression: '',
        pose: '',
        clothing: '',
        accessories: ''
      },
      input_images: [],
      materials: {
        primary: '',
        secondary: '',
        texture: '',
        finish: ''
      },
      environment: {
        location: '',
        location_type: 'exterior',
        time_of_day: '',
        weather: '',
        season: '',
        atmosphere: ''
      },
      technical: {
        camera_body: null,
        lens_type: null,
        focal_length: '',
        aperture: '',
        color_science: ''
      },
      lighting: {
        style: null,
        source: null,
        secondary_sources: [],
        intensity: 'medium',
        color_temperature: '',
        shadow_density: ''
      },
      composition: {
        framing: null,
        angle: null,
        rule: null,
        focus_subject: 'primary',
        depth_of_field: '',
        position: 'centered'
      },
      text_overlay: {
        enabled: false,
        content: '',
        font_style: '',
        placement: ''
      },
      elements: [],
      custom_instructions: ''
    };
  }

  // ─── Build natural language prompt from scene ───
  function buildTextPrompt(scene) {
    const parts = [];

    // Opening with style/aesthetic
    if (scene.style.aesthetic) {
      parts.push(scene.style.aesthetic);
    }

    // Technical camera info
    const techParts = [];
    if (scene.technical.camera_body) {
      const cam = NB_CONFIG.getCameraById(scene.technical.camera_body);
      if (cam) techParts.push(`shot on ${cam.name}`);
    }
    if (scene.technical.lens_type) {
      const lens = NB_CONFIG.getLensById(scene.technical.lens_type);
      if (lens) techParts.push(`${lens.name} lens`);
    }
    if (scene.technical.focal_length) {
      techParts.push(scene.technical.focal_length);
    }
    if (scene.technical.aperture) {
      techParts.push(scene.technical.aperture);
    }
    if (techParts.length) {
      parts.push(techParts.join(', '));
    }

    // Composition / framing
    const compParts = [];
    if (scene.composition.framing) {
      const frame = NB_CONFIG.SHOT_GEOMETRY.find(s => s.id === scene.composition.framing);
      if (frame) compParts.push(frame.name);
    }
    if (scene.composition.angle) {
      const angle = NB_CONFIG.CAMERA_ANGLES.find(a => a.id === scene.composition.angle);
      if (angle) compParts.push(angle.name.toLowerCase());
    }
    if (scene.composition.rule) {
      const rule = NB_CONFIG.COMPOSITION_RULES.find(r => r.id === scene.composition.rule);
      if (rule) compParts.push(`${rule.name.toLowerCase()} composition`);
    }
    if (compParts.length) {
      parts.push(compParts.join(', '));
    }

    // Subject description
    if (scene.subject.description) {
      const subjectParts = [];
      if (scene.subject.age) subjectParts.push(scene.subject.age);
      if (scene.subject.gender) subjectParts.push(scene.subject.gender);
      if (scene.subject.ethnicity) subjectParts.push(scene.subject.ethnicity);
      subjectParts.push(scene.subject.description);
      if (scene.subject.build) subjectParts.push(scene.subject.build + ' build');
      if (scene.subject.hair) subjectParts.push(scene.subject.hair + ' hair');
      if (scene.subject.expression) subjectParts.push(scene.subject.expression + ' expression');
      if (scene.subject.pose) subjectParts.push(scene.subject.pose);
      if (scene.subject.clothing) subjectParts.push(`wearing ${scene.subject.clothing}`);
      if (scene.subject.accessories) subjectParts.push(`with ${scene.subject.accessories}`);
      parts.push(subjectParts.filter(Boolean).join(', '));
    }

    // Materials
    const matParts = [];
    if (scene.materials.primary) matParts.push(scene.materials.primary);
    if (scene.materials.texture) matParts.push(`${scene.materials.texture} texture`);
    if (scene.materials.finish) matParts.push(`${scene.materials.finish} finish`);
    if (matParts.length) {
      parts.push(matParts.join(', '));
    }

    // Environment
    const envParts = [];
    if (scene.environment.location) envParts.push(scene.environment.location);
    if (scene.environment.time_of_day) {
      const tod = NB_CONFIG.TIME_OF_DAY.find(t => t.id === scene.environment.time_of_day);
      if (tod) envParts.push(`at ${tod.name.toLowerCase()}`);
    }
    if (scene.environment.weather) envParts.push(scene.environment.weather);
    if (scene.environment.atmosphere) envParts.push(`${scene.environment.atmosphere} atmosphere`);
    if (envParts.length) {
      parts.push(envParts.join(', '));
    }

    // Lighting
    const lightParts = [];
    if (scene.lighting.style) {
      const ls = NB_CONFIG.LIGHTING_STYLES.find(l => l.id === scene.lighting.style);
      if (ls) lightParts.push(`${ls.name} lighting`);
    }
    if (scene.lighting.source) {
      const src = NB_CONFIG.LIGHT_SOURCES.find(s => s.id === scene.lighting.source);
      if (src) lightParts.push(`${src.name} light source`);
    }
    if (lightParts.length) {
      parts.push(lightParts.join(', '));
    }

    // Effects
    if (scene.style.effects && scene.style.effects.length) {
      const effectNames = scene.style.effects
        .map(id => {
          const e = NB_CONFIG.EFFECTS.find(ef => ef.id === id);
          return e ? e.name : null;
        })
        .filter(Boolean);
      if (effectNames.length) {
        parts.push(effectNames.join(', ') + ' effect');
      }
    }

    // Tone
    if (scene.style.tone) {
      parts.push(`${scene.style.tone} mood`);
    }

    // Custom instructions
    if (scene.custom_instructions) {
      parts.push(scene.custom_instructions);
    }

    // Quality suffix
    const qualitySuffix = _getQualitySuffix(scene.meta.quality);
    if (qualitySuffix) {
      parts.push(qualitySuffix);
    }

    return parts.filter(Boolean).join('. ') + '.';
  }

  // ─── Build JSON scene blueprint ───
  function buildJsonBlueprint(scene) {
    const blueprint = {};

    // Meta block
    blueprint.meta = {
      aspect_ratio: scene.meta.aspect_ratio,
      quality: scene.meta.quality,
      resolution: scene.meta.resolution,
      model: scene.meta.model
    };
    if (scene.meta.seed) blueprint.meta.seed = scene.meta.seed;
    if (scene.meta.steps) blueprint.meta.steps = scene.meta.steps;
    if (scene.meta.cfg_scale) blueprint.meta.cfg_scale = scene.meta.cfg_scale;

    // Style block
    if (scene.style.aesthetic || scene.style.tone || scene.style.effects.length) {
      blueprint.style = {};
      if (scene.style.aesthetic) blueprint.style.aesthetic = scene.style.aesthetic;
      if (scene.style.tone) blueprint.style.tone = scene.style.tone;
      if (scene.style.era) blueprint.style.era = scene.style.era;
      if (scene.style.effects.length) blueprint.style.effects = scene.style.effects;
      if (scene.style.film_stock) blueprint.style.film_stock = scene.style.film_stock;
    }

    // Technical block
    if (scene.technical.camera_body || scene.technical.lens_type) {
      blueprint.technical = {};
      if (scene.technical.camera_body) {
        const cam = NB_CONFIG.getCameraById(scene.technical.camera_body);
        if (cam) {
          blueprint.technical.camera = {
            body: cam.name,
            sensor: cam.sensor,
            color_science: cam.colorScience,
            grain: cam.grain
          };
        }
      }
      if (scene.technical.lens_type) {
        const lens = NB_CONFIG.getLensById(scene.technical.lens_type);
        if (lens) {
          blueprint.technical.lens = {
            type: lens.name,
            focal_range: lens.focalRange,
            distortion: lens.distortion
          };
        }
      }
      if (scene.technical.focal_length) blueprint.technical.focal_length = scene.technical.focal_length;
      if (scene.technical.aperture) blueprint.technical.aperture = scene.technical.aperture;
    }

    // Subject block
    if (scene.subject.description) {
      blueprint.subject = {};
      if (scene.subject.id) blueprint.subject.id = scene.subject.id;
      blueprint.subject.type = scene.subject.type;
      blueprint.subject.description = scene.subject.description;
      if (scene.subject.age) blueprint.subject.age = scene.subject.age;
      if (scene.subject.gender) blueprint.subject.gender = scene.subject.gender;
      if (scene.subject.ethnicity) blueprint.subject.ethnicity = scene.subject.ethnicity;
      if (scene.subject.build) blueprint.subject.build = scene.subject.build;
      if (scene.subject.hair) blueprint.subject.hair = scene.subject.hair;
      if (scene.subject.expression) blueprint.subject.expression = scene.subject.expression;
      if (scene.subject.pose) blueprint.subject.pose = scene.subject.pose;
      if (scene.subject.clothing) blueprint.subject.clothing = scene.subject.clothing;
      if (scene.subject.accessories) blueprint.subject.accessories = scene.subject.accessories;
    }

    // Input images
    if (scene.input_images.length) {
      blueprint.input_images = scene.input_images.map(img => ({
        path: img.path || img.name,
        usage_type: img.usage_type,
        strength: img.strength,
        description: img.description || ''
      }));
    }

    // Materials block
    if (scene.materials.primary || scene.materials.texture) {
      blueprint.materials = {};
      if (scene.materials.primary) blueprint.materials.primary = scene.materials.primary;
      if (scene.materials.secondary) blueprint.materials.secondary = scene.materials.secondary;
      if (scene.materials.texture) blueprint.materials.texture = scene.materials.texture;
      if (scene.materials.finish) blueprint.materials.finish = scene.materials.finish;
    }

    // Environment block
    if (scene.environment.location) {
      blueprint.environment = {
        location: scene.environment.location,
        type: scene.environment.location_type
      };
      if (scene.environment.time_of_day) {
        const tod = NB_CONFIG.TIME_OF_DAY.find(t => t.id === scene.environment.time_of_day);
        blueprint.environment.time_of_day = tod ? tod.name : scene.environment.time_of_day;
      }
      if (scene.environment.weather) blueprint.environment.weather = scene.environment.weather;
      if (scene.environment.season) blueprint.environment.season = scene.environment.season;
      if (scene.environment.atmosphere) blueprint.environment.atmosphere = scene.environment.atmosphere;
    }

    // Lighting block
    if (scene.lighting.style || scene.lighting.source) {
      blueprint.lighting = {};
      if (scene.lighting.style) {
        const ls = NB_CONFIG.LIGHTING_STYLES.find(l => l.id === scene.lighting.style);
        if (ls) {
          blueprint.lighting.style = ls.name;
          blueprint.lighting.mood = ls.mood;
          blueprint.lighting.shadow_density = ls.shadowDensity;
        }
      }
      if (scene.lighting.source) {
        const src = NB_CONFIG.LIGHT_SOURCES.find(s => s.id === scene.lighting.source);
        if (src) {
          blueprint.lighting.primary_source = src.name;
          blueprint.lighting.color_temperature = src.colorTemp;
        }
      }
      if (scene.lighting.intensity) blueprint.lighting.intensity = scene.lighting.intensity;
    }

    // Composition block
    if (scene.composition.framing || scene.composition.angle) {
      blueprint.composition = {};
      if (scene.composition.framing) {
        const frame = NB_CONFIG.SHOT_GEOMETRY.find(s => s.id === scene.composition.framing);
        if (frame) {
          blueprint.composition.framing = frame.name;
        }
      }
      if (scene.composition.angle) {
        const angle = NB_CONFIG.CAMERA_ANGLES.find(a => a.id === scene.composition.angle);
        if (angle) {
          blueprint.composition.angle = angle.name;
        }
      }
      if (scene.composition.rule) {
        const rule = NB_CONFIG.COMPOSITION_RULES.find(r => r.id === scene.composition.rule);
        if (rule) {
          blueprint.composition.rule = rule.name;
        }
      }
      if (scene.composition.position) blueprint.composition.subject_position = scene.composition.position;
      if (scene.composition.depth_of_field) blueprint.composition.depth_of_field = scene.composition.depth_of_field;
    }

    // Text overlay block
    if (scene.text_overlay.enabled && scene.text_overlay.content) {
      blueprint.text_overlay = {
        content: scene.text_overlay.content,
        style: scene.text_overlay.font_style || 'clean modern',
        placement: scene.text_overlay.placement || 'centered'
      };
    }

    // Elements (character consistency)
    if (scene.elements.length) {
      blueprint.elements = scene.elements.map(el => ({
        id: el.id,
        type: el.type,
        reference_image: el.reference,
        lock_attributes: el.lockAttributes,
        influence: el.influence
      }));
    }

    return blueprint;
  }

  // ─── Generate multi-angle storyboard variants ───
  function generateStoryboardVariants(scene) {
    const shots = [
      { framing: 'extreme_wide', angle: 'eye_level', label: 'Establishing Shot' },
      { framing: 'medium', angle: 'eye_level', label: 'Medium Shot' },
      { framing: 'close_up', angle: 'eye_level', label: 'Close-Up' },
      { framing: 'pov', angle: 'eye_level', label: 'POV Shot' },
    ];

    return shots.map(shot => {
      const variant = JSON.parse(JSON.stringify(scene));
      variant.composition.framing = shot.framing;
      variant.composition.angle = shot.angle;
      variant._storyboard_label = shot.label;
      return variant;
    });
  }

  // ─── Generate "Four More Shots" sequential progression ───
  function generateSequentialShots(scene, actionProgression) {
    if (!actionProgression || actionProgression.length === 0) {
      actionProgression = [
        'beginning the action',
        'mid-action progression',
        'climactic moment',
        'resolution of the scene'
      ];
    }

    return actionProgression.map((action, i) => {
      const variant = JSON.parse(JSON.stringify(scene));
      variant.custom_instructions = `Sequential shot ${i + 1} of ${actionProgression.length}: ${action}. ${scene.custom_instructions || ''}`.trim();
      variant._sequence_index = i + 1;
      variant._sequence_action = action;
      return variant;
    });
  }

  // ─── Generate scene variation (swap one block) ───
  function generateVariation(scene, block, newValues) {
    const variant = JSON.parse(JSON.stringify(scene));
    if (variant[block]) {
      Object.assign(variant[block], newValues);
    }
    return variant;
  }

  // ─── E-commerce product carousel ───
  function generateProductCarousel(scene, environments) {
    if (!environments) {
      environments = [
        { location: 'minimalist white studio', time: 'midday' },
        { location: 'sunny garden terrace', time: 'golden_morning' },
        { location: 'modern living room', time: 'afternoon' },
        { location: 'urban outdoor setting', time: 'golden_evening' },
      ];
    }

    return environments.map((env, i) => {
      const variant = JSON.parse(JSON.stringify(scene));
      variant.environment.location = env.location;
      variant.environment.time_of_day = env.time;
      variant._carousel_index = i + 1;
      return variant;
    });
  }

  // ─── Optimize prompt for specific platform ───
  function optimizeForPlatform(scene, platformId) {
    const preset = NB_CONFIG.SOCIAL_PRESETS[platformId];
    if (!preset) return scene;

    const variant = JSON.parse(JSON.stringify(scene));
    variant.meta.aspect_ratio = preset.aspectRatio;
    variant.style.tone = variant.style.tone || preset.tones[0];

    return variant;
  }

  // ─── Build Gemini API request payload ───
  function buildApiPayload(scene, includeThinking) {
    const textPrompt = buildTextPrompt(scene);
    const jsonBlueprint = buildJsonBlueprint(scene);

    const payload = {
      model: scene.meta.model || 'gemini-3-pro-image-preview',
      contents: textPrompt,
      config: {
        response_modalities: ['IMAGE'],
        image_config: {
          aspect_ratio: scene.meta.aspect_ratio.replace(':', ':')
        }
      }
    };

    if (includeThinking !== false) {
      payload.config.thinking_config = {
        include_thoughts: true
      };
    }

    payload._json_blueprint = jsonBlueprint;
    payload._text_prompt = textPrompt;

    return payload;
  }

  // ─── Math visualization blueprint ───
  function buildMathVisualization(problem) {
    return {
      meta: { aspect_ratio: '4:3', quality: 'production' },
      style: {
        aesthetic: 'clean mathematical notation on grid paper',
        tone: 'educational',
        effects: []
      },
      visualization: {
        type: 'mathematical',
        format: 'step-by-step',
        background: 'grid paper',
        ink_color: 'deep blue',
        steps: [
          { label: 'Problem Statement', content: problem.statement },
          { label: 'Formula Selection', content: problem.formula },
          { label: 'Transformation', content: problem.transformation },
          { label: 'Calculation', content: problem.calculation },
          { label: 'Result', content: problem.result, highlight: true }
        ]
      },
      text_overlay: {
        enabled: true,
        content: problem.statement,
        font_style: 'handwritten mathematical notation',
        placement: 'structured-grid'
      }
    };
  }

  // ─── Quality suffix helper ───
  function _getQualitySuffix(quality) {
    const suffixes = {
      draft: 'quick render',
      standard: 'high detail, sharp focus',
      production: 'ultra-detailed, professional photography, 8K resolution, masterful composition',
      cinematic: 'cinematic masterpiece, film-grade color grading, flawless detail, award-winning photography'
    };
    return suffixes[quality] || suffixes.standard;
  }

  // ─── Parse an existing text prompt into scene structure (best-effort) ───
  function parseTextToScene(text) {
    const scene = createDefaultScene();

    // Attempt to detect camera body
    for (const cam of NB_CONFIG.CAMERA_BODIES) {
      if (text.toLowerCase().includes(cam.name.toLowerCase())) {
        scene.technical.camera_body = cam.id;
        break;
      }
    }

    // Attempt to detect aperture
    const apertureMatch = text.match(/f\/([\d.]+)/i);
    if (apertureMatch) {
      scene.technical.aperture = `f/${apertureMatch[1]}`;
    }

    // Attempt to detect lighting style
    for (const ls of NB_CONFIG.LIGHTING_STYLES) {
      if (text.toLowerCase().includes(ls.name.toLowerCase())) {
        scene.lighting.style = ls.id;
        break;
      }
    }

    // Attempt to detect shot type
    for (const shot of NB_CONFIG.SHOT_GEOMETRY) {
      if (text.toLowerCase().includes(shot.name.toLowerCase())) {
        scene.composition.framing = shot.id;
        break;
      }
    }

    scene.custom_instructions = text;
    return scene;
  }

  // Public API
  return {
    createDefaultScene,
    buildTextPrompt,
    buildJsonBlueprint,
    generateStoryboardVariants,
    generateSequentialShots,
    generateVariation,
    generateProductCarousel,
    optimizeForPlatform,
    buildApiPayload,
    buildMathVisualization,
    parseTextToScene
  };
})();
