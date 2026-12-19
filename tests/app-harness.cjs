const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const { project, asset } = require('../scripts/source.cjs');

function createApp(initialStorage = {}, { deferScenes = false } = {}) {
  const storage = new Map(Object.entries(initialStorage));
  const localStorage = {
    getItem(key) { return storage.has(key) ? storage.get(key) : null; },
    setItem(key, value) { storage.set(key, String(value)); },
    removeItem(key) { storage.delete(key); },
  };
  const gradient = { addColorStop() {} };
  const canvasContext = new Proxy({ measureText: text => ({ width: String(text).length * 8 }), createLinearGradient: () => gradient, createRadialGradient: () => gradient }, { get(target, key) { return key in target ? target[key] : () => {}; } });
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) {
      const classes = new Set();
      const listeners = {};
      const el = {
        id, value: '', textContent: '', innerHTML: '', className: '', style: {}, dataset: {}, disabled: false, attributes: {},
        clientWidth: 640, clientHeight: 360, width: 640, height: 360,
        classList: { add(...items) { items.forEach(x => classes.add(x)); }, remove(...items) { items.forEach(x => classes.delete(x)); }, contains(x) { return classes.has(x); }, toggle(x, force) { if (force === undefined ? !classes.has(x) : force) classes.add(x); else classes.delete(x); } },
        getContext() { return canvasContext; },
        getBoundingClientRect() { return { width: 640, height: 360, left: 0, top: 0 }; },
        addEventListener(name, callback) { (listeners[name] ||= []).push(callback); },
        dispatch(name, event = {}) { for (const cb of listeners[name] || []) cb({ target: el, preventDefault() {}, ...event }); },
        querySelectorAll() { return []; }, querySelector() { return null; },
        setAttribute(name, value) { this.attributes[name] = String(value); },
        getAttribute(name) { return this.attributes[name] ?? null; },
        removeAttribute(name) { delete this.attributes[name]; }, focus() {}, scrollIntoView() {}, closest() { return null; },
      };
      elements.set(id, el);
    }
    return elements.get(id);
  }
  const documentListeners = {};
  const sceneRequests = [];
  const pendingScripts = new Map();
  const document = {
    hidden: false, getElementById: element, querySelectorAll() { return []; }, querySelector() { return null; },
    createElement(tag) { return tag === 'script' ? {} : element(tag); },
    head: { appendChild(script) {
      sceneRequests.push(script.src);
      pendingScripts.set(script.src, script);
    } },
    addEventListener(name, callback) { (documentListeners[name] ||= []).push(callback); },
    dispatch(name, event = {}) { for (const callback of documentListeners[name] || []) callback(event); },
    documentElement: element('documentElement'), body: element('body'),
  };
  const window = { devicePixelRatio: 1, addEventListener() {}, innerWidth: 1200, innerHeight: 800, matchMedia() { return { matches: false, addEventListener() {} }; } };
  let raf = 0;
  const sandbox = vm.createContext({ document, window, localStorage, console, Date, Math, setTimeout() { return 1; }, clearTimeout() {}, requestAnimationFrame() { return ++raf; }, cancelAnimationFrame() {}, performance: { now: () => 0 }, SpeechSynthesisUtterance: function() {} });
  sandbox.Path2D = class Path2D {};
  function execute(file) {
    vm.runInContext(fs.readFileSync(path.join(project, file), 'utf8'), sandbox, { filename: file });
  }
  function finishScene(file, success = true) {
    const script = pendingScripts.get(file);
    if (!script) throw new Error('No pending request for ' + file);
    pendingScripts.delete(file);
    if (success) {
      execute(file);
      script.onload();
    } else {
      script.onerror();
    }
  }
  function settleScripts() {
    if (!deferScenes) for (const file of pendingScripts.keys()) finishScene(file);
  }
  function run(code) {
    const result = vm.runInContext(code, sandbox);
    settleScripts();
    return result;
  }
  // Load data and drawings in the exact order used by a real browser.
  const html = fs.readFileSync(asset('index.html'),'utf8');
  const scripts = [...html.matchAll(/<script src="(acting[^"]*\.js)"><\/script>/g)].map(match=>match[1]);
  for (const file of ['words.js','lexicon.js','language.js','core.js',...scripts,'scenes.js','lesson.js','app.js']) execute(file);
  settleScripts();
  return { sandbox, storage, element, document, window, sceneRequests, finishScene, run };
}
module.exports = { createApp, project };
