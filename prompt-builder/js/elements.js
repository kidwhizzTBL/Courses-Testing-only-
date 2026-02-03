/**
 * Nano Banana Pro Prompt Builder - Elements Consistency Framework
 *
 * Manages character identity locking, multi-image fusion,
 * semantic masking, and cross-scene element reuse.
 */

const Elements = (() => {
  'use strict';

  const STORAGE_KEY = 'nb_elements';
  const MAX_CHARACTERS_PER_SCENE = 4;
  const MAX_REFERENCE_IMAGES = 14;
  const HIGH_FIDELITY_MAX = 6;

  // ─── Usage types for reference images ───
  const USAGE_TYPES = {
    face_id: {
      name: 'Face Identity',
      description: 'Swaps the identity of the generated subject with the reference image',
      defaultInfluence: 0.9,
      promptPrefix: 'Keep the exact facial features, face shape, and identity from the reference image.'
    },
    pose_copy: {
      name: 'Pose Copy',
      description: 'Extracts the skeleton or stance from a reference to guide generation',
      defaultInfluence: 0.75,
      promptPrefix: 'Copy the exact body pose, stance, and positioning from the reference image.'
    },
    clothing_transfer: {
      name: 'Clothing Transfer',
      description: 'Isolates and replicates the outfit from a reference image',
      defaultInfluence: 0.85,
      promptPrefix: 'Replicate the exact clothing, outfit details, and accessories from the reference image.'
    },
    style_reference: {
      name: 'Style Reference',
      description: 'Uses the visual style and aesthetic of the reference',
      defaultInfluence: 0.6,
      promptPrefix: 'Match the visual style, color grading, and aesthetic quality of the reference image.'
    },
    depth_map: {
      name: 'Depth Map',
      description: 'Copies the 3D shape and volume of an object into the new scene',
      defaultInfluence: 0.7,
      promptPrefix: 'Use the spatial depth, volume, and 3D structure from the reference image.'
    },
    background_ref: {
      name: 'Background Reference',
      description: 'Uses the environment/background from the reference',
      defaultInfluence: 0.65,
      promptPrefix: 'Use the background environment and setting from the reference image.'
    },
    composition_ref: {
      name: 'Composition Reference',
      description: 'Matches the layout and framing from the reference',
      defaultInfluence: 0.5,
      promptPrefix: 'Match the overall composition, layout, and framing from the reference image.'
    }
  };

  // ─── Element storage ───
  let _elements = [];
  let _activeProject = 'default';

  // ─── Initialize from storage ───
  function init() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        _elements = JSON.parse(saved);
      }
    } catch (e) {
      _elements = [];
    }
  }

  function _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(_elements));
    } catch (e) {
      // Storage full or unavailable
    }
  }

  // ─── Create a new element (character/object) ───
  function createElement(options) {
    const element = {
      id: _generateId(),
      project: _activeProject,
      type: options.type || 'character',
      name: options.name || 'Unnamed Element',
      description: options.description || '',
      created: new Date().toISOString(),
      modified: new Date().toISOString(),

      // Identity markers
      identity: {
        facialStructure: options.facialStructure || '',
        proportions: options.proportions || '',
        distinguishingFeatures: options.distinguishingFeatures || '',
        skinTone: options.skinTone || '',
        hairStyle: options.hairStyle || '',
        hairColor: options.hairColor || '',
        eyeColor: options.eyeColor || '',
        age: options.age || '',
        gender: options.gender || '',
        build: options.build || ''
      },

      // Reference images
      references: [],

      // Default outfit / appearance
      defaultAppearance: {
        clothing: options.clothing || '',
        accessories: options.accessories || '',
        expression: options.expression || '',
        pose: options.pose || ''
      },

      // Lock parameters
      lockAttributes: options.lockAttributes || ['facialStructure', 'proportions', 'distinguishingFeatures'],
      influence: options.influence || 0.85,

      // Usage history
      scenes: [],
      tags: options.tags || []
    };

    _elements.push(element);
    _save();
    return element;
  }

  // ─── Add reference image to element ───
  function addReference(elementId, imageData) {
    const element = getById(elementId);
    if (!element) throw new Error(`Element ${elementId} not found`);

    const totalRefs = element.references.length;
    if (totalRefs >= MAX_REFERENCE_IMAGES) {
      throw new Error(`Maximum ${MAX_REFERENCE_IMAGES} reference images per element`);
    }

    const ref = {
      id: _generateId(),
      data: imageData.data,
      mimeType: imageData.mimeType || 'image/png',
      name: imageData.name || `Reference ${totalRefs + 1}`,
      usage_type: imageData.usage_type || 'face_id',
      strength: imageData.strength || USAGE_TYPES[imageData.usage_type || 'face_id'].defaultInfluence,
      added: new Date().toISOString(),
      notes: imageData.notes || '',
      isFidelitySlot: totalRefs < HIGH_FIDELITY_MAX
    };

    element.references.push(ref);
    element.modified = new Date().toISOString();
    _save();
    return ref;
  }

  // ─── Remove reference image ───
  function removeReference(elementId, refId) {
    const element = getById(elementId);
    if (!element) return;
    element.references = element.references.filter(r => r.id !== refId);
    element.modified = new Date().toISOString();
    _save();
  }

  // ─── Get element by ID ───
  function getById(id) {
    return _elements.find(e => e.id === id);
  }

  // ─── Get all elements for current project ───
  function getAll() {
    return _elements.filter(e => e.project === _activeProject);
  }

  // ─── Get elements by type ───
  function getByType(type) {
    return getAll().filter(e => e.type === type);
  }

  // ─── Update element ───
  function updateElement(id, updates) {
    const element = getById(id);
    if (!element) return null;

    // Update identity markers
    if (updates.identity) {
      Object.assign(element.identity, updates.identity);
    }
    if (updates.defaultAppearance) {
      Object.assign(element.defaultAppearance, updates.defaultAppearance);
    }
    if (updates.name !== undefined) element.name = updates.name;
    if (updates.description !== undefined) element.description = updates.description;
    if (updates.lockAttributes) element.lockAttributes = updates.lockAttributes;
    if (updates.influence !== undefined) element.influence = updates.influence;
    if (updates.tags) element.tags = updates.tags;

    element.modified = new Date().toISOString();
    _save();
    return element;
  }

  // ─── Delete element ───
  function deleteElement(id) {
    _elements = _elements.filter(e => e.id !== id);
    _save();
  }

  // ─── Build element instructions for prompt ───
  function buildElementPrompt(elementId, overrides = {}) {
    const element = getById(elementId);
    if (!element) return '';

    const parts = [];

    // Identity description
    const identity = element.identity;
    const identityParts = [];
    if (identity.age) identityParts.push(identity.age);
    if (identity.gender) identityParts.push(identity.gender);
    if (identity.build) identityParts.push(`${identity.build} build`);
    if (identity.skinTone) identityParts.push(`${identity.skinTone} skin`);
    if (identity.hairStyle && identity.hairColor) {
      identityParts.push(`${identity.hairColor} ${identity.hairStyle} hair`);
    }
    if (identity.eyeColor) identityParts.push(`${identity.eyeColor} eyes`);
    if (identity.distinguishingFeatures) identityParts.push(identity.distinguishingFeatures);

    if (identityParts.length) {
      parts.push(identityParts.join(', '));
    }

    // Lock instructions
    if (element.lockAttributes.length) {
      const lockDesc = element.lockAttributes.map(attr => {
        switch (attr) {
          case 'facialStructure': return 'facial structure';
          case 'proportions': return 'body proportions';
          case 'distinguishingFeatures': return 'distinguishing features';
          case 'hairStyle': return 'hair style';
          case 'skinTone': return 'skin tone';
          default: return attr;
        }
      });
      parts.push(`Keep the exact same ${lockDesc.join(', ')} as the reference.`);
    }

    // Appearance overrides or defaults
    const appearance = { ...element.defaultAppearance, ...overrides };
    if (appearance.clothing) parts.push(`Wearing ${appearance.clothing}`);
    if (appearance.accessories) parts.push(`with ${appearance.accessories}`);
    if (appearance.expression) parts.push(`${appearance.expression} expression`);
    if (appearance.pose) parts.push(appearance.pose);

    // Reference image instructions
    const fidelityRefs = element.references.filter(r => r.isFidelitySlot);
    if (fidelityRefs.length) {
      const refInstructions = fidelityRefs.map(ref => {
        const usageType = USAGE_TYPES[ref.usage_type];
        return usageType ? usageType.promptPrefix : '';
      }).filter(Boolean);
      if (refInstructions.length) {
        parts.push(refInstructions.join(' '));
      }
    }

    return parts.join('. ');
  }

  // ─── Prepare elements for scene inclusion ───
  function prepareForScene(elementIds) {
    if (elementIds.length > MAX_CHARACTERS_PER_SCENE) {
      throw new Error(`Maximum ${MAX_CHARACTERS_PER_SCENE} characters per scene`);
    }

    return elementIds.map(id => {
      const element = getById(id);
      if (!element) return null;

      return {
        id: element.id,
        type: element.type,
        name: element.name,
        prompt: buildElementPrompt(element.id),
        reference: element.references[0]?.data || null,
        referenceMimeType: element.references[0]?.mimeType || null,
        lockAttributes: element.lockAttributes,
        influence: element.influence
      };
    }).filter(Boolean);
  }

  // ─── Apply semantic mask description ───
  function createSemanticMask(description) {
    return {
      type: 'semantic',
      instruction: description,
      prompt: `Identify and modify only the following described region: ${description}. Preserve all other elements exactly as they appear in the reference.`
    };
  }

  // ─── Set active project ───
  function setProject(projectName) {
    _activeProject = projectName;
  }

  // ─── Export elements for backup ───
  function exportElements() {
    return JSON.stringify(getAll(), null, 2);
  }

  // ─── Import elements from backup ───
  function importElements(json) {
    try {
      const imported = JSON.parse(json);
      if (Array.isArray(imported)) {
        imported.forEach(el => {
          el.project = _activeProject;
          if (!el.id) el.id = _generateId();
        });
        _elements.push(...imported);
        _save();
        return imported.length;
      }
      return 0;
    } catch (e) {
      throw new Error('Invalid elements data');
    }
  }

  // ─── ID generator ───
  function _generateId() {
    return 'el_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  // Initialize on load
  init();

  return {
    USAGE_TYPES,
    MAX_CHARACTERS_PER_SCENE,
    MAX_REFERENCE_IMAGES,
    HIGH_FIDELITY_MAX,
    createElement,
    addReference,
    removeReference,
    getById,
    getAll,
    getByType,
    updateElement,
    deleteElement,
    buildElementPrompt,
    prepareForScene,
    createSemanticMask,
    setProject,
    exportElements,
    importElements
  };
})();
