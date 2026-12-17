import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

// Run after the production build. Includes every route, not just the homepage.
const assets = 'dist/assets';
const files = readdirSync(assets);
const scripts = files.filter(file => file.endsWith('.js'));
assert(scripts.length > 0, 'Build the app before checking its budget.');
const javascript = scripts.reduce((total, file) => total + gzipSync(readFileSync(`${assets}/${file}`)).length, 0);
assert(javascript < 120_000, `Compressed JavaScript exceeds 120 KB: ${javascript} bytes`);
const previews = ['cardranking', 'fuyoh', 'check4d', 'angelcircle', 'idential', 'anthonyLondon'];
const images = previews.map(name => {
  const file = files.find(file => file.startsWith(`${name}-`) && file.endsWith('.webp'));
  assert(file, `Missing optimized preview: ${name}`);
  return statSync(`${assets}/${file}`).size;
}).reduce((sum, size) => sum + size, 0);
assert(images < 400_000, `Project previews exceed 400 KB: ${images} bytes`);
// iA Writer Quattro, two weights (latin). Only .woff2 counts: browsers never fetch the .woff fallback.
const fonts = files.filter(file => file.endsWith('.woff2')).reduce((total, file) => total + statSync(`${assets}/${file}`).size, 0);
assert(fonts < 100_000, `Fonts exceed 100 KB: ${fonts} bytes`);
console.log(`Performance budgets passed: ${(javascript / 1000).toFixed(1)} KB gzip JavaScript across all routes; ${(images / 1000).toFixed(1)} KB project previews; ${(fonts / 1000).toFixed(1)} KB fonts.`);
