// Each unit registers its 50 original canvas scenes in this shared table.
// Classic script tags also load from disk when the app opens via file://.
const SCENES = Object.create(null);
installVignetteMaps();
const sceneUnits = new Map();

function retryUnavailableScenes() {
  let retry = false;
  for (const [unit, status] of sceneUnits) {
    if (status === 'failed') {
      sceneUnits.delete(unit);
      retry = true;
    }
  }
  if (retry) renderFrame();
}

window.addEventListener('online', retryUnavailableScenes);
document.addEventListener('cixu:scenes-saved', retryUnavailableScenes);

function sceneUnitFor(word) {
  return Math.ceil(word.id / 50);
}

function ensureScene(word) {
  if (SCENES[word.word]) return 'ready';

  const unit = sceneUnitFor(word);
  if (sceneUnits.has(unit)) {
    return sceneUnits.get(unit) === 'loading' ? 'loading' : 'unavailable';
  }

  sceneUnits.set(unit, 'loading');
  const script = document.createElement('script');
  script.src = 'scenes/unit-' + String(unit).padStart(2, '0') + '.js';
  function settle(status) {
    sceneUnits.set(unit, status);
    const current = getCurrentWordObj();
    if (current && sceneUnitFor(current) === unit) renderFrame();
  }
  script.onload = () => settle('loaded');
  script.onerror = () => settle('failed');
  document.head.appendChild(script);
  return 'loading';
}
