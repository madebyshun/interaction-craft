import { writeFileSync } from 'node:fs';

const save = (path, svg) => writeFileSync(new URL('assets/' + path, import.meta.url), svg + '\n');
const palette = { ink: '#292621', cobalt: '#2422cf', paper: '#fffdf6' };

// Custom lettering derived from the rectangular CRT silhouette and its clipped corners.
const lettering = 'M10 4H37L43 10V32L39 36L44 41H34L30 37H10L4 31V10Z M14 12L12 14V28L14 30H25L22 26H31L34 29L35 28V14L33 12Z M50 4H58V27L61 30H75L78 27V4H86V31L80 37H56L50 31Z M107 4H118L136 37H126L122 29H103L99 37H89Z M112.5 11L107 22H118Z M141 4H171L179 12V29L171 37H141Z M149 12V29H167L171 25V16L167 12Z M187 4H218L225 11V20L219 26L226 37H216L209 27H195V37H187Z M195 12V20H214L217 17V15L214 12Z M246 4H257L275 37H265L261 29H242L238 37H228Z M251.5 11L246 22H257Z';
for (const [file, color] of [['wordmark.svg', palette.cobalt], ['logo-on-blue.svg', palette.paper]]) {
  save('brand/' + file, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 279 45"><title>Quadra logotype</title><path fill="${color}" fill-rule="evenodd" d="${lettering}"/></svg>`);
}

const views = [
  ['front', 0, 0], ['front-left', -30, 10], ['front-right', 30, 10],
  ['right-profile', 90, 0], ['high-angle', 30, 31], ['rear', 146, 10],
];
const width = 110;
const depth = 92;
const height = 116;
const front = depth / 2;
const right = width / 2;

for (const [name, degrees, tilt] of views) {
  const yaw = degrees * Math.PI / 180;
  const pitch = tilt * Math.PI / 180;
  const project = (x, y, z) => [
    150 + x * Math.cos(yaw) - z * Math.sin(yaw),
    191 - y * Math.cos(pitch) + (x * Math.sin(yaw) + z * Math.cos(yaw)) * Math.sin(pitch),
  ];
  const face = (vertices, fill) => `<polygon points="${vertices.map(p => project(...p).join(',')).join(' ')}" fill="${fill}"/>`;
  const group = (plane, content) => {
    const origin = project(...plane(0, 0));
    const horizontal = project(...plane(1, 0)).map((v, i) => v - origin[i]);
    const vertical = project(...plane(0, 1)).map((v, i) => v - origin[i]);
    return `<g transform="matrix(${[...horizontal, ...vertical, ...origin].join(' ')})">${content}</g>`;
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

  const shell = drawShell(right - 5, front - 5, 0, 9, { side: '#a7a094', near: '#c8c0ae', top: '#ded6c6' }) +
    drawShell(right, front, 9, height, { side: 'url(#dots)', near: Math.cos(yaw) > 0 ? '#f0ebdf' : '#ded6c6', top: '#e9e1d0' });
  const side = Math.sin(yaw) < 0 ? -right : right;
  const rear = Math.cos(yaw) < 0;
  const vents = Math.abs(Math.sin(yaw)) > .001 ? group((u, v) => [side, v, -front + u], '<path d="M12 19H42M12 23H42M12 27H42" fill="none"/>') : '';
  const panel = Math.abs(Math.cos(yaw)) < .001 ? '' : rear
    ? group((u, v) => [right - u, height - v, -front], '<path d="M0 82H110M27 91H58M27 95H58M27 99H58" fill="none"/><rect x="73" y="89" width="22" height="12" rx="2" fill="#292621"/><path d="M79 93v4m5-4v4m5-4v4" stroke="#e9e1d0"/>')
    : group((u, v) => [-right + u, height - v, front], '<rect x="10" y="10" width="90" height="67" rx="10" fill="#d5cbb8"/><rect x="17" y="16" width="76" height="54" rx="8" fill="#2422cf"/><path d="M25 30l18-7m-18 13 32-13" stroke="#807bff" opacity=".65"/><path d="M0 88H110" stroke="#968e81"/><rect x="54" y="95" width="36" height="3" rx="1" fill="#292621"/><rect x="15" y="94" width="5" height="5" rx="1" fill="#2422cf" stroke="none"/>');
  save('q001/q001-' + name + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
<title>Q-001 · ${name.replaceAll('-', ' ')}</title>
<defs><pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#d2c9ba"/><circle cx="1" cy="1" r=".58" fill="#2422cf"/></pattern></defs>
<ellipse cx="150" cy="193" rx="82" ry="10" fill="#2422cf" opacity=".13"/>
<g stroke="#292621" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${shell}${vents}${panel}</g>
</svg>`);
}
