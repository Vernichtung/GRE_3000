const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const { project: source, asset } = require('../scripts/source.cjs');
if (!process.argv[2]) throw new Error('Usage: node scripts/build-single.cjs <output.html>');
const output = path.resolve(process.argv[2]);
if (path.extname(output).toLowerCase() !== '.html' || output === path.join(source, 'index.html')) {
  throw new Error('Choose a standalone .html output distinct from the source index.html.');
}
const read = name => fs.readFileSync(asset(name), 'utf8').replace(/\r\n/g, '\n');

// Preserve on-demand registration while keeping every drawing in the document.
const units = fs.readdirSync(path.join(source, 'scenes')).filter(name => /^unit-\d\d\.js$/.test(name)).sort();
assert.equal(units.length, 12);
const sceneScript = `const SCENES = Object.create(null);
installVignetteMaps();
const embeddedSceneUnits = [
${units.map(name => '() => {\n' + read('scenes/' + name) + '\n}').join(',\n')}
];
function ensureScene(word) {
  if (!SCENES[word.word]) {
    const unit = Math.floor((word.id - 1) / 50);
    const register = embeddedSceneUnits[unit];
    if (register) {
      register();
      embeddedSceneUnits[unit] = null;
    }
  }
  return SCENES[word.word] ? 'ready' : 'unavailable';
}`;
const registry = vm.createContext({});
vm.runInContext(read('words.js') + '\n'+read('lexicon.js')+'\n'+read('language.js')+ '\n' , registry);

assert.equal(vm.runInContext('WORDS.every(w => w.ipa && w.contexts.length===3 && w.contexts.every(c=>c.en && c.zh))',registry),true,'Missing pronunciation or example');
let html = read('index.html');
// A partially edited volume must fail the build before it can ship offline.
const pictureScripts = [...html.matchAll(/<script src="(acting[^"]*\.js)"><\/script>/g)];
for (const [,file] of pictureScripts) vm.runInContext(read(file), registry, {filename:file});
vm.runInContext(sceneScript,registry);
assert.equal(vm.runInContext('WORDS.length === 3062 && WORDS.every(w => ensureScene(w) === "ready") && Object.keys(SCENES).length === WORDS.length', registry), true);
assert.equal(vm.runInContext(`actingCards.size === WORDS.length && WORDS.every(w => {
  const story=actingCards.get(w.word);
  return !!story && !!memoryWorlds[story.setting] && story.tracks.some(track=>track.bird)
    && story.beats.length===3 && story.beats.every(beat=>beat.trim().length);
})`, registry),true,'Each headword needs a complete illustrated memory story.');
html = html.replace(/<link rel="(icon|apple-touch-icon)" href="([^"]+)"[^>]*>/g, (_, rel, icon) => {
  const data = fs.readFileSync(path.join(source, icon)).toString('base64');
  return `<link rel="${rel}" href="data:image/png;base64,${data}" type="image/png">`;
});
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, file) => {
  const css = read(file);
  assert.doesNotMatch(css, /<\/style\b|@import\b/i);
  for (const match of css.matchAll(/url\(\s*['"]?([^'")]+)/gi)) assert.match(match[1], /^(data:|#)/);
  return '<style>\n' + css + '\n</style>';
});
html = html.replace(/<script(?: defer)? src="([^"]+)"><\/script>/g, (_, file) => {
  if (file === 'pwa.js') return ''; // The file itself contains every offline asset.
  let code = file === 'scenes.js' ? sceneScript : read(file);
  if (file === 'progress.js') {
    code = code.replace(/\s*<div id="offlineTools"[^\n]+?<\/div>/, '')
      .replace('换设备或切换到网页版时，可以通过备份接着学。', '移动文件或更换设备前，请先导出备份。');
  }
  assert.doesNotMatch(code, /<\/script\b/i);
  new vm.Script(code, {filename: file});
  return '<script>\n' + code + '\n</script>';
});
assert.doesNotMatch(html, /<script\b[^>]*\bsrc=|<link\b[^>]*rel="(?:stylesheet|manifest|preconnect)"|navigator\.serviceWorker/i);
if (process.argv.includes('--check')) {
  if (fs.readFileSync(output, 'utf8') !== html) throw Error('Rebuild the standalone file from the current sources.');
} else fs.writeFileSync(output, html, 'utf8');
console.log(path.basename(output), fs.statSync(output).size, 'bytes; verified 3062 IPA entries, 9186 examples, 3062 memory animations and 3062 diagrams.');
