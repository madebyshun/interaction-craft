import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { Resvg } = require('/Users/shun/projects/quadra/node_modules/@resvg/resvg-js');

const outDir = new URL('assets/ascii/', import.meta.url);
mkdirSync(outDir, { recursive: true });

const subjects = [
  ['q001-prod', 'assets/q001/q001-canonical-prod.svg'],
  ['swap', 'assets/elements/quadra-swap.svg'],
  ['launchpad', 'assets/elements/quadra-launchpad.svg'],
  ['wallet', 'assets/elements/quadra-wallet-signature.svg'],
  ['verdict', 'assets/elements/quadra-token-verdict.svg'],
];

// 4x4 Bayer ordered dither matrix
const BAYER4 = [
  [ 0,  8,  2, 10],
  [12,  4, 14,  6],
  [ 3, 11,  1,  9],
  [15,  7, 13,  5],
];

const SIZE = 240;
const CELL = 3; // 80x80 crisp 1-bit Bayer matrix

for (const [slug, relPath] of subjects) {
  const svgRaw = readFileSync(new URL(relPath, import.meta.url), 'utf8');
  const resvg = new Resvg(svgRaw, {
    fitTo: { mode: 'width', value: SIZE },
    background: 'rgba(0,0,0,0)',
  });
  const rendered = resvg.render();
  const rw = rendered.width;
  const rh = rendered.height;
  const pixels = rendered.pixels;

  // Center into a 240x240 viewBox preserving aspect ratio
  const scale = Math.min((SIZE - 16) / rw, (SIZE - 16) / rh);
  const drawW = rw * scale;
  const drawH = rh * scale;
  const offX = (SIZE - drawW) / 2;
  const offY = (SIZE - drawH) / 2;

  const cobaltRects = [];
  const paperRects = [];
  const indigoRects = [];

  for (let y = 0; y < SIZE; y += CELL) {
    for (let x = 0; x < SIZE; x += CELL) {
      const sx = Math.floor((x - offX) / scale);
      const sy = Math.floor((y - offY) / scale);
      if (sx < 0 || sy < 0 || sx >= rw || sy >= rh) continue;

      const idx = (sy * rw + sx) * 4;
      const a = pixels[idx + 3];
      if (a < 40) continue;

      const r = pixels[idx];
      const g = pixels[idx + 1];
      const b = pixels[idx + 2];
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const t = (BAYER4[(y / CELL) & 3][(x / CELL) & 3] + 0.5) / 16;

      const isCobalt = b > r + 35 && b > g + 18;
      if (isCobalt) {
        if (lum > t * 0.65) {
          cobaltRects.push(`M${x} ${y}h2v2h-2z`);
        } else {
          indigoRects.push(`M${x} ${y}h2v2h-2z`);
        }
      } else if (lum < 0.24) {
        // Dark ink outlines become bright cobalt matrix dots
        cobaltRects.push(`M${x} ${y}h2v2h-2z`);
      } else if (lum > t * 0.92) {
        // Warm paper planes become crisp 1-bit Bayer paper dots
        paperRects.push(`M${x} ${y}h2v2h-2z`);
      } else if (lum > t * 0.45) {
        // Subtle cobalt halftone midtone on dark ground
        cobaltRects.push(`M${x} ${y}h1v1h-1z`);
      }
    }
  }

  const outSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" shape-rendering="crispEdges">
<title>Quadra 1-bit Bayer ASCII · ${slug}</title>
<rect width="${SIZE}" height="${SIZE}" fill="#171b29"/>
<path fill="#2422cf" d="${indigoRects.join('')}"/>
<path fill="#0a3dff" d="${cobaltRects.join('')}"/>
<path fill="#fffdf6" d="${paperRects.join('')}"/>
</svg>\n`;

  writeFileSync(new URL(slug + '.svg', outDir), outSvg);
}
console.log('Generated 5 1-bit Bayer ASCII SVGs in assets/ascii/');
