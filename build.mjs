import { readFileSync, writeFileSync } from 'node:fs';
import { art } from './src/ink.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const {name} = JSON.parse(read('package.json'));
const ui = Object.fromEntries(['zh', 'en'].map(lang => [lang, JSON.parse(read(`locale/${lang}.json`)).ui]));
// Embed the drawings as isolated SVG images: no external resources, fonts or shared SVG ids.
const drawings = art.map(layers => layers.map(([part,svg,style]) =>
  [part, 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'),style]));
const src = read('src/client.js').replaceAll('__PACKAGE_NAME__', name)
  .replace("'__DRAWINGS__'", () => JSON.stringify(drawings))
  .replace("'__LOCALES__'", () => JSON.stringify(ui))
  .replace("'__STYLES__'", () => JSON.stringify(read('src/hitbox.css')));
writeFileSync(new URL('client.js', import.meta.url), src);
