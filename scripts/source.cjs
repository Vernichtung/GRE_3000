// Keep a single runnable HTML file at the repository root.
// Also support a flat, directly editable copy and the dist/ hosting package.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const project = ['src', 'dist', '.'].map(folder => path.resolve(root, folder))
  .find(folder => fs.existsSync(path.join(folder, 'lexicon.js')));
if (!project) throw Error('Missing vocabulary source');
function asset(name, folder = project) {
  const template = path.join(folder, 'index.template');
  return name === 'index.html' && fs.existsSync(template) ? template : path.join(folder, name);
}
module.exports = { project, asset };
