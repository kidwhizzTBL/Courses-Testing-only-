/**
 * Nano Banana Pro Prompt Builder - Main Application Controller
 *
 * Orchestrates the UI, manages state, wires up all modules,
 * and provides the live prompt construction experience.
 */

const App = (() => {
  'use strict';

  let _scene = null;
  let _activePanel = 'director';
  let _updateTimer = null;

  // ─── Initialization ───
  function init() {
    _scene = PromptEngine.createDefaultScene();
    NB_API.loadSavedKey();

    _populateSelects();
    _bindNavigation();
    _bindDirectorControls();
    _bindOutputTabs();
    _bindActionButtons();
    _bindElementsPanel();
    _bindStoryboardPanel();
    _bindSocialPanel();
    _bindOptimizerPanel();
    _bindLibraryPanel();
    _bindSettingsPanel();
    _bindReferenceUpload();
    _bindTopBarControls();

    _updateApiStatus();
    _updatePromptOutput();
  }

  // ═══ Populate Selects from Config ═══

  function _populateSelects() {
    // Camera bodies grouped by category
    const cameraSelect = document.getElementById('cameraBody');
    const categories = NB_CONFIG.getCameraCategories();
    categories.forEach(cat => {
      const group = document.createElement('optgroup');
      group.label = cat;
      NB_CONFIG.getCamerasByCategory(cat).forEach(cam => {
        const opt = document.createElement('option');
        opt.value = cam.id;
        opt.textContent = cam.name;
        group.appendChild(opt);
      });
      cameraSelect.appendChild(group);
    });

    // Lens types
    _populateSelect('lensType', NB_CONFIG.LENS_TYPES, 'id', 'name');

    // Aperture
    const apSelect = document.getElementById('aperture');
    NB_CONFIG.APERTURE_STOPS.forEach(ap => {
      const opt = document.createElement('option');
      opt.value = ap.value;
      opt.textContent = `${ap.value} - ${ap.use}`;
      apSelect.appendChild(opt);
    });

    // Shot framing
    _populateSelect('shotFraming', NB_CONFIG.SHOT_GEOMETRY, 'id', 'name');

    // Camera angles
    _populateSelect('cameraAngle', NB_CONFIG.CAMERA_ANGLES, 'id', 'name');

    // Composition rules
    _populateSelect('compositionRule', NB_CONFIG.COMPOSITION_RULES, 'id', 'name');

    // Lighting styles
    _populateSelect('lightingStyle', NB_CONFIG.LIGHTING_STYLES, 'id', 'name');

    // Light sources
    _populateSelect('lightSource', NB_CONFIG.LIGHT_SOURCES, 'id', 'name');

    // Time of day
    _populateSelect('envTimeOfDay', NB_CONFIG.TIME_OF_DAY, 'id', 'name');

    // Weather
    const weatherSelect = document.getElementById('envWeather');
    NB_CONFIG.WEATHER.forEach(w => {
      const opt = document.createElement('option');
      opt.value = w;
      opt.textContent = w;
      weatherSelect.appendChild(opt);
    });

    // Poses
    const poseSelect = document.getElementById('subjectPose');
    NB_CONFIG.POSE_LIBRARY.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      poseSelect.appendChild(opt);
    });

    // Material categories
    const matCatSelect = document.getElementById('materialCategory');
    NB_CONFIG.getAllMaterialCategories().forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      matCatSelect.appendChild(opt);
    });

    // Tone presets
    _populateSelect('styleTone', NB_CONFIG.TONE_PRESETS, 'id', 'name');

    // Effects grid
    _renderEffectsGrid();

    // Optimizer model select
    const optimizerModelSelect = document.getElementById('optimizerModel');
    if (optimizerModelSelect) {
      NB_CONFIG.LLM_MODELS.forEach(m => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = `${m.name} (${m.provider})`;
        optimizerModelSelect.appendChild(opt);
      });
    }

    // Social platform cards
    _renderPlatformGrid();
    _renderEcommerceGrid();
    _renderToneGrid();
  }

  function _populateSelect(selectId, items, valueKey, labelKey) {
    const select = document.getElementById(selectId);
    if (!select) return;
    items.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item[valueKey];
      opt.textContent = item[labelKey];
      select.appendChild(opt);
    });
  }

  function _renderEffectsGrid() {
    const grid = document.getElementById('effectsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    NB_CONFIG.EFFECTS.filter(e => e.id !== 'none').forEach(effect => {
      const chip = document.createElement('button');
      chip.className = 'effect-chip';
      chip.dataset.effectId = effect.id;
      chip.textContent = effect.name;
      chip.title = effect.description;
      chip.addEventListener('click', () => {
        chip.classList.toggle('effect-chip--active');
        _syncSceneFromUI();
      });
      grid.appendChild(chip);
    });
  }

  function _renderPlatformGrid() {
    const grid = document.getElementById('platformGrid');
    if (!grid) return;
    grid.innerHTML = '';
    Object.entries(NB_CONFIG.SOCIAL_PRESETS).forEach(([key, preset]) => {
      const card = document.createElement('div');
      card.className = 'platform-card';
      card.dataset.platform = key;
      card.innerHTML = `
        <div class="platform-card__name">${preset.name}</div>
        <div class="platform-card__ratio">${preset.aspectRatio} | ${preset.style}</div>
      `;
      card.addEventListener('click', () => {
        document.querySelectorAll('.platform-card').forEach(c => c.classList.remove('platform-card--active'));
        card.classList.add('platform-card--active');
        _applyPlatformPreset(key);
      });
      grid.appendChild(card);
    });
  }

  function _renderEcommerceGrid() {
    const grid = document.getElementById('ecommerceGrid');
    if (!grid) return;
    grid.innerHTML = '';
    Object.entries(NB_CONFIG.ECOMMERCE_PRESETS).forEach(([key, preset]) => {
      const card = document.createElement('div');
      card.className = 'ecommerce-card';
      card.dataset.preset = key;
      card.innerHTML = `
        <div class="ecommerce-card__name">${preset.name}</div>
        <div class="ecommerce-card__detail">${preset.lighting}</div>
      `;
      card.addEventListener('click', () => {
        document.querySelectorAll('.ecommerce-card').forEach(c => c.classList.remove('ecommerce-card--active'));
        card.classList.add('ecommerce-card--active');
        _applyEcommercePreset(key);
      });
      grid.appendChild(card);
    });
  }

  function _renderToneGrid() {
    const grid = document.getElementById('toneGrid');
    if (!grid) return;
    grid.innerHTML = '';
    NB_CONFIG.TONE_PRESETS.forEach(tone => {
      const card = document.createElement('div');
      card.className = 'tone-card';
      card.dataset.toneId = tone.id;
      card.innerHTML = `
        <div class="tone-card__name">${tone.name}</div>
        <div class="tone-card__detail">${tone.description}</div>
      `;
      card.addEventListener('click', () => {
        document.querySelectorAll('.tone-card').forEach(c => c.classList.remove('tone-card--active'));
        card.classList.add('tone-card--active');
        document.getElementById('styleTone').value = tone.id;
        _syncSceneFromUI();
      });
      grid.appendChild(card);
    });
  }

  // ═══ Navigation ═══

  function _bindNavigation() {
    document.querySelectorAll('.sidebar__link').forEach(link => {
      link.addEventListener('click', () => {
        const panel = link.dataset.panel;
        _switchPanel(panel);
      });
    });
  }

  function _switchPanel(panelId) {
    _activePanel = panelId;

    // Update nav
    document.querySelectorAll('.sidebar__link').forEach(l => l.classList.remove('sidebar__link--active'));
    const activeLink = document.querySelector(`.sidebar__link[data-panel="${panelId}"]`);
    if (activeLink) activeLink.classList.add('sidebar__link--active');

    // Update panels
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('panel--active'));
    const activePanel = document.getElementById(`panel-${panelId}`);
    if (activePanel) activePanel.classList.add('panel--active');

    // Update title
    const titles = {
      director: "Director's Control Room",
      elements: 'Character & Object Elements',
      storyboard: 'Multi-Angle Storyboard',
      social: 'Social Media & E-Commerce',
      optimizer: 'Prompt Optimizer',
      library: 'Prompt Library',
      settings: 'Settings'
    };
    const titleEl = document.getElementById('panelTitle');
    if (titleEl) titleEl.textContent = titles[panelId] || panelId;

    // Refresh panel-specific content
    if (panelId === 'library') _refreshLibrary();
    if (panelId === 'elements') _refreshElements();
  }

  // ═══ Top Bar Controls ═══

  function _bindTopBarControls() {
    const aspectSelect = document.getElementById('aspectRatioSelect');
    if (aspectSelect) {
      aspectSelect.addEventListener('change', () => {
        _scene.meta.aspect_ratio = aspectSelect.value;
        _updatePromptOutput();
      });
    }

    const modelSelect = document.getElementById('modelSelect');
    if (modelSelect) {
      modelSelect.addEventListener('change', () => {
        _scene.meta.model = modelSelect.value;
        _updatePromptOutput();
      });
    }

    // Resolution toggle
    document.querySelectorAll('.res-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.res-btn').forEach(b => b.classList.remove('res-btn--active'));
        btn.classList.add('res-btn--active');
        _scene.meta.resolution = btn.dataset.res;
        _updatePromptOutput();
      });
    });
  }

  // ═══ Director Controls (Live Prompt Construction) ═══

  function _bindDirectorControls() {
    const fields = [
      'subjectType', 'subjectAge', 'subjectGender', 'subjectEthnicity',
      'subjectDescription', 'subjectBuild', 'subjectHair', 'subjectExpression',
      'subjectPose', 'subjectClothing', 'subjectAccessories',
      'cameraBody', 'lensType', 'focalLength', 'aperture',
      'shotFraming', 'cameraAngle', 'compositionRule', 'subjectPosition',
      'lightingStyle', 'lightSource', 'lightIntensity',
      'envLocation', 'envLocationType', 'envTimeOfDay', 'envWeather', 'envAtmosphere',
      'materialCategory', 'materialPrimary', 'materialTexture', 'materialFinish',
      'styleAesthetic', 'styleTone', 'styleEra',
      'customInstructions', 'textOverlayContent', 'textOverlayPlacement'
    ];

    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const eventType = (el.tagName === 'SELECT' || el.tagName === 'INPUT') ? 'input' : 'input';
      el.addEventListener(eventType, () => {
        _debouncedSync();
      });
      el.addEventListener('change', () => {
        _syncSceneFromUI();
      });
    });

    // Material category changes material list
    const matCat = document.getElementById('materialCategory');
    if (matCat) {
      matCat.addEventListener('change', () => {
        const materials = NB_CONFIG.getMaterialsByCategory(matCat.value);
        const matPrimary = document.getElementById('materialPrimary');
        matPrimary.innerHTML = '<option value="">Select material...</option>';
        materials.forEach(m => {
          const opt = document.createElement('option');
          opt.value = m;
          opt.textContent = m;
          matPrimary.appendChild(opt);
        });
      });
    }

    // Camera body hint
    const camBody = document.getElementById('cameraBody');
    if (camBody) {
      camBody.addEventListener('change', () => {
        const cam = NB_CONFIG.getCameraById(camBody.value);
        const hint = document.getElementById('cameraHint');
        if (cam && hint) {
          hint.textContent = `${cam.sensor} | ${cam.colorScience} | Grain: ${cam.grain}`;
        } else if (hint) {
          hint.textContent = '';
        }
      });
    }

    // Aperture hint
    const apSelect = document.getElementById('aperture');
    if (apSelect) {
      apSelect.addEventListener('change', () => {
        const ap = NB_CONFIG.APERTURE_STOPS.find(a => a.value === apSelect.value);
        const hint = document.getElementById('apertureHint');
        if (ap && hint) {
          hint.textContent = `Depth: ${ap.depth} | Bokeh: ${ap.bokeh}`;
        } else if (hint) {
          hint.textContent = '';
        }
      });
    }

    // Lighting hint
    const lsSelect = document.getElementById('lightingStyle');
    if (lsSelect) {
      lsSelect.addEventListener('change', () => {
        const ls = NB_CONFIG.LIGHTING_STYLES.find(l => l.id === lsSelect.value);
        const hint = document.getElementById('lightingHint');
        if (ls && hint) {
          hint.textContent = `${ls.description}`;
        } else if (hint) {
          hint.textContent = '';
        }
      });
    }
  }

  function _debouncedSync() {
    clearTimeout(_updateTimer);
    _updateTimer = setTimeout(() => {
      _syncSceneFromUI();
    }, 150);
  }

  function _syncSceneFromUI() {
    // Subject
    _scene.subject.type = _val('subjectType');
    _scene.subject.age = _val('subjectAge');
    _scene.subject.gender = _val('subjectGender');
    _scene.subject.ethnicity = _val('subjectEthnicity');
    _scene.subject.description = _val('subjectDescription');
    _scene.subject.build = _val('subjectBuild');
    _scene.subject.hair = _val('subjectHair');
    _scene.subject.expression = _val('subjectExpression');
    _scene.subject.pose = _val('subjectPose');
    _scene.subject.clothing = _val('subjectClothing');
    _scene.subject.accessories = _val('subjectAccessories');

    // Technical
    _scene.technical.camera_body = _val('cameraBody') || null;
    _scene.technical.lens_type = _val('lensType') || null;
    _scene.technical.focal_length = _val('focalLength');
    _scene.technical.aperture = _val('aperture');

    // Composition
    _scene.composition.framing = _val('shotFraming') || null;
    _scene.composition.angle = _val('cameraAngle') || null;
    _scene.composition.rule = _val('compositionRule') || null;
    _scene.composition.position = _val('subjectPosition');

    // Lighting
    _scene.lighting.style = _val('lightingStyle') || null;
    _scene.lighting.source = _val('lightSource') || null;
    _scene.lighting.intensity = _val('lightIntensity');

    // Environment
    _scene.environment.location = _val('envLocation');
    _scene.environment.location_type = _val('envLocationType');
    _scene.environment.time_of_day = _val('envTimeOfDay');
    _scene.environment.weather = _val('envWeather');
    _scene.environment.atmosphere = _val('envAtmosphere');

    // Materials
    _scene.materials.primary = _val('materialPrimary');
    _scene.materials.texture = _val('materialTexture');
    _scene.materials.finish = _val('materialFinish');

    // Style
    _scene.style.aesthetic = _val('styleAesthetic');
    _scene.style.tone = _val('styleTone');
    _scene.style.era = _val('styleEra');

    // Effects
    const activeEffects = [];
    document.querySelectorAll('.effect-chip--active').forEach(chip => {
      activeEffects.push(chip.dataset.effectId);
    });
    _scene.style.effects = activeEffects;

    // Custom
    _scene.custom_instructions = _val('customInstructions');

    // Text overlay
    const overlayContent = _val('textOverlayContent');
    const overlayPlacement = _val('textOverlayPlacement');
    _scene.text_overlay.enabled = !!(overlayContent && overlayPlacement);
    _scene.text_overlay.content = overlayContent;
    _scene.text_overlay.placement = overlayPlacement;

    _updatePromptOutput();
  }

  function _val(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
  }

  // ═══ Output Updates ═══

  function _updatePromptOutput() {
    const textPrompt = PromptEngine.buildTextPrompt(_scene);
    const jsonBlueprint = PromptEngine.buildJsonBlueprint(_scene);
    const apiPayload = PromptEngine.buildApiPayload(_scene);

    // Text prompt
    const textEl = document.getElementById('textPromptOutput');
    if (textEl) {
      if (_isSceneEmpty()) {
        textEl.innerHTML = '<p class="output-placeholder">Configure your scene to see the live prompt...</p>';
      } else {
        textEl.textContent = textPrompt;
      }
    }

    // JSON blueprint
    const jsonEl = document.getElementById('jsonBlueprintOutput');
    if (jsonEl) {
      if (_isSceneEmpty()) {
        jsonEl.textContent = 'Configure your scene to see the JSON blueprint...';
      } else {
        jsonEl.textContent = JSON.stringify(jsonBlueprint, null, 2);
      }
    }

    // API payload
    const apiEl = document.getElementById('apiPayloadOutput');
    if (apiEl) {
      if (_isSceneEmpty()) {
        apiEl.textContent = 'Configure your scene to see the API payload...';
      } else {
        const displayPayload = { ...apiPayload };
        delete displayPayload._json_blueprint;
        delete displayPayload._text_prompt;
        apiEl.textContent = JSON.stringify(displayPayload, null, 2);
      }
    }
  }

  function _isSceneEmpty() {
    return !_scene.subject.description &&
           !_scene.technical.camera_body &&
           !_scene.environment.location &&
           !_scene.style.aesthetic &&
           !_scene.custom_instructions;
  }

  // ═══ Output Tabs ═══

  function _bindOutputTabs() {
    document.querySelectorAll('.output-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.output-tab').forEach(t => t.classList.remove('output-tab--active'));
        document.querySelectorAll('.output-view').forEach(v => v.classList.remove('output-view--active'));
        tab.classList.add('output-tab--active');
        const viewId = `output-${tab.dataset.output}`;
        const view = document.getElementById(viewId);
        if (view) view.classList.add('output-view--active');
      });
    });
  }

  // ═══ Action Buttons ═══

  function _bindActionButtons() {
    // Copy text
    _onClick('copyTextBtn', () => {
      const text = PromptEngine.buildTextPrompt(_scene);
      _copyToClipboard(text);
      _toast('Text prompt copied to clipboard', 'success');
    });

    // Copy JSON
    _onClick('copyJsonBtn', () => {
      const json = JSON.stringify(PromptEngine.buildJsonBlueprint(_scene), null, 2);
      _copyToClipboard(json);
      _toast('JSON blueprint copied to clipboard', 'success');
    });

    // Copy API
    _onClick('copyApiBtn', () => {
      const payload = PromptEngine.buildApiPayload(_scene);
      delete payload._json_blueprint;
      delete payload._text_prompt;
      _copyToClipboard(JSON.stringify(payload, null, 2));
      _toast('API payload copied to clipboard', 'success');
    });

    // Generate image
    _onClick('generateBtn', async () => {
      if (!NB_API.isConnected()) {
        _toast('Please configure your API key in Settings first.', 'warning');
        _switchPanel('settings');
        return;
      }
      await _generateImage(_scene);
    });

    // Generate scene (4 angles)
    _onClick('generateSceneBtn', async () => {
      if (!NB_API.isConnected()) {
        _toast('Please configure your API key in Settings first.', 'warning');
        _switchPanel('settings');
        return;
      }
      await _generateStoryboard();
    });

    // Save to library
    _onClick('savePromptBtn', () => {
      const textPrompt = PromptEngine.buildTextPrompt(_scene);
      const jsonBlueprint = PromptEngine.buildJsonBlueprint(_scene);
      const saved = Library.savePrompt({
        name: _scene.subject.description || _scene.style.aesthetic || 'Untitled',
        description: _scene.custom_instructions || '',
        scene: JSON.parse(JSON.stringify(_scene)),
        textPrompt,
        jsonBlueprint,
        tags: _getAutoTags()
      });
      _toast(`Saved "${saved.name}" to library`, 'success');
    });

    // Reset
    _onClick('resetBtn', () => {
      _scene = PromptEngine.createDefaultScene();
      _resetFormFields();
      _updatePromptOutput();
      _toast('Scene reset to defaults', 'info');
    });

    // Refine with AI
    _onClick('refineBtn', async () => {
      if (!NB_API.isConnected()) {
        _toast('Please configure your API key in Settings first.', 'warning');
        return;
      }
      const text = PromptEngine.buildTextPrompt(_scene);
      if (_isSceneEmpty()) {
        _toast('Configure a scene first before refining.', 'warning');
        return;
      }
      _showLoading('Refining prompt with AI...');
      try {
        const result = await NB_API.refinePrompt(text);
        _hideLoading();
        const textEl = document.getElementById('textPromptOutput');
        if (textEl && result.optimizedPrompt) {
          textEl.textContent = result.optimizedPrompt;
        }
        _toast('Prompt refined successfully', 'success');
      } catch (err) {
        _hideLoading();
        _toast(err.message, 'error');
      }
    });

    // Close result
    _onClick('closeResultBtn', () => {
      const result = document.getElementById('generationResult');
      if (result) result.style.display = 'none';
    });
  }

  // ═══ Image Generation ═══

  async function _generateImage(scene) {
    _showLoading('Generating image with Nano Banana Pro...');
    const startTime = Date.now();

    try {
      const result = await NB_API.generateImage(scene);
      _hideLoading();

      if (result.success && result.images.length > 0) {
        _displayResults(result);
        Library.addToHistory({
          scene: JSON.parse(JSON.stringify(scene)),
          textPrompt: PromptEngine.buildTextPrompt(scene),
          jsonBlueprint: PromptEngine.buildJsonBlueprint(scene),
          thumbnail: result.images[0].dataUrl,
          success: true,
          duration: Date.now() - startTime
        });
        _toast('Image generated successfully', 'success');
      } else {
        _toast('Generation completed but no images returned.', 'warning');
      }
    } catch (err) {
      _hideLoading();
      Library.addToHistory({
        scene: JSON.parse(JSON.stringify(scene)),
        textPrompt: PromptEngine.buildTextPrompt(scene),
        success: false,
        duration: Date.now() - startTime
      });
      _toast(err.message, 'error');
    }
  }

  async function _generateStoryboard() {
    _showLoading('Generating 4-angle storyboard...');
    try {
      const results = await NB_API.generateStoryboard(_scene);
      _hideLoading();
      _displayStoryboardResults(results);
      _toast('Storyboard generated', 'success');
    } catch (err) {
      _hideLoading();
      _toast(err.message, 'error');
    }
  }

  function _displayResults(result) {
    const container = document.getElementById('generationResult');
    const imagesDiv = document.getElementById('resultImages');
    const thoughtsDiv = document.getElementById('resultThoughts');
    const thoughtsContent = document.getElementById('thoughtsContent');

    if (!container || !imagesDiv) return;

    imagesDiv.innerHTML = '';
    result.images.forEach(img => {
      const imgEl = document.createElement('img');
      imgEl.src = img.dataUrl;
      imgEl.alt = 'Generated image';
      imagesDiv.appendChild(imgEl);
    });

    if (result.thoughts && thoughtsDiv && thoughtsContent) {
      thoughtsContent.textContent = result.thoughts;
      thoughtsDiv.style.display = 'block';
    } else if (thoughtsDiv) {
      thoughtsDiv.style.display = 'none';
    }

    container.style.display = 'block';
  }

  function _displayStoryboardResults(results) {
    const grid = document.getElementById('storyboardGrid');
    if (!grid) return;

    grid.innerHTML = '';
    const labels = ['Establishing Shot', 'Medium Shot', 'Close-Up', 'POV Shot'];

    results.forEach((result, i) => {
      const card = document.createElement('div');
      card.className = 'storyboard-card';

      const header = document.createElement('div');
      header.className = 'storyboard-card__header';
      header.textContent = labels[i] || `Shot ${i + 1}`;

      const imageDiv = document.createElement('div');
      imageDiv.className = 'storyboard-card__image';

      if (result.success && result.images && result.images.length > 0) {
        const img = document.createElement('img');
        img.src = result.images[0].dataUrl;
        img.alt = labels[i] || `Shot ${i + 1}`;
        imageDiv.appendChild(img);
      } else {
        imageDiv.textContent = result.error || 'Failed to generate';
      }

      card.appendChild(header);
      card.appendChild(imageDiv);
      grid.appendChild(card);
    });

    _switchPanel('storyboard');
  }

  // ═══ Reference Images ═══

  function _bindReferenceUpload() {
    const uploadZone = document.getElementById('uploadZone');
    const imageInput = document.getElementById('imageInput');

    if (!uploadZone || !imageInput) return;

    uploadZone.addEventListener('click', () => imageInput.click());

    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.classList.add('drag-over');
    });

    uploadZone.addEventListener('dragleave', () => {
      uploadZone.classList.remove('drag-over');
    });

    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('drag-over');
      const files = e.dataTransfer.files;
      _handleImageFiles(files);
    });

    imageInput.addEventListener('change', () => {
      _handleImageFiles(imageInput.files);
      imageInput.value = '';
    });
  }

  function _handleImageFiles(files) {
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      if (_scene.input_images.length >= 14) {
        _toast('Maximum 14 reference images allowed.', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target.result.split(',')[1];
        _scene.input_images.push({
          name: file.name,
          data: base64,
          mimeType: file.type,
          usage_type: 'face_id',
          strength: 0.85,
          dataUrl: e.target.result
        });
        _renderReferenceList();
        _updatePromptOutput();
      };
      reader.readAsDataURL(file);
    });
  }

  function _renderReferenceList() {
    const list = document.getElementById('referenceList');
    if (!list) return;

    list.innerHTML = '';
    _scene.input_images.forEach((img, i) => {
      const item = document.createElement('div');
      item.className = 'reference-item';
      item.innerHTML = `
        <img src="${img.dataUrl}" alt="${img.name}">
        <span class="reference-item__badge">${img.usage_type}</span>
        <button class="reference-item__remove" data-index="${i}" title="Remove">x</button>
      `;
      const removeBtn = item.querySelector('.reference-item__remove');
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        _scene.input_images.splice(i, 1);
        _renderReferenceList();
        _updatePromptOutput();
      });
      list.appendChild(item);
    });
  }

  // ═══ Elements Panel ═══

  function _bindElementsPanel() {
    _onClick('createElementBtn', () => _showElementModal());
    _onClick('closeElementModal', () => _hideElementModal());
    _onClick('cancelElementBtn', () => _hideElementModal());
    _onClick('saveElementBtn', () => _saveElement());

    const influenceRange = document.getElementById('elInfluence');
    if (influenceRange) {
      influenceRange.addEventListener('input', () => {
        const display = document.getElementById('elInfluenceValue');
        if (display) display.textContent = influenceRange.value;
      });
    }
  }

  function _showElementModal(element) {
    const modal = document.getElementById('elementModal');
    const title = document.getElementById('elementModalTitle');
    if (!modal) return;

    if (element) {
      title.textContent = 'Edit Element';
      document.getElementById('elName').value = element.name || '';
      document.getElementById('elType').value = element.type || 'character';
      document.getElementById('elInfluence').value = element.influence || 0.85;
      document.getElementById('elInfluenceValue').textContent = element.influence || 0.85;
      document.getElementById('elDescription').value = element.description || '';
      document.getElementById('elAge').value = element.identity?.age || '';
      document.getElementById('elGender').value = element.identity?.gender || '';
      document.getElementById('elBuild').value = element.identity?.build || '';
      document.getElementById('elSkinTone').value = element.identity?.skinTone || '';
      document.getElementById('elHair').value = element.identity?.hairStyle || '';
      document.getElementById('elEyeColor').value = element.identity?.eyeColor || '';
      document.getElementById('elFeatures').value = element.identity?.distinguishingFeatures || '';
      document.getElementById('elClothing').value = element.defaultAppearance?.clothing || '';
      document.getElementById('elExpression').value = element.defaultAppearance?.expression || '';
      document.getElementById('elPose').value = element.defaultAppearance?.pose || '';
      document.getElementById('elTags').value = (element.tags || []).join(', ');
      modal.dataset.editId = element.id;
    } else {
      title.textContent = 'New Element';
      document.querySelectorAll('#elementModal .form-input').forEach(input => {
        if (input.type === 'range') return;
        input.value = '';
      });
      document.getElementById('elInfluence').value = 0.85;
      document.getElementById('elInfluenceValue').textContent = '0.85';
      delete modal.dataset.editId;
    }

    modal.style.display = 'flex';
  }

  function _hideElementModal() {
    const modal = document.getElementById('elementModal');
    if (modal) modal.style.display = 'none';
  }

  function _saveElement() {
    const modal = document.getElementById('elementModal');
    const editId = modal?.dataset.editId;

    const lockCheckboxes = document.querySelectorAll('#lockAttributes input:checked');
    const lockAttrs = Array.from(lockCheckboxes).map(cb => cb.value);

    const data = {
      name: document.getElementById('elName').value || 'Unnamed Element',
      type: document.getElementById('elType').value,
      influence: parseFloat(document.getElementById('elInfluence').value),
      description: document.getElementById('elDescription').value,
      age: document.getElementById('elAge').value,
      gender: document.getElementById('elGender').value,
      build: document.getElementById('elBuild').value,
      skinTone: document.getElementById('elSkinTone').value,
      hairStyle: document.getElementById('elHair').value,
      eyeColor: document.getElementById('elEyeColor').value,
      distinguishingFeatures: document.getElementById('elFeatures').value,
      clothing: document.getElementById('elClothing').value,
      expression: document.getElementById('elExpression').value,
      pose: document.getElementById('elPose').value,
      lockAttributes: lockAttrs,
      tags: document.getElementById('elTags').value.split(',').map(t => t.trim()).filter(Boolean)
    };

    if (editId) {
      Elements.updateElement(editId, {
        name: data.name,
        type: data.type,
        description: data.description,
        influence: data.influence,
        identity: {
          age: data.age,
          gender: data.gender,
          build: data.build,
          skinTone: data.skinTone,
          hairStyle: data.hairStyle,
          eyeColor: data.eyeColor,
          distinguishingFeatures: data.distinguishingFeatures
        },
        defaultAppearance: {
          clothing: data.clothing,
          expression: data.expression,
          pose: data.pose
        },
        lockAttributes: data.lockAttributes,
        tags: data.tags
      });
      _toast('Element updated', 'success');
    } else {
      Elements.createElement(data);
      _toast('Element created', 'success');
    }

    _hideElementModal();
    _refreshElements();
  }

  function _refreshElements() {
    const grid = document.getElementById('elementsGrid');
    const emptyState = document.getElementById('elementsEmpty');
    if (!grid) return;

    const elements = Elements.getAll();

    if (elements.length === 0) {
      grid.innerHTML = '';
      if (emptyState) {
        grid.appendChild(emptyState);
        emptyState.style.display = 'block';
      }
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    grid.innerHTML = '';

    elements.forEach(el => {
      const card = document.createElement('div');
      card.className = 'element-card';
      card.innerHTML = `
        <div class="element-card__header">
          <span class="element-card__name">${_escapeHtml(el.name)}</span>
          <span class="element-card__type">${el.type}</span>
        </div>
        <div class="element-card__desc">${_escapeHtml(el.description || 'No description')}</div>
        <div class="element-card__influence">Influence: ${el.influence}</div>
        <div class="element-card__actions">
          <button class="btn btn--sm btn--primary el-edit" data-id="${el.id}">Edit</button>
          <button class="btn btn--sm btn--outline el-use" data-id="${el.id}">Use in Scene</button>
          <button class="btn btn--sm btn--outline btn--danger el-delete" data-id="${el.id}">Delete</button>
        </div>
      `;

      card.querySelector('.el-edit').addEventListener('click', () => _showElementModal(el));
      card.querySelector('.el-use').addEventListener('click', () => {
        const prompt = Elements.buildElementPrompt(el.id);
        _scene.subject.description = prompt;
        document.getElementById('subjectDescription').value = prompt;
        _syncSceneFromUI();
        _switchPanel('director');
        _toast(`Applied "${el.name}" to scene`, 'success');
      });
      card.querySelector('.el-delete').addEventListener('click', () => {
        if (confirm(`Delete element "${el.name}"?`)) {
          Elements.deleteElement(el.id);
          _refreshElements();
          _toast('Element deleted', 'info');
        }
      });

      grid.appendChild(card);
    });
  }

  // ═══ Storyboard Panel ═══

  function _bindStoryboardPanel() {
    _onClick('genStoryboardBtn', async () => {
      if (!NB_API.isConnected()) {
        _toast('Please configure your API key in Settings first.', 'warning');
        return;
      }
      if (_isSceneEmpty()) {
        _toast('Configure a scene in the Director panel first.', 'warning');
        return;
      }
      await _generateStoryboard();
    });

    _onClick('genSequenceBtn', async () => {
      if (!NB_API.isConnected()) {
        _toast('Please configure your API key in Settings first.', 'warning');
        return;
      }
      if (_isSceneEmpty()) {
        _toast('Configure a scene in the Director panel first.', 'warning');
        return;
      }

      const steps = [];
      document.querySelectorAll('.sequence-step').forEach(input => {
        if (input.value.trim()) steps.push(input.value.trim());
      });

      if (steps.length === 0) {
        _toast('Enter at least one action step for the sequence.', 'warning');
        return;
      }

      _showLoading('Generating sequential shots...');
      try {
        const results = await NB_API.generateSequence(_scene, steps);
        _hideLoading();
        _displaySequenceResults(results, steps);
        _toast('Sequence generated', 'success');
      } catch (err) {
        _hideLoading();
        _toast(err.message, 'error');
      }
    });
  }

  function _displaySequenceResults(results, steps) {
    const grid = document.getElementById('storyboardGrid');
    if (!grid) return;

    grid.innerHTML = '';
    results.forEach((result, i) => {
      const card = document.createElement('div');
      card.className = 'storyboard-card';
      card.innerHTML = `
        <div class="storyboard-card__header">Shot ${i + 1}: ${_escapeHtml(steps[i] || '')}</div>
        <div class="storyboard-card__image">${
          result.success && result.images?.length
            ? `<img src="${result.images[0].dataUrl}" alt="Shot ${i + 1}">`
            : `<span>${result.error || 'Pending'}</span>`
        }</div>
      `;
      grid.appendChild(card);
    });
  }

  // ═══ Social / E-Commerce Panel ═══

  function _bindSocialPanel() {
    _onClick('genCarouselBtn', async () => {
      if (!NB_API.isConnected()) {
        _toast('Please configure your API key in Settings first.', 'warning');
        return;
      }
      if (_isSceneEmpty()) {
        _toast('Configure a product scene in the Director panel first.', 'warning');
        return;
      }

      _showLoading('Generating product carousel...');
      try {
        const variants = PromptEngine.generateProductCarousel(_scene);
        const results = await NB_API.generateBatch(variants, { concurrency: 1, delayMs: 2000 });
        _hideLoading();

        const container = document.getElementById('carouselResults');
        if (container) {
          container.innerHTML = '';
          results.forEach((result, i) => {
            const card = document.createElement('div');
            card.className = 'storyboard-card';
            card.innerHTML = `
              <div class="storyboard-card__header">Environment ${i + 1}</div>
              <div class="storyboard-card__image">${
                result.success && result.images?.length
                  ? `<img src="${result.images[0].dataUrl}" alt="Product ${i + 1}">`
                  : `<span>${result.error || 'Failed'}</span>`
              }</div>
            `;
            container.appendChild(card);
          });
        }
        _toast('Product carousel generated', 'success');
      } catch (err) {
        _hideLoading();
        _toast(err.message, 'error');
      }
    });
  }

  function _applyPlatformPreset(platformId) {
    const preset = NB_CONFIG.SOCIAL_PRESETS[platformId];
    if (!preset) return;

    _scene.meta.aspect_ratio = preset.aspectRatio;
    document.getElementById('aspectRatioSelect').value = preset.aspectRatio;
    _scene.style.tone = preset.tones[0] || '';

    _updatePromptOutput();
    _toast(`Applied ${preset.name} preset`, 'info');
  }

  function _applyEcommercePreset(presetId) {
    const preset = NB_CONFIG.ECOMMERCE_PRESETS[presetId];
    if (!preset) return;

    _scene.environment.location = preset.background;
    document.getElementById('envLocation').value = preset.background;

    _syncSceneFromUI();
    _toast(`Applied ${preset.name} preset`, 'info');
  }

  // ═══ Optimizer Panel ═══

  function _bindOptimizerPanel() {
    _onClick('optimizeBtn', async () => {
      const rawPrompt = document.getElementById('rawPromptInput')?.value;
      if (!rawPrompt?.trim()) {
        _toast('Enter a prompt idea to optimize.', 'warning');
        return;
      }
      if (!NB_API.isConnected()) {
        _toast('Please configure your API key in Settings first.', 'warning');
        return;
      }

      _showLoading('Optimizing prompt with AI...');
      try {
        const result = await NB_API.refinePrompt(rawPrompt);
        _hideLoading();

        const resultDiv = document.getElementById('optimizerResult');
        const outputDiv = document.getElementById('optimizedPromptOutput');
        const suggestionsDiv = document.getElementById('optimizerSuggestions');
        const suggestionsList = document.getElementById('suggestionsList');

        if (resultDiv) resultDiv.style.display = 'flex';
        if (outputDiv) outputDiv.textContent = result.optimizedPrompt;

        if (result.suggestions.length > 0 && suggestionsDiv && suggestionsList) {
          suggestionsDiv.style.display = 'block';
          suggestionsList.innerHTML = '';
          result.suggestions.forEach(s => {
            const li = document.createElement('li');
            li.textContent = s;
            suggestionsList.appendChild(li);
          });
        }

        _toast('Prompt optimized', 'success');
      } catch (err) {
        _hideLoading();
        _toast(err.message, 'error');
      }
    });

    _onClick('useOptimizedBtn', () => {
      const optimized = document.getElementById('optimizedPromptOutput')?.textContent;
      if (optimized) {
        _scene.custom_instructions = optimized;
        document.getElementById('customInstructions').value = optimized;
        _syncSceneFromUI();
        _switchPanel('director');
        _toast('Optimized prompt applied to scene', 'success');
      }
    });

    _onClick('copyOptimizedBtn', () => {
      const optimized = document.getElementById('optimizedPromptOutput')?.textContent;
      if (optimized) {
        _copyToClipboard(optimized);
        _toast('Optimized prompt copied', 'success');
      }
    });
  }

  // ═══ Library Panel ═══

  function _bindLibraryPanel() {
    const searchInput = document.getElementById('librarySearch');
    if (searchInput) {
      searchInput.addEventListener('input', () => _refreshLibrary());
    }

    const sortSelect = document.getElementById('librarySort');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => _refreshLibrary());
    }

    const collectionSelect = document.getElementById('libraryCollection');
    if (collectionSelect) {
      collectionSelect.addEventListener('change', () => _refreshLibrary());
    }

    _onClick('clearHistoryBtn', () => {
      if (confirm('Clear all generation history?')) {
        Library.clearHistory();
        _refreshHistory();
        _toast('History cleared', 'info');
      }
    });

    _onClick('exportLibraryBtn', () => {
      const data = Library.exportLibrary();
      _downloadJson(data, 'nb-prompt-library.json');
      _toast('Library exported', 'success');
    });

    const importInput = document.getElementById('importLibraryInput');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const count = Library.importLibrary(ev.target.result);
            _toast(`Imported ${count} prompts`, 'success');
            _refreshLibrary();
          } catch (err) {
            _toast(err.message, 'error');
          }
        };
        reader.readAsText(file);
        importInput.value = '';
      });
    }
  }

  function _refreshLibrary() {
    const grid = document.getElementById('libraryGrid');
    const emptyState = document.getElementById('libraryEmpty');
    if (!grid) return;

    const options = {
      search: document.getElementById('librarySearch')?.value || '',
      sortBy: document.getElementById('librarySort')?.value || 'newest',
      collection: document.getElementById('libraryCollection')?.value || ''
    };

    const prompts = Library.getAll(options);

    // Update collections dropdown
    const collectionSelect = document.getElementById('libraryCollection');
    if (collectionSelect) {
      const currentVal = collectionSelect.value;
      collectionSelect.innerHTML = '<option value="">All Collections</option>';
      Library.getCollections().forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        collectionSelect.appendChild(opt);
      });
      collectionSelect.value = currentVal;
    }

    // Update stats
    const stats = Library.getStats();
    const statsEl = document.getElementById('libraryStats');
    if (statsEl) {
      statsEl.innerHTML = `
        <div class="library-stat">
          <div class="library-stat__value">${stats.totalPrompts}</div>
          <div class="library-stat__label">Total Prompts</div>
        </div>
        <div class="library-stat">
          <div class="library-stat__value">${stats.pinnedCount}</div>
          <div class="library-stat__label">Pinned</div>
        </div>
        <div class="library-stat">
          <div class="library-stat__value">${stats.collections}</div>
          <div class="library-stat__label">Collections</div>
        </div>
        <div class="library-stat">
          <div class="library-stat__value">${stats.historyCount}</div>
          <div class="library-stat__label">History</div>
        </div>
      `;
    }

    if (prompts.length === 0) {
      grid.innerHTML = '';
      if (emptyState) {
        grid.appendChild(emptyState);
        emptyState.style.display = 'block';
      }
    } else {
      if (emptyState) emptyState.style.display = 'none';
      grid.innerHTML = '';
      prompts.forEach(p => {
        const card = document.createElement('div');
        card.className = 'library-card';
        const date = new Date(p.modified).toLocaleDateString();
        card.innerHTML = `
          <div class="library-card__header">
            <span class="library-card__name">${_escapeHtml(p.name)}</span>
            <button class="library-card__pin ${p.pinned ? 'library-card__pin--active' : ''}" data-id="${p.id}" title="Pin">
              ${p.pinned ? '\u2605' : '\u2606'}
            </button>
          </div>
          <div class="library-card__preview">${_escapeHtml(p.textPrompt || '')}</div>
          <div class="library-card__tags">
            ${p.tags.map(t => `<span class="library-card__tag">${_escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="library-card__meta">
            <span>v${p.version} | ${date}</span>
          </div>
          <div class="library-card__actions">
            <button class="btn btn--sm btn--primary lib-load" data-id="${p.id}">Load</button>
            <button class="btn btn--sm btn--outline lib-copy" data-id="${p.id}">Copy</button>
            <button class="btn btn--sm btn--outline btn--danger lib-delete" data-id="${p.id}">Delete</button>
          </div>
        `;

        card.querySelector('.library-card__pin').addEventListener('click', (e) => {
          e.stopPropagation();
          Library.togglePin(p.id);
          _refreshLibrary();
        });

        card.querySelector('.lib-load').addEventListener('click', (e) => {
          e.stopPropagation();
          _loadSceneFromLibrary(p);
        });

        card.querySelector('.lib-copy').addEventListener('click', (e) => {
          e.stopPropagation();
          _copyToClipboard(p.textPrompt);
          _toast('Prompt copied', 'success');
        });

        card.querySelector('.lib-delete').addEventListener('click', (e) => {
          e.stopPropagation();
          if (confirm(`Delete "${p.name}"?`)) {
            Library.deletePrompt(p.id);
            _refreshLibrary();
            _toast('Prompt deleted', 'info');
          }
        });

        grid.appendChild(card);
      });
    }

    _refreshHistory();
  }

  function _loadSceneFromLibrary(libraryItem) {
    if (libraryItem.scene) {
      _scene = JSON.parse(JSON.stringify(libraryItem.scene));
      _loadSceneToUI();
      _switchPanel('director');
      _toast(`Loaded "${libraryItem.name}"`, 'success');
    }
  }

  function _loadSceneToUI() {
    // Subject
    _setVal('subjectType', _scene.subject.type);
    _setVal('subjectAge', _scene.subject.age);
    _setVal('subjectGender', _scene.subject.gender);
    _setVal('subjectEthnicity', _scene.subject.ethnicity);
    _setVal('subjectDescription', _scene.subject.description);
    _setVal('subjectBuild', _scene.subject.build);
    _setVal('subjectHair', _scene.subject.hair);
    _setVal('subjectExpression', _scene.subject.expression);
    _setVal('subjectPose', _scene.subject.pose);
    _setVal('subjectClothing', _scene.subject.clothing);
    _setVal('subjectAccessories', _scene.subject.accessories);

    // Technical
    _setVal('cameraBody', _scene.technical.camera_body || '');
    _setVal('lensType', _scene.technical.lens_type || '');
    _setVal('focalLength', _scene.technical.focal_length);
    _setVal('aperture', _scene.technical.aperture);

    // Composition
    _setVal('shotFraming', _scene.composition.framing || '');
    _setVal('cameraAngle', _scene.composition.angle || '');
    _setVal('compositionRule', _scene.composition.rule || '');
    _setVal('subjectPosition', _scene.composition.position);

    // Lighting
    _setVal('lightingStyle', _scene.lighting.style || '');
    _setVal('lightSource', _scene.lighting.source || '');
    _setVal('lightIntensity', _scene.lighting.intensity);

    // Environment
    _setVal('envLocation', _scene.environment.location);
    _setVal('envLocationType', _scene.environment.location_type);
    _setVal('envTimeOfDay', _scene.environment.time_of_day);
    _setVal('envWeather', _scene.environment.weather);
    _setVal('envAtmosphere', _scene.environment.atmosphere);

    // Materials
    _setVal('materialTexture', _scene.materials.texture);
    _setVal('materialFinish', _scene.materials.finish);

    // Style
    _setVal('styleAesthetic', _scene.style.aesthetic);
    _setVal('styleTone', _scene.style.tone);
    _setVal('styleEra', _scene.style.era);

    // Effects
    document.querySelectorAll('.effect-chip').forEach(chip => {
      chip.classList.toggle('effect-chip--active',
        _scene.style.effects.includes(chip.dataset.effectId));
    });

    // Custom
    _setVal('customInstructions', _scene.custom_instructions);
    _setVal('textOverlayContent', _scene.text_overlay.content);
    _setVal('textOverlayPlacement', _scene.text_overlay.placement);

    // Meta
    _setVal('aspectRatioSelect', _scene.meta.aspect_ratio);
    _setVal('modelSelect', _scene.meta.model);

    // Resolution
    document.querySelectorAll('.res-btn').forEach(btn => {
      btn.classList.toggle('res-btn--active', btn.dataset.res === _scene.meta.resolution);
    });

    // Reference images
    _renderReferenceList();

    _updatePromptOutput();
  }

  function _refreshHistory() {
    const list = document.getElementById('historyList');
    if (!list) return;

    const history = Library.getHistory(30);

    if (history.length === 0) {
      list.innerHTML = '<p class="history-empty">No generation history yet.</p>';
      return;
    }

    list.innerHTML = '';
    history.forEach(h => {
      const item = document.createElement('div');
      item.className = 'history-item';
      const time = new Date(h.timestamp).toLocaleString();
      const promptPreview = (h.textPrompt || '').slice(0, 80);
      item.innerHTML = `
        <span class="history-item__status ${h.success ? 'history-item__status--success' : 'history-item__status--fail'}"></span>
        <span class="history-item__prompt">${_escapeHtml(promptPreview)}</span>
        <span class="history-item__time">${time}</span>
      `;
      item.addEventListener('click', () => {
        if (h.scene) {
          _scene = JSON.parse(JSON.stringify(h.scene));
          _loadSceneToUI();
          _switchPanel('director');
          _toast('Loaded from history', 'info');
        }
      });
      list.appendChild(item);
    });
  }

  // ═══ Settings Panel ═══

  function _bindSettingsPanel() {
    _onClick('saveApiKeyBtn', () => {
      const key = document.getElementById('apiKeyInput')?.value;
      if (!key?.trim()) {
        _toast('Please enter an API key.', 'warning');
        return;
      }
      NB_API.setApiKey(key.trim());
      _updateApiStatus();
      _toast('API key saved', 'success');
    });

    _onClick('validateApiKeyBtn', async () => {
      const key = document.getElementById('apiKeyInput')?.value || NB_API.getApiKey();
      if (!key?.trim()) {
        _toast('No API key to validate.', 'warning');
        return;
      }
      _updateApiStatusState('validating');
      const valid = await NB_API.validateApiKey(key.trim());
      if (valid) {
        NB_API.setApiKey(key.trim());
        _updateApiStatus();
        _toast('API key is valid', 'success');
      } else {
        _updateApiStatusState('disconnected');
        _toast('API key is invalid', 'error');
      }
    });

    _onClick('exportAllBtn', () => {
      const allData = {
        library: Library.exportLibrary(),
        elements: Elements.exportElements(),
        exportDate: new Date().toISOString()
      };
      _downloadJson(JSON.stringify(allData, null, 2), 'nb-full-export.json');
      _toast('All data exported', 'success');
    });

    const importAllInput = document.getElementById('importAllInput');
    if (importAllInput) {
      importAllInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const data = JSON.parse(ev.target.result);
            if (data.library) Library.importLibrary(data.library);
            if (data.elements) Elements.importElements(data.elements);
            _toast('Data imported successfully', 'success');
          } catch (err) {
            _toast('Import failed: ' + err.message, 'error');
          }
        };
        reader.readAsText(file);
        importAllInput.value = '';
      });
    }

    _onClick('clearAllBtn', () => {
      if (confirm('This will clear ALL saved data including prompts, elements, and history. Continue?')) {
        localStorage.clear();
        location.reload();
      }
    });

    // Load saved key into input
    const savedKey = NB_API.getApiKey();
    if (savedKey) {
      const input = document.getElementById('apiKeyInput');
      if (input) input.value = savedKey;
    }
  }

  function _updateApiStatus() {
    const connected = NB_API.isConnected();
    _updateApiStatusState(connected ? 'connected' : 'disconnected');
  }

  function _updateApiStatusState(state) {
    const sidebarStatus = document.getElementById('apiStatus');
    const detailStatus = document.getElementById('apiStatusDetail');

    const states = {
      connected: { dotClass: 'status-dot--connected', text: 'API Connected' },
      disconnected: { dotClass: 'status-dot--disconnected', text: 'API Disconnected' },
      validating: { dotClass: 'status-dot--validating', text: 'Validating...' }
    };

    const s = states[state] || states.disconnected;

    if (sidebarStatus) {
      sidebarStatus.innerHTML = `
        <span class="status-dot ${s.dotClass}"></span>
        <span>${s.text}</span>
      `;
    }

    if (detailStatus) {
      detailStatus.innerHTML = `
        <span class="status-dot ${s.dotClass}"></span>
        <span>${s.text}</span>
      `;
    }
  }

  // ═══ Utility Functions ═══

  function _onClick(id, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', handler);
  }

  function _setVal(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value || '';
  }

  function _resetFormFields() {
    document.querySelectorAll('#panel-director .form-input').forEach(input => {
      if (input.tagName === 'SELECT') {
        input.selectedIndex = 0;
      } else {
        input.value = '';
      }
    });
    document.querySelectorAll('.effect-chip').forEach(chip => chip.classList.remove('effect-chip--active'));
    document.getElementById('cameraHint').textContent = '';
    document.getElementById('apertureHint').textContent = '';
    document.getElementById('lightingHint').textContent = '';
    _renderReferenceList();
  }

  function _copyToClipboard(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => _fallbackCopy(text));
    } else {
      _fallbackCopy(text);
    }
  }

  function _fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  function _downloadJson(data, filename) {
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function _escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function _getAutoTags() {
    const tags = [];
    if (_scene.technical.camera_body) {
      const cam = NB_CONFIG.getCameraById(_scene.technical.camera_body);
      if (cam) tags.push(cam.category);
    }
    if (_scene.composition.framing) {
      const frame = NB_CONFIG.SHOT_GEOMETRY.find(s => s.id === _scene.composition.framing);
      if (frame) tags.push(frame.name);
    }
    if (_scene.lighting.style) {
      const ls = NB_CONFIG.LIGHTING_STYLES.find(l => l.id === _scene.lighting.style);
      if (ls) tags.push(ls.name);
    }
    if (_scene.style.tone) tags.push(_scene.style.tone);
    return tags;
  }

  // ─── Toast Notifications ───
  function _toast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ─── Loading Overlay ───
  function _showLoading(message) {
    const overlay = document.getElementById('loadingOverlay');
    const msg = document.getElementById('loadingMessage');
    if (overlay) overlay.style.display = 'flex';
    if (msg) msg.textContent = message || 'Processing...';
  }

  function _hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.style.display = 'none';
  }

  // ─── Public ───
  return { init };
})();

// ─── Boot ───
document.addEventListener('DOMContentLoaded', App.init);
