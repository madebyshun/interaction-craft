import { writeFileSync } from 'node:fs';

const save = (path, svg) => writeFileSync(new URL('assets/' + path, import.meta.url), svg + '\n');
const palette = { ink: '#24221e', cobalt: '#0a3dff', indigo: '#2422cf', paper: '#fffdf6' };

// Custom lettering derived from the rectangular CRT silhouette and its clipped corners.
const lettering = 'M10 4H37L43 10V32L39 36L44 41H34L30 37H10L4 31V10Z M14 12L12 14V28L14 30H25L22 26H31L34 29L35 28V14L33 12Z M50 4H58V27L61 30H75L78 27V4H86V31L80 37H56L50 31Z M107 4H118L136 37H126L122 29H103L99 37H89Z M112.5 11L107 22H118Z M141 4H171L179 12V29L171 37H141Z M149 12V29H167L171 25V16L167 12Z M187 4H218L225 11V20L219 26L226 37H216L209 27H195V37H187Z M195 12V20H214L217 17V15L214 12Z M246 4H257L275 37H265L261 29H242L238 37H228Z M251.5 11L246 22H257Z';
for (const [file, color] of [['wordmark.svg', palette.cobalt], ['logo-on-blue.svg', palette.paper]]) {
  save('brand/' + file, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 279 45"><title>Quadra logotype</title><path fill="${color}" fill-rule="evenodd" d="${lettering}"/></svg>`);
}

// Upright Quadra Q-001 proportions matching src/assets/quadra-q001.svg (cobalt #0a3dff + warm paper #fffdf6 + cobalt halftone dots)
const views = [
  ['front', 0, 0], ['front-left', -30, 10], ['front-right', 30, 10],
  ['right-profile', 90, 0], ['high-angle', 30, 31], ['rear', 146, 10],
];
const width = 98;
const depth = 86;
const height = 128;
const front = depth / 2;
const right = width / 2;

for (const [name, degrees, tilt] of views) {
  const yaw = degrees * Math.PI / 180;
  const pitch = tilt * Math.PI / 180;
  const project = (x, y, z) => [
    150 + x * Math.cos(yaw) - z * Math.sin(yaw),
    198 - y * Math.cos(pitch) + (x * Math.sin(yaw) + z * Math.cos(yaw)) * Math.sin(pitch),
  ];
  const face = (vertices, fill) => `<polygon points="${vertices.map(p => project(...p).map(n => n.toFixed(1)).join(',')).join(' ')}" fill="${fill}"/>`;
  const group = (plane, content) => {
    const origin = project(...plane(0, 0));
    const horizontal = project(...plane(1, 0)).map((v, i) => v - origin[i]);
    const vertical = project(...plane(0, 1)).map((v, i) => v - origin[i]);
    return `<g transform="matrix(${[...horizontal, ...vertical, ...origin].map(n => n.toFixed(3)).join(' ')})">${content}</g>`;
  };
  const drawShell = (halfWidth, halfDepth, bottom, top, colors) => {
    const x = halfWidth;
    const z = halfDepth;
    const near = Math.cos(yaw) < 0 ? -z : z;
    const side = Math.sin(yaw) < 0 ? -x : x;
    return [
      Math.abs(Math.sin(yaw)) > .001 ? face([[side, bottom, -z], [side, bottom, z], [side, top, z], [side, top, -z]], colors.side) : '',
      Math.abs(Math.cos(yaw)) > .001 ? face([[-x, bottom, near], [x, bottom, near], [x, top, near], [-x, top, near]], colors.near) : '',
      tilt > 0 ? face([[-x, top, -z], [x, top, -z], [x, top, z], [-x, top, z]], colors.top) : '',
    ].join('');
  };

  const shell = drawShell(right - 5, front - 5, 0, 10, { side: '#cfc8ba', near: '#ddd7c9', top: '#e8e2d5' }) +
    drawShell(right, front, 10, height, { side: 'url(#dots)', near: Math.cos(yaw) > 0 ? '#fffdf6' : '#f4f0e6', top: '#f4f0e6' });
  const side = Math.sin(yaw) < 0 ? -right : right;
  const rear = Math.cos(yaw) < 0;
  const vents = Math.abs(Math.sin(yaw)) > .001 ? group((u, v) => [side, v, -front + u], '<path d="M12 20H44M12 25H44M12 30H44" fill="none"/>') : '';
  const panel = Math.abs(Math.cos(yaw)) < .001 ? '' : rear
    ? group((u, v) => [right - u, height - v, -front], '<path d="M0 90H98M22 100H50M22 104H50M22 108H50" fill="none"/><rect x="64" y="98" width="22" height="12" rx="2" fill="#24221e"/><path d="M70 102v4m5-4v4m5-4v4" stroke="#fffdf6"/>')
    : group((u, v) => [-right + u, height - v, front], '<rect x="10" y="10" width="78" height="68" rx="9" fill="#e6e0d2"/><rect x="16" y="16" width="66" height="56" rx="7" fill="#0a3dff"/><path d="M22 24h54M22 30h54M22 36h54M22 42h54M22 48h54M22 54h54M22 60h54" stroke="#2422cf" stroke-width="0.9" opacity=".5"/><path d="M23 28l18-7m-18 12 30-12" stroke="#fffdf6" stroke-width="1.2" opacity=".45"/><path d="M0 94H98" stroke="#aaa398"/><rect x="46" y="101" width="38" height="3.2" rx="1" fill="#24221e"/><rect x="13" y="99" width="7.5" height="7.5" rx="1" fill="#0a3dff" stroke="none"/><circle cx="16.7" cy="102.7" r="1.8" fill="none" stroke="#fffdf6" stroke-width="1"/>');

  save('q001/q001-' + name + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
<title>Q-001 · ${name.replaceAll('-', ' ')}</title>
<defs>
  <pattern id="dots" width="3.5" height="3.5" patternUnits="userSpaceOnUse"><rect width="3.5" height="3.5" fill="#f4f0e6"/><circle cx="1.75" cy="1.75" r=".95" fill="#0a3dff"/></pattern>
  <pattern id="shadow-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.05" fill="#0a3dff" opacity=".55"/></pattern>
</defs>
<ellipse cx="156" cy="201" rx="74" ry="12" fill="url(#shadow-dots)"/>
<g stroke="#24221e" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${shell}${vents}${panel}</g>
</svg>`);
}
