// Start a local copy of the static app with Node.js and no dependencies.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const { project: root, asset } = require('../scripts/source.cjs');
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon'
};
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep) || !types[path.extname(file)] || !['GET','HEAD'].includes(req.method)) {
    res.writeHead(404).end(); return;
  }
  const target = file === path.join(root, 'index.html') ? asset('index.html') : file;
  fs.stat(target, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404).end(); return; }
    res.writeHead(200, {'Content-Type': types[path.extname(file)], 'Content-Length': stat.size, 'Cache-Control': 'no-cache'});
    if (req.method === 'HEAD') res.end();
    else fs.createReadStream(target).on('error', () => res.destroy()).pipe(res);
  });
});
server.on('error', err => { console.error(err.message); process.exitCode = 1; });
server.listen(Number(process.argv[2] || 4173), '127.0.0.1', () => console.log('http://127.0.0.1:' + server.address().port + '/'));
