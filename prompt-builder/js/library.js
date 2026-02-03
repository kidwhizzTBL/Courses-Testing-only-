/**
 * Nano Banana Pro Prompt Builder - Library & History System
 *
 * Manages prompt saving, pinning, organizing, search, and
 * version history for the professional workspace.
 */

const Library = (() => {
  'use strict';

  const STORAGE_KEY = 'nb_library';
  const HISTORY_KEY = 'nb_history';
  const MAX_HISTORY = 200;

  let _library = [];
  let _history = [];
  let _collections = ['Favorites', 'Work in Progress', 'Final'];

  // ─── Initialize ───
  function init() {
    try {
      const savedLib = localStorage.getItem(STORAGE_KEY);
      if (savedLib) _library = JSON.parse(savedLib);

      const savedHist = localStorage.getItem(HISTORY_KEY);
      if (savedHist) _history = JSON.parse(savedHist);

      const savedCollections = localStorage.getItem('nb_collections');
      if (savedCollections) _collections = JSON.parse(savedCollections);
    } catch (e) {
      _library = [];
      _history = [];
    }
  }

  function _saveLibrary() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(_library));
    } catch (e) {
      // storage full
    }
  }

  function _saveHistory() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(_history));
    } catch (e) {
      // storage full
    }
  }

  function _saveCollections() {
    try {
      localStorage.setItem('nb_collections', JSON.stringify(_collections));
    } catch (e) {
      // storage full
    }
  }

  // ─── Save a prompt to library ───
  function savePrompt(entry) {
    const item = {
      id: _generateId(),
      name: entry.name || 'Untitled Prompt',
      description: entry.description || '',
      scene: entry.scene,
      textPrompt: entry.textPrompt || '',
      jsonBlueprint: entry.jsonBlueprint || null,
      thumbnail: entry.thumbnail || null,
      collection: entry.collection || null,
      pinned: false,
      rating: 0,
      tags: entry.tags || [],
      created: new Date().toISOString(),
      modified: new Date().toISOString(),
      version: 1,
      versions: []
    };

    _library.unshift(item);
    _saveLibrary();
    return item;
  }

  // ─── Update a saved prompt ───
  function updatePrompt(id, updates) {
    const item = _library.find(p => p.id === id);
    if (!item) return null;

    // Save current state as a version
    if (updates.scene || updates.textPrompt) {
      item.versions.push({
        version: item.version,
        scene: JSON.parse(JSON.stringify(item.scene)),
        textPrompt: item.textPrompt,
        timestamp: item.modified
      });
      item.version++;
    }

    if (updates.name !== undefined) item.name = updates.name;
    if (updates.description !== undefined) item.description = updates.description;
    if (updates.scene) item.scene = updates.scene;
    if (updates.textPrompt) item.textPrompt = updates.textPrompt;
    if (updates.jsonBlueprint) item.jsonBlueprint = updates.jsonBlueprint;
    if (updates.thumbnail) item.thumbnail = updates.thumbnail;
    if (updates.collection !== undefined) item.collection = updates.collection;
    if (updates.tags) item.tags = updates.tags;
    if (updates.rating !== undefined) item.rating = updates.rating;

    item.modified = new Date().toISOString();
    _saveLibrary();
    return item;
  }

  // ─── Toggle pin ───
  function togglePin(id) {
    const item = _library.find(p => p.id === id);
    if (!item) return false;
    item.pinned = !item.pinned;
    _saveLibrary();
    return item.pinned;
  }

  // ─── Delete prompt ───
  function deletePrompt(id) {
    _library = _library.filter(p => p.id !== id);
    _saveLibrary();
  }

  // ─── Get all saved prompts ───
  function getAll(options = {}) {
    let results = [..._library];

    // Filter by collection
    if (options.collection) {
      results = results.filter(p => p.collection === options.collection);
    }

    // Filter by tags
    if (options.tags && options.tags.length) {
      results = results.filter(p =>
        options.tags.some(tag => p.tags.includes(tag))
      );
    }

    // Filter by pinned
    if (options.pinnedOnly) {
      results = results.filter(p => p.pinned);
    }

    // Search
    if (options.search) {
      const q = options.search.toLowerCase();
      results = results.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.textPrompt.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (options.sortBy) {
      case 'name':
        results.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'oldest':
        results.sort((a, b) => new Date(a.created) - new Date(b.created));
        break;
      case 'newest':
      default:
        results.sort((a, b) => new Date(b.modified) - new Date(a.modified));
        break;
    }

    // Pinned first
    results.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    return results;
  }

  // ─── Get prompt by ID ───
  function getById(id) {
    return _library.find(p => p.id === id);
  }

  // ─── Get version history ───
  function getVersionHistory(id) {
    const item = _library.find(p => p.id === id);
    if (!item) return [];
    return [{
      version: item.version,
      scene: item.scene,
      textPrompt: item.textPrompt,
      timestamp: item.modified,
      current: true
    }, ...item.versions.reverse()];
  }

  // ─── Restore version ───
  function restoreVersion(id, version) {
    const item = _library.find(p => p.id === id);
    if (!item) return null;

    const versionData = item.versions.find(v => v.version === version);
    if (!versionData) return null;

    return updatePrompt(id, {
      scene: versionData.scene,
      textPrompt: versionData.textPrompt
    });
  }

  // ─── Collections management ───
  function getCollections() {
    return [..._collections];
  }

  function addCollection(name) {
    if (!_collections.includes(name)) {
      _collections.push(name);
      _saveCollections();
    }
  }

  function removeCollection(name) {
    _collections = _collections.filter(c => c !== name);
    // Move items from this collection to uncollected
    _library.forEach(p => {
      if (p.collection === name) p.collection = null;
    });
    _saveCollections();
    _saveLibrary();
  }

  // ─── Generation History ───
  function addToHistory(entry) {
    const historyItem = {
      id: _generateId(),
      scene: entry.scene,
      textPrompt: entry.textPrompt,
      jsonBlueprint: entry.jsonBlueprint || null,
      result: entry.result || null,
      thumbnail: entry.thumbnail || null,
      timestamp: new Date().toISOString(),
      model: entry.model || 'gemini-3-pro-image-preview',
      success: entry.success !== false,
      duration: entry.duration || null
    };

    _history.unshift(historyItem);

    // Trim history
    if (_history.length > MAX_HISTORY) {
      _history = _history.slice(0, MAX_HISTORY);
    }

    _saveHistory();
    return historyItem;
  }

  function getHistory(limit = 50) {
    return _history.slice(0, limit);
  }

  function clearHistory() {
    _history = [];
    _saveHistory();
  }

  function getHistoryItem(id) {
    return _history.find(h => h.id === id);
  }

  // ─── Export / Import ───
  function exportLibrary() {
    return JSON.stringify({
      library: _library,
      collections: _collections,
      exportDate: new Date().toISOString(),
      version: '2.0'
    }, null, 2);
  }

  function importLibrary(json) {
    try {
      const data = JSON.parse(json);
      if (data.library && Array.isArray(data.library)) {
        // Merge, avoiding duplicates by ID
        const existingIds = new Set(_library.map(p => p.id));
        const newItems = data.library.filter(p => !existingIds.has(p.id));
        _library.push(...newItems);
        _saveLibrary();

        if (data.collections) {
          data.collections.forEach(c => addCollection(c));
        }

        return newItems.length;
      }
      return 0;
    } catch (e) {
      throw new Error('Invalid library data');
    }
  }

  // ─── Statistics ───
  function getStats() {
    return {
      totalPrompts: _library.length,
      pinnedCount: _library.filter(p => p.pinned).length,
      collections: _collections.length,
      historyCount: _history.length,
      topTags: _getTopTags(10),
      recentActivity: _history.slice(0, 5).map(h => ({
        timestamp: h.timestamp,
        success: h.success
      }))
    };
  }

  function _getTopTags(limit) {
    const tagCounts = {};
    _library.forEach(p => {
      p.tags.forEach(t => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });
    return Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([tag, count]) => ({ tag, count }));
  }

  function _generateId() {
    return 'lib_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  // Initialize
  init();

  return {
    savePrompt,
    updatePrompt,
    togglePin,
    deletePrompt,
    getAll,
    getById,
    getVersionHistory,
    restoreVersion,
    getCollections,
    addCollection,
    removeCollection,
    addToHistory,
    getHistory,
    clearHistory,
    getHistoryItem,
    exportLibrary,
    importLibrary,
    getStats
  };
})();
