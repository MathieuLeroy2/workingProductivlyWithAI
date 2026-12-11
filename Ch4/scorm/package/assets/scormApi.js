/*
 * Minimale SCORM 1.2 API-wrapper.
 * Zoekt de API in de parent-keten en in window.opener.
 * Zonder LMS schakelt hij over op een lokale mock die in localStorage bewaart,
 * zodat de docent het pakket lokaal kan previewen.
 */
(function (global) {
  "use strict";

  var PREVIEW_KEY = "ch1scorm.preview.v1";

  function findAPI(win) {
    var depth = 0;
    try {
      while (win && !win.API && win.parent && win.parent !== win && depth < 500) {
        depth += 1;
        win = win.parent;
      }
      return win && win.API ? win.API : null;
    } catch (e) {
      return null; /* parent van een ander domein: geen LMS bereikbaar */
    }
  }

  function locateAPI() {
    var api = findAPI(global);
    try {
      if (!api && global.opener) {
        api = findAPI(global.opener);
      }
    } catch (e) {}
    return api;
  }

  function MockAPI() {
    this.initialized = false;
    this.data = {};
    try {
      var raw = global.localStorage.getItem(PREVIEW_KEY);
      if (raw) { this.data = JSON.parse(raw); }
    } catch (e) { /* localStorage kan geblokkeerd zijn */ }
  }
  MockAPI.prototype.LMSInitialize = function () { this.initialized = true; return "true"; };
  MockAPI.prototype.LMSGetValue = function (key) {
    return Object.prototype.hasOwnProperty.call(this.data, key) ? String(this.data[key]) : "";
  };
  MockAPI.prototype.LMSSetValue = function (key, value) {
    this.data[key] = String(value);
    return "true";
  };
  MockAPI.prototype.LMSCommit = function () {
    try { global.localStorage.setItem(PREVIEW_KEY, JSON.stringify(this.data)); } catch (e) {}
    return "true";
  };
  MockAPI.prototype.LMSFinish = function () {
    try { global.localStorage.setItem(PREVIEW_KEY, JSON.stringify(this.data)); } catch (e) {}
    return "true";
  };
  MockAPI.prototype.LMSGetLastError = function () { return "0"; };
  MockAPI.prototype.LMSGetErrorString = function () { return ""; };
  MockAPI.prototype.LMSGetDiagnostic = function () { return ""; };

  var api = locateAPI();
  var isPreview = false;

  if (!api) {
    api = new MockAPI();
    isPreview = true;
  }

  var initialized = false;

  function init() {
    if (initialized) { return true; }
    var ok = api.LMSInitialize("");
    initialized = ok === "true" || ok === true;
    return initialized;
  }

  function get(key) {
    if (!initialized) { return ""; }
    try { return api.LMSGetValue(key); } catch (e) { return ""; }
  }

  function set(key, value) {
    if (!initialized) { return false; }
    try { return api.LMSSetValue(key, value) === "true"; } catch (e) { return false; }
  }

  function commit() {
    if (!initialized) { return false; }
    try { return api.LMSCommit("") === "true"; } catch (e) { return false; }
  }

  function finish() {
    if (!initialized) { return false; }
    try { api.LMSFinish(""); } catch (e) {}
    initialized = false;
    return true;
  }

  global.Scorm = {
    init: init,
    get: get,
    set: set,
    commit: commit,
    finish: finish,
    isPreview: function () { return isPreview; }
  };
})(window);
