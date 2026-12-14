// Railway Websites uses RAILPACK_SPA_OUTPUT_DIR=dist. Staticfile disables SPA fallback.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const dir = 'dist';
assert(!fs.existsSync(dir), 'Build in a fresh checkout to prevent stale files');
require('./build.js');

// Publish only public routes and assets. Keep source data and drafts private.
const files = [
  "404.html",
  "about",
  "appointments",
  "assets",
  "before-after",
  "contact",
  "css",
  "departments",
  "doctors",
  "emergency",
  "health",
  "index.html",
  "js",
  "packages",
  "patients",
  "privacy",
  "refer",
  "robots.txt",
  "site.webmanifest",
  "sitemap.xml"
];
fs.mkdirSync(dir);
for (const file of files) {
  fs.cpSync(file, path.join(dir, file), { recursive: true, filter(p) {
    const info = fs.lstatSync(p);
    if (path.basename(p) === '.gitkeep' || p.endsWith('.md')) return false;
    assert(!info.isSymbolicLink() && !path.basename(p).startsWith('.') && info.size <= 25 * 1024 * 1024, p);
    return true;
  }});
}
fs.copyFileSync('scripts/_headers', dir + '/_headers');

// Check references against the exact release file names, including case.
const list = fs.readdirSync(dir, { recursive: true }).filter(p => fs.statSync(path.join(dir, p)).isFile());
const names = new Set(list.map(p => p.split(path.sep).join('/')));
let total = 0, links = 0;
const missing = new Set();
for (const p of names) {
  const file = path.join(dir, p);
  total += fs.statSync(file).size;
  if (!/\.(html|css)$/.test(p)) continue;
  const content = fs.readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const base = new URL(p, 'https://preview.invalid/');
  for (const m of content.matchAll(/(?:\s(?:href|src|poster|action)=["']([^"']+)|url\(\s*['"]?([^)'"]+))/gi)) {
    const url = new URL(m[1] || m[2], base);
    if (url.origin !== base.origin) continue;
    const ref = decodeURIComponent(url.pathname.slice(1));
    links++;
    const index = (ref && !ref.endsWith('/') ? ref + '/' : ref) + 'index.html';
    if (!names.has(ref) && !names.has(index)) missing.add(ref);
  }
}
console.log({ files: list.length, links, total, missing: [...missing].slice(0, 15) });
assert(total < 1024 ** 3 && missing.size === 0);
