import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const chartsDir = new URL('assets/charts/', import.meta.url);
const socialDir = new URL('assets/social/', import.meta.url);
mkdirSync(chartsDir, { recursive: true });
mkdirSync(socialDir, { recursive: true });

for (const dir of [chartsDir, socialDir]) {
  for (const f of readdirSync(dir)) {
    if (f.endsWith('.svg')) rmSync(new URL(f, dir));
  }
}

const saveChart = (name, title, body) => writeFileSync(
  new URL(name + '.svg', chartsDir),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img">\n<title>${title}</title>\n${body}\n</svg>\n`
);
const saveSocial = (name, title, body) => writeFileSync(
  new URL(name + '.svg', socialDir),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img">\n<title>${title}</title>\n${body}\n</svg>\n`
);

const HALFTONE = `<defs><pattern id="ht" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.05" fill="#0a3dff" opacity=".7"/></pattern></defs>`;

// ---------------------------------------------------------------------------
// 08 / CHART & DATA ELEMENTS (8 modular 320x240 reusable SVG building blocks)
// ---------------------------------------------------------------------------

// 1. Horizontal Split Proportion Bar Element (cobalt vs butter-yellow)
saveChart('el-proportion-bar', 'Element · Split Proportion Bar', `
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round">
  <rect x="34" y="64" width="256" height="44" fill="#24221e"/>
  <rect x="30" y="60" width="256" height="44" fill="#fdf3c6"/>
  <rect x="30" y="60" width="188" height="44" fill="#0a3dff"/>
  <rect x="34" y="128" width="256" height="28" fill="#24221e"/>
  <rect x="30" y="124" width="256" height="28" fill="#f4f0e6"/>
  <rect x="30" y="124" width="64" height="28" fill="#0a3dff"/>
  <path d="M30 176H286M30 172v8M94 172v8M158 172v8M222 172v8M286 172v8" fill="none" stroke="#8a8377" stroke-width="1.2"/>
</g>`);

// 2. Candlestick & Trendline Element
saveChart('el-candlesticks', 'Element · Candlestick Series', `
<g stroke="#24221e" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M40 184H280M40 52V184" fill="none"/>
  <path d="M40 150H280M40 116H280M40 82H280" fill="none" stroke="#d4cfc3" stroke-width="1"/>
  <!-- Candles -->
  <path d="M74 118v50M116 96v58M158 108v46M200 72v66M242 60v56" fill="none"/>
  <rect x="65" y="130" width="18" height="26" fill="#f4f0e6"/>
  <rect x="107" y="110" width="18" height="32" fill="#0a3dff"/>
  <rect x="149" y="120" width="18" height="20" fill="#d6342b"/>
  <rect x="191" y="86" width="18" height="38" fill="#0a3dff"/>
  <rect x="233" y="72" width="18" height="30" fill="#0a3dff"/>
  <path d="M74 142 116 122 158 128 200 98 242 82" fill="none" stroke="#0a3dff" stroke-width="2" stroke-dasharray="4 4"/>
</g>`);

// 3. Orderbook Depth Ladder Element
saveChart('el-depth-ladder', 'Element · Depth Ladder', `${HALFTONE}
<g stroke="#24221e" stroke-width="1.5" stroke-linejoin="round">
  <line x1="160" y1="42" x2="160" y2="198" stroke="#24221e" stroke-width="1.5" stroke-dasharray="3 3"/>
  <!-- Left bids (cobalt) -->
  <rect x="116" y="56" width="44" height="22" fill="#0a3dff"/>
  <rect x="86" y="88" width="74" height="22" fill="#0a3dff"/>
  <rect x="58" y="120" width="102" height="22" fill="url(#ht)"/>
  <rect x="38" y="152" width="122" height="22" fill="#fdf3c6"/>
  <!-- Right asks (paper/red) -->
  <rect x="160" y="56" width="38" height="22" fill="#f4f0e6"/>
  <rect x="160" y="88" width="66" height="22" fill="#f4f0e6"/>
  <rect x="160" y="120" width="94" height="22" fill="#f4f0e6"/>
  <rect x="160" y="152" width="120" height="22" fill="#d6342b"/>
</g>`);

// 4. 80/20 Allocation Ring Element
saveChart('el-allocation-ring', 'Element · Allocation Ring', `${HALFTONE}
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round">
  <circle cx="164" cy="124" r="68" fill="#24221e" stroke="none"/>
  <circle cx="160" cy="120" r="68" fill="#fdf3c6"/>
  <path d="M160 120 L160 52 A68 68 0 1 1 95.3 141 Z" fill="#0a3dff"/>
  <circle cx="160" cy="120" r="34" fill="#fffdf6"/>
  <circle cx="160" cy="120" r="14" fill="url(#ht)" stroke="none"/>
</g>`);

// 5. Segmented Cobalt Progress / Burn Meter Element
saveChart('el-burn-meter', 'Element · Segmented Meter', `
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round">
  <rect x="34" y="84" width="256" height="76" fill="#24221e"/>
  <rect x="30" y="80" width="256" height="76" fill="#fbf9f3"/>
  <rect x="44" y="94" width="12" height="12" fill="#0a3dff"/>
  <path d="M64 100H148M226 100H272" fill="none" stroke="#24221e" stroke-width="2"/>
  <!-- 12 Segmented Blocks -->
  <rect x="44" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="63" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="82" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="101" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="120" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="139" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="158" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="177" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="196" y="120" width="14" height="22" fill="#0a3dff"/>
  <rect x="215" y="120" width="14" height="22" fill="#fdf3c6"/>
  <rect x="234" y="120" width="14" height="22" fill="#f4f0e6"/>
  <rect x="253" y="120" width="14" height="22" fill="#f4f0e6"/>
</g>`);

// 6. Positive vs Negative Delta Bars Element
saveChart('el-delta-bars', 'Element · Delta Comparison Bars', `
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round">
  <line x1="40" y1="126" x2="280" y2="126" stroke="#24221e" stroke-width="1.8"/>
  <rect x="64" y="66" width="46" height="60" fill="#0a3dff"/>
  <rect x="136" y="126" width="46" height="72" fill="#d6342b"/>
  <rect x="208" y="88" width="46" height="38" fill="#fdf3c6"/>
</g>`);

// 7. 3-Node On-Chain Routing Flow Element
saveChart('el-routing-flow', 'Element · Routing Flow Nodes', `
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
  <path d="M96 120H130M190 120H224" fill="none" stroke="#0a3dff" stroke-width="2"/>
  <path d="M124 114l6 6-6 6M218 114l6 6-6 6" fill="none" stroke="#0a3dff" stroke-width="2"/>
  <!-- Node 1 -->
  <rect x="34" y="92" width="64" height="60" fill="#24221e"/>
  <rect x="30" y="88" width="64" height="60" fill="#fffdf6"/>
  <circle cx="62" cy="118" r="12" fill="#fdf3c6"/>
  <!-- Node 2 -->
  <rect x="132" y="92" width="64" height="60" fill="#24221e"/>
  <rect x="128" y="88" width="64" height="60" fill="#0a3dff"/>
  <rect x="148" y="108" width="24" height="20" rx="2" fill="#fffdf6" stroke="none"/>
  <!-- Node 3 -->
  <rect x="230" y="92" width="64" height="60" fill="#24221e"/>
  <rect x="226" y="88" width="64" height="60" fill="#f4f0e6"/>
  <path d="M248 118l7 7 14-14" fill="none" stroke="#0a3dff" stroke-width="2.4"/>
</g>`);

// 8. 1-Bit Bayer Dot-Matrix Heatmap Grid Element
const cells = [];
for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 10; c++) {
    const x = 44 + c * 23.5;
    const y = 62 + r * 23.5;
    const v = (r * 7 + c * 3) % 11;
    const fill = v > 7 ? '#0a3dff' : v > 4 ? '#9bb2ff' : v > 2 ? '#fdf3c6' : '#f4f0e6';
    cells.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="18" height="18" fill="${fill}"/>`);
  }
}
saveChart('el-bayer-heatmap', 'Element · Dot-Matrix Heatmap', `
<g stroke="#24221e" stroke-width="1.3">${cells.join('')}</g>`);

// ---------------------------------------------------------------------------
// 09 / SOCIAL & EDITORIAL ELEMENTS (8 modular 320x240 graphic elements)
// ---------------------------------------------------------------------------

// 1. Blank Classic Mac Platinum Window Frame Element
saveSocial('el-platinum-frame', 'Element · Platinum Window Frame', `
<g stroke="#24221e" stroke-width="1.8" stroke-linejoin="round">
  <rect x="44" y="42" width="238" height="162" fill="#24221e"/>
  <rect x="38" y="36" width="238" height="162" fill="#fbf9f3"/>
  <rect x="38" y="36" width="238" height="26" fill="#e4e0d5"/>
  <rect x="48" y="44" width="10" height="10" fill="none" stroke-width="1.4"/>
  <rect x="63" y="44" width="10" height="10" fill="none" stroke-width="1.4"/>
  <path d="M84 45H210M84 49H210M84 53H210" fill="none" stroke="#9e988c" stroke-width="1.2"/>
  <rect x="220" y="42" width="48" height="14" fill="#0a3dff" stroke-width="1.2"/>
</g>`);

// 2. Editorial Crop & Registration Frame Element
saveSocial('el-crop-marks', 'Element · Editorial Crop Frame', `${HALFTONE}
<g stroke="#24221e" stroke-width="1.8" fill="none" stroke-linecap="square">
  <rect x="52" y="42" width="216" height="156" fill="#fbf9f3" stroke="#d4cfc3" stroke-width="1"/>
  <rect x="52" y="42" width="216" height="156" fill="url(#ht)" opacity=".22" stroke="none"/>
  <path d="M40 54V30H64M280 54V30H256M40 186V210H64M280 186V210H256"/>
  <path d="M154 120H166M160 114V126" stroke="#0a3dff" stroke-width="1.8"/>
</g>`);

// 3. Autonomous Agent Bus Connector Element
saveSocial('el-agent-bus', 'Element · Agent Execution Bus', `
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round">
  <rect x="50" y="38" width="220" height="58" fill="#171b29"/>
  <circle cx="66" cy="54" r="3.5" fill="#0a3dff" stroke="none"/>
  <path d="M78 54H162M66 70H234M66 82H196" fill="none" stroke="#fffdf6" stroke-width="1.6"/>
  <path d="M160 96V122M72 122H248M72 122V144M130 122V144M190 122V144M248 122V144" fill="none" stroke="#0a3dff" stroke-width="2"/>
  <rect x="48" y="144" width="48" height="50" fill="#fbf9f3"/>
  <rect x="106" y="144" width="48" height="50" fill="#fbf9f3"/>
  <rect x="166" y="144" width="48" height="50" fill="#fdf3c6"/>
  <rect x="224" y="144" width="48" height="50" fill="#fbf9f3"/>
</g>`);

// 4. On-Chain Perforated Receipt Slip Element
saveSocial('el-receipt-tape', 'Element · On-Chain Receipt Slip', `
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round">
  <path d="M98 38H228V198l-10-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-10 8Z" fill="#24221e"/>
  <path d="M94 34H224V194l-10-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-10 8Z" fill="#fffdf6"/>
  <rect x="112" y="54" width="94" height="26" fill="#0a3dff"/>
  <path d="M112 100H206M112 116H188M112 132H206M112 148H166" fill="none" stroke="#24221e" stroke-width="1.5"/>
  <circle cx="192" cy="156" r="14" fill="#fdf3c6"/>
  <path d="M186 156l4 4 8-8" fill="none" stroke="#0a3dff" stroke-width="2"/>
</g>`);

// 5. Classic 3.5" Quadra Floppy Disk Element
saveSocial('el-floppy-35', 'Element · 3.5-inch Floppy Disk', `
<g stroke="#24221e" stroke-width="1.7" stroke-linejoin="round">
  <path d="M94 42H212L232 62V198H94Z" fill="#24221e"/>
  <path d="M90 38H208L228 58V194H90Z" fill="#0a3dff"/>
  <!-- Metal shutter -->
  <rect x="118" y="38" width="76" height="52" fill="#e4e0d5"/>
  <rect x="166" y="48" width="16" height="32" fill="#24221e"/>
  <!-- Paper label -->
  <rect x="110" y="110" width="98" height="84" fill="#fffdf6"/>
  <rect x="110" y="110" width="98" height="18" fill="#fdf3c6"/>
  <path d="M122 146H196M122 162H196M122 178H172" fill="none" stroke="#24221e" stroke-width="1.4"/>
</g>`);

// 6. Zero-Custody Hardware Key & Shield Emblem Element
saveSocial('el-key-shield', 'Element · Zero-Custody Shield', `${HALFTONE}
<g stroke="#24221e" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
  <path d="M164 42 L222 64 V120 C222 158 196 184 164 200 C132 184 106 158 106 120 V64 Z" fill="#24221e"/>
  <path d="M160 38 L218 60 V116 C218 154 192 180 160 196 C128 180 102 154 102 116 V60 Z" fill="#fdf3c6"/>
  <path d="M160 54 L204 71 V114 C204 144 184 165 160 178 C136 165 116 144 116 114 V71 Z" fill="#0a3dff"/>
  <circle cx="160" cy="102" r="14" fill="#fffdf6"/>
  <circle cx="160" cy="102" r="5" fill="#0a3dff" stroke="none"/>
  <path d="M160 116V146M160 134H172M160 144H169" fill="none" stroke="#fffdf6" stroke-width="3"/>
</g>`);

// 7. Cobalt Halftone Gradient Band / Divider Element
saveSocial('el-halftone-band', 'Element · Cobalt Halftone Ribbon', `
<defs>
  <pattern id="ht1" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.1" fill="#0a3dff"/></pattern>
  <pattern id="ht2" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.45" fill="#0a3dff"/></pattern>
  <pattern id="ht3" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="0.85" fill="#0a3dff"/></pattern>
</defs>
<g stroke="#24221e" stroke-width="1.6">
  <rect x="30" y="76" width="260" height="88" fill="#fbf9f3"/>
  <rect x="30" y="76" width="88" height="88" fill="url(#ht1)" stroke="none"/>
  <rect x="118" y="76" width="88" height="88" fill="url(#ht2)" stroke="none"/>
  <rect x="206" y="76" width="84" height="88" fill="url(#ht3)" stroke="none"/>
  <rect x="30" y="76" width="260" height="88" fill="none"/>
</g>`);

// 8. Classic 1-Bit Pixel Cursor + Selection Marquee Element
saveSocial('el-pointer-marquee', 'Element · Selection Marquee & Cursor', `
<g stroke="#24221e" stroke-width="1.6" stroke-linejoin="round">
  <rect x="52" y="54" width="176" height="110" fill="#e9e6ff" stroke="#0a3dff" stroke-width="1.8" stroke-dasharray="6 4"/>
  <rect x="48" y="50" width="8" height="8" fill="#0a3dff"/>
  <rect x="224" y="50" width="8" height="8" fill="#0a3dff"/>
  <rect x="48" y="160" width="8" height="8" fill="#0a3dff"/>
  <rect x="224" y="160" width="8" height="8" fill="#0a3dff"/>
  <!-- Classic arrow cursor -->
  <path d="M196 112 L196 186 L214 169 L228 196 L242 189 L228 162 L252 162 Z" fill="#fffdf6" stroke="#24221e" stroke-width="2.2"/>
</g>`);

console.log('Generated 8 Chart Elements + 8 Social Graphic Elements');
