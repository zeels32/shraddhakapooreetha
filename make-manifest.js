// Writes <tilesFolder>/manifest.json listing every image in the tile folder.
// Static hosts such as Vercel, Netlify and GitHub Pages don't list folders,
// so the pages read this file instead. Runs automatically on Vercel (see vercel.json);
// run it yourself with `node make-manifest.js` after adding or removing photos.
const fs = require('fs');
const path = require('path');

const root = __dirname;
let cfg = {};
try {
  const txt = fs.readFileSync(path.join(root, 'config.json'), 'utf8')
    .replace(/^﻿/, '')
    .replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')
    .replace(/,\s*([}\]])/g, '$1');
  const raw = JSON.parse(txt);
  for (const k in raw) cfg[k.toLowerCase().replace(/[^a-z0-9]/g, '')] = raw[k];
} catch (e) {
  console.warn('config.json not read (' + e.message + '); using defaults.');
}

const folder = String(cfg.tilesfolder || 'shraddha').trim().replace(/^\.?\/+|\/+$/g, '');
const dir = path.join(root, folder);
const IMG = /\.(jpe?g|png|webp|gif|bmp)$/i;

if (!fs.existsSync(dir)) {
  const near = fs.readdirSync(root).find(n => n.toLowerCase() === folder.toLowerCase());
  console.error(`Tile folder "${folder}" not found.` + (near ? ` Did you mean "${near}"? Vercel is case-sensitive.` : ''));
  process.exit(1);
}

const files = fs.readdirSync(dir).filter(n => IMG.test(n) && fs.statSync(path.join(dir, n)).isFile()).sort();
fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(files, null, 0) + '\n');
console.log(`Wrote ${folder}/manifest.json with ${files.length} images.`);

const main = String(cfg.mainportrait || 'main.png').trim();
if (!fs.existsSync(path.join(root, main))) {
  const near = fs.readdirSync(root).find(n => n.toLowerCase() === main.toLowerCase());
  console.warn(`Main portrait "${main}" not found.` + (near ? ` Found "${near}" — names are case-sensitive on Vercel.` : ''));
}
