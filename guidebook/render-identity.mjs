import { writeFileSync } from 'node:fs';

const save = (path, svg) => writeFileSync(new URL('assets/' + path, import.meta.url), svg + '\n');

// ---------------------------------------------------------------------------
// 1. REDESIGNED QUADRA IDENTITY (Swiss / Braun lowercase geometric grotesk
//    paired with the iconic Q-001 rounded cobalt keycap 'q' mark)
// ---------------------------------------------------------------------------
// Lowercase 'quadra' constructed on a 44-unit vertical grid (baseline y=35, x-height y=11..35, stroke ~5.4)
// Letters: q (x=54..80), u (x=86..110), a (x=116..140), d (x=146..172), r (x=179..196), a (x=200..224)
const wordmarkPaths = [
  // q: circle bowl + right stem descending to y=43
  'M66.5 11C59.3 11 54 16.3 54 23.2C54 30.1 59.3 35.4 66.2 35.4C69.6 35.4 72.3 34.1 74 32V43H79.6V11.6H74V14.4C72.3 12.3 69.7 11 66.5 11ZM67 15.8C71.1 15.8 74 18.9 74 23.2C74 27.5 71.1 30.6 67 30.6C62.8 30.6 59.8 27.5 59.8 23.2C59.8 18.9 62.8 15.8 67 15.8Z',
  // u: clean U-bowl + right stem
  'M86.5 11.6V25.5C86.5 31.8 90.4 35.4 96.4 35.4C99.9 35.4 102.6 34 104.3 31.7V34.8H109.9V11.6H104.3V24.6C104.3 28.4 101.9 30.6 98.2 30.6C94.5 30.6 92.1 28.5 92.1 24.5V11.6H86.5Z',
  // a (first): geometric single-story circular 'a' matching Swiss grotesk
  'M127.5 11C120.3 11 115 16.3 115 23.2C115 30.1 120.3 35.4 127.2 35.4C130.6 35.4 133.3 34.1 135 32V34.8H140.6V11.6H135V14.4C133.3 12.3 130.7 11 127.5 11ZM128 15.8C132.1 15.8 135 18.9 135 23.2C135 27.5 132.1 30.6 128 30.6C123.8 30.6 120.8 27.5 120.8 23.2C120.8 18.9 123.8 15.8 128 15.8Z',
  // d: circular bowl + tall right ascender from y=2
  'M159.5 11C152.3 11 147 16.3 147 23.2C147 30.1 152.3 35.4 159.2 35.4C162.6 35.4 165.3 34.1 167 32V34.8H172.6V2H167V14.4C165.3 12.3 162.7 11 159.5 11ZM160 15.8C164.1 15.8 167 18.9 167 23.2C167 27.5 164.1 30.6 160 30.6C155.8 30.6 152.8 27.5 152.8 23.2C152.8 18.9 155.8 15.8 160 15.8Z',
  // r: crisp vertical stem + architectural shoulder
  'M179.6 11.6V34.8H185.2V22.4C185.2 18.3 187.7 16.1 191.6 16.1C192.6 16.1 193.5 16.2 194.2 16.4V11.1C193.4 11 192.7 11 192 11C188.6 11 186.4 12.4 185.1 15.1V11.6H179.6Z',
  // a (second)
  'M209.5 11C202.3 11 197 16.3 197 23.2C197 30.1 202.3 35.4 209.2 35.4C212.6 35.4 215.3 34.1 217 32V34.8H222.6V11.6H217V14.4C215.3 12.3 212.7 11 209.5 11ZM210 15.8C214.1 15.8 217 18.9 217 23.2C217 27.5 214.1 30.6 210 30.6C205.8 30.6 202.8 27.5 202.8 23.2C202.8 18.9 205.8 15.8 210 15.8Z',
].join(' ');

// Q-001 hardware badge (40x40 rounded square with inner CRT bezel + crisp lowercase 'q')
const badgeMark = (boxFill, glyphFill, bezelStroke) => `
  <rect x="2" y="3" width="38" height="38" rx="8" fill="${boxFill}"/>
  <rect x="6.5" y="7.5" width="29" height="29" rx="4.5" fill="none" stroke="${bezelStroke}" stroke-width="1.5" opacity=".35"/>
  <path fill="${glyphFill}" fill-rule="evenodd" d="M20.2 13.5C15.6 13.5 12.2 16.9 12.2 21.4C12.2 25.9 15.6 29.3 20.1 29.3C22.2 29.3 23.9 28.5 25 27.1V34H28.8V13.9H25V15.7C23.9 14.3 22.3 13.5 20.2 13.5ZM20.5 16.8C23.2 16.8 25 18.8 25 21.4C25 24 23.2 26 20.5 26C17.8 26 16 24 16 21.4C16 18.8 17.8 16.8 20.5 16.8Z"/>
`;

// On warm paper (#fffdf6): cobalt Q-badge + warm ink lowercase 'quadra' + cobalt square period
save('brand/wordmark.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 242 46">
<title>Quadra wordmark</title>
${badgeMark('#0a3dff', '#fffdf6', '#fffdf6')}
<path fill="#24221e" fill-rule="evenodd" d="${wordmarkPaths}"/>
<rect x="229" y="29" width="6.5" height="6.5" rx="1" fill="#0a3dff"/>
</svg>`);

// On cobalt (#0a3dff): warm-paper Q-badge + warm-paper lowercase 'quadra' + subtle warm-paper period
save('brand/logo-on-blue.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 242 46">
<title>Quadra wordmark on cobalt</title>
${badgeMark('#fffdf6', '#0a3dff', '#0a3dff')}
<path fill="#fffdf6" fill-rule="evenodd" d="${wordmarkPaths}"/>
<rect x="229" y="29" width="6.5" height="6.5" rx="1" fill="#fffdf6"/>
</svg>`);

// Standalone 64x64 brand icon
save('brand/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<title>Quadra icon</title>
<rect x="4" y="4" width="56" height="56" rx="12" fill="#0a3dff"/>
<rect x="10.5" y="10.5" width="43" height="43" rx="6.5" fill="none" stroke="#fffdf6" stroke-width="2" opacity=".35"/>
<path fill="#fffdf6" fill-rule="evenodd" d="M30.5 19.5C23.8 19.5 18.8 24.5 18.8 31.1C18.8 37.7 23.8 42.7 30.3 42.7C33.4 42.7 35.9 41.5 37.5 39.5V49.6H43.1V20.1H37.5V22.7C35.9 20.7 33.6 19.5 30.5 19.5ZM31 24.3C34.9 24.3 37.5 27.2 37.5 31.1C37.5 35 34.9 37.9 31 37.9C27.1 37.9 24.4 35 24.4 31.1C24.4 27.2 27.1 24.3 31 24.3Z"/>
</svg>`);

// ---------------------------------------------------------------------------
// 2. Q-001 ORTHOGRAPHIC VIEWS — TRUE SLOPED-ROOF & REAR-CHAMFERED CHASSIS
//    Matching src/assets/quadra-q001.svg industrial silhouette
// ---------------------------------------------------------------------------
const views = [
  ['front', 0, 0],
  ['front-left', -28, 9],
  ['front-right', 28, 9],
  ['right-profile', 90, 0],
  ['high-angle', 30, 29],
  ['rear', 148, 9],
];

const halfW = 47;          // 94 wide
const frontZ = 44;         // front bezel plane
const chamferZ = -26;      // where sloped roof meets 45-deg rear chamfer
const rearZ = -44;         // rear panel plane
const baseBottom = 0;
const bodyBottom = 13;
const frontTop = 132;      // tall Macintosh-era front crown
const rearTop = 121;       // gentle downward roof slope
const rearShoulder = 98;   // rear chamfer shoulder

for (const [name, degrees, tilt] of views) {
  const yaw = degrees * Math.PI / 180;
  const pitch = tilt * Math.PI / 180;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  const project = (x, y, z) => [
    150 + x * cosY - z * sinY,
    202 - y * cosP + (x * sinY + z * cosY) * sinP,
  ];

  // Signed screen-space normal test so we only draw visible faces cleanly
  const isFacing = (nx, ny, nz) => {
    // Camera looks from (+sinY*cosP, +sinP, +cosY*cosP) toward origin
    const vx = sinY * cosP;
    const vy = sinP;
    const vz = cosY * cosP;
    return nx * vx + ny * vy + nz * vz > 0.01;
  };

  const poly = (pts, fill, extra = '') =>
    `<polygon points="${pts.map(p => project(...p).map(n => n.toFixed(1)).join(',')).join(' ')}" fill="${fill}"${extra}/>`;

  const group = (plane, content) => {
    const o = project(...plane(0, 0));
    const u = project(...plane(1, 0)).map((v, i) => v - o[i]);
    const v = project(...plane(0, 1)).map((w, i) => w - o[i]);
    return `<g transform="matrix(${[...u, ...v, ...o].map(n => n.toFixed(3)).join(' ')})">${content}</g>`;
  };

  const faces = [];

  // A. Recessed base pedestal (inset 5px on sides & front)
  const bx = halfW - 5;
  const bfz = frontZ - 4;
  const brz = rearZ + 4;
  if (isFacing(-1, 0, 0)) faces.push(poly([[-bx, baseBottom, brz], [-bx, baseBottom, bfz], [-bx, bodyBottom, bfz], [-bx, bodyBottom, brz]], '#cbc4b6'));
  if (isFacing(1, 0, 0))  faces.push(poly([[bx, baseBottom, bfz], [bx, baseBottom, brz], [bx, bodyBottom, brz], [bx, bodyBottom, bfz]], '#cbc4b6'));
  if (isFacing(0, 0, 1))  faces.push(poly([[-bx, baseBottom, bfz], [bx, baseBottom, bfz], [bx, bodyBottom, bfz], [-bx, bodyBottom, bfz]], '#d9d2c4'));
  if (isFacing(0, 0, -1)) faces.push(poly([[bx, baseBottom, brz], [-bx, baseBottom, brz], [-bx, bodyBottom, brz], [bx, bodyBottom, brz]], '#c7c0b2'));

  // B. Main Q-001 sloped-and-chamfered chassis
  // Side faces (5-vertex iconic silhouette!)
  const sideProfile = (sx) => [
    [sx, bodyBottom, frontZ],
    [sx, bodyBottom, rearZ],
    [sx, rearShoulder, rearZ],
    [sx, rearTop, chamferZ],
    [sx, frontTop, frontZ],
  ];
  // Deeper rear halftone band on side panel (matches prod Q-001 shading)
  const rearShadeBand = (sx) => [
    [sx, bodyBottom, chamferZ + 6],
    [sx, bodyBottom, rearZ],
    [sx, rearShoulder, rearZ],
    [sx, rearTop, chamferZ],
    [sx, rearTop + 1.5, chamferZ + 6],
  ];

  if (isFacing(-1, 0, 0)) {
    faces.push(poly(sideProfile(-halfW), 'url(#dots-fine)'));
    faces.push(poly(rearShadeBand(-halfW), 'url(#dots-dense)', ' stroke="none"'));
    faces.push(poly(sideProfile(-halfW), 'none'));
  }
  if (isFacing(1, 0, 0)) {
    faces.push(poly(sideProfile(halfW), 'url(#dots-fine)'));
    faces.push(poly(rearShadeBand(halfW), 'url(#dots-dense)', ' stroke="none"'));
    faces.push(poly(sideProfile(halfW), 'none'));
  }

  // Rear face (y = bodyBottom..rearShoulder)
  if (isFacing(0, 0, -1)) {
    faces.push(poly([
      [halfW, bodyBottom, rearZ],
      [-halfW, bodyBottom, rearZ],
      [-halfW, rearShoulder, rearZ],
      [halfW, rearShoulder, rearZ],
    ], '#f1ece1'));
  }

  // Rear-top 45-deg chamfer face (normal points up & back)
  if (isFacing(0, 0.62, -0.78)) {
    faces.push(poly([
      [halfW, rearShoulder, rearZ],
      [-halfW, rearShoulder, rearZ],
      [-halfW, rearTop, chamferZ],
      [halfW, rearTop, chamferZ],
    ], '#e9e3d6'));
  }

  // Sloped top roof face (normal points up & slightly back)
  if (isFacing(0, 0.988, -0.155)) {
    faces.push(poly([
      [-halfW, rearTop, chamferZ],
      [halfW, rearTop, chamferZ],
      [halfW, frontTop, frontZ],
      [-halfW, frontTop, frontZ],
    ], '#f5f1e7'));
  }

  // Front face (y = bodyBottom..frontTop)
  if (isFacing(0, 0, 1)) {
    faces.push(poly([
      [-halfW, bodyBottom, frontZ],
      [halfW, bodyBottom, frontZ],
      [halfW, frontTop, frontZ],
      [-halfW, frontTop, frontZ],
    ], '#faf7ef'));
  }

  // C. Surface details (side vents, front CRT bezel + floppy + q badge, rear ports)
  const details = [];

  if (isFacing(-1, 0, 0)) {
    details.push(group((u, v) => [-halfW, v, rearZ + u], '<path d="M10 22H44M10 27H44M10 32H44" fill="none" stroke-width="1.6"/>'));
  }
  if (isFacing(1, 0, 0)) {
    details.push(group((u, v) => [halfW, v, rearZ + u], '<path d="M10 22H44M10 27H44M10 32H44" fill="none" stroke-width="1.6"/>'));
  }

  if (isFacing(0, 0, 1)) {
    // Front face coordinates: u in [0..94] left-to-right, v in [0..119] top-to-bottom
    details.push(group((u, v) => [-halfW + u, frontTop - v, frontZ], `
      <rect x="9" y="10" width="76" height="67" rx="8" fill="#e5dfd2" stroke="none"/>
      <path d="M10 17C10 12.5 13 10 17 10H77C81 10 84 12.5 84 17V21H10Z" fill="#cfc8ba" stroke="none"/>
      <rect x="14" y="15" width="66" height="56" rx="6.5" fill="url(#crt-blue)" stroke="#24221e" stroke-width="1.5"/>
      <path d="M18 22h58M18 27h58M18 32h58M18 37h58M18 42h58M18 47h58M18 52h58M18 57h58M18 62h58" stroke="#1824b5" stroke-width="0.7" opacity=".42"/>
      <path d="M20 26l19-7m-19 12 31-12" stroke="#fffdf6" stroke-width="1.15" opacity=".42"/>
      <path d="M0 91H94" stroke="#565049" stroke-width="1.05"/>
      <rect x="46" y="89.5" width="36" height="3.2" rx="1" fill="#24221e" stroke="none"/>
      <circle cx="85.5" cy="91.1" r="0.9" fill="#24221e" stroke="none"/>
      <rect x="11" y="81.5" width="7.5" height="7.5" rx="1.2" fill="#0a3dff" stroke="none"/>
      <circle cx="14.7" cy="84.9" r="1.65" fill="none" stroke="#fffdf6" stroke-width="1"/>
      <path d="M16.35 84.9v2.7" stroke="#fffdf6" stroke-width="1"/>
    `));
  }

  if (isFacing(0, 0, -1)) {
    details.push(group((u, v) => [halfW - u, rearShoulder - v, rearZ], `
      <path d="M0 57H94" stroke="#8a8377" stroke-width="1"/>
      <path d="M18 66H48M18 70.5H48M18 75H48" fill="none" stroke-width="1.35"/>
      <rect x="60" y="64" width="22" height="12" rx="2" fill="#24221e" stroke="none"/>
      <path d="M66 68v4m5-4v4m5-4v4" stroke="#fffdf6" stroke-width="1.3"/>
    `));
  }

  save('q001/q001-' + name + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 240">
<title>Q-001 · ${name.replaceAll('-', ' ')}</title>
<defs>
  <pattern id="dots-fine" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
    <rect width="3.2" height="3.2" fill="#ede8dd"/>
    <circle cx="1.6" cy="1.6" r=".72" fill="#0a3dff" opacity=".82"/>
  </pattern>
  <pattern id="dots-dense" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
    <circle cx="1.6" cy="1.6" r="1.05" fill="#0a3dff" opacity=".55"/>
  </pattern>
  <pattern id="shadow-dots" width="3.6" height="3.6" patternUnits="userSpaceOnUse">
    <circle cx="1.8" cy="1.8" r=".88" fill="#0a3dff" opacity=".52"/>
  </pattern>
  <radialGradient id="crt-blue" cx="46%" cy="48%" r="62%">
    <stop offset="0%" stop-color="#194bff"/>
    <stop offset="68%" stop-color="#0a3dff"/>
    <stop offset="100%" stop-color="#1621a8"/>
  </radialGradient>
</defs>
<ellipse cx="158" cy="204" rx="74" ry="11" fill="url(#shadow-dots)"/>
<g stroke="#24221e" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${faces.join('')}${details.join('')}</g>
</svg>`);
}
