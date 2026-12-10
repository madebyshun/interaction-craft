import { mkdirSync, writeFileSync } from 'node:fs';

const chartsDir = new URL('assets/charts/', import.meta.url);
const socialDir = new URL('assets/social/', import.meta.url);
mkdirSync(chartsDir, { recursive: true });
mkdirSync(socialDir, { recursive: true });

const saveChart = (name, svg) => writeFileSync(new URL(name, chartsDir), svg + '\n');
const saveSocial = (name, svg) => writeFileSync(new URL(name, socialDir), svg + '\n');

// ---------------------------------------------------------------------------
// 1. FOUR ONE-INK CHARTS & DATA DIAGRAMS (Base 8453 Tokenized Stocks & Quadra)
// ---------------------------------------------------------------------------

// Chart 1: Aerodrome 24h Tokenized Stock Flow (8-17% Human vs 83-92% Arb Loops)
saveChart('chart-human-vs-bot-flow.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 320">
<title>Aerodrome 24h Tokenized Stock Flow · Base 8453</title>
<rect width="560" height="320" fill="#fffdf6"/>
<path d="M0 40H560M0 80H560M0 120H560M0 160H560M0 200H560M0 240H560M0 280H560" stroke="#e9e4d9" stroke-width="1"/>
<text x="24" y="34" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#0a3dff">CHART 01 / AERODROME SLIPSTREAM · BASE 8453</text>
<text x="24" y="56" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="700" font-size="20" letter-spacing="-0.6" fill="#24221e">human order flow vs arb/mm loops</text>

<!-- NVDAc -->
<text x="24" y="106" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="12" fill="#24221e">NVDAc</text>
<rect x="96" y="90" width="400" height="24" fill="#f4f0e6" stroke="#24221e" stroke-width="1.2"/>
<rect x="96" y="90" width="68" height="24" fill="#0a3dff"/>
<text x="172" y="106" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">17% human · 83% arb loops</text>

<!-- GOOGLc -->
<text x="24" y="152" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="12" fill="#24221e">GOOGLc</text>
<rect x="96" y="136" width="400" height="24" fill="#f4f0e6" stroke="#24221e" stroke-width="1.2"/>
<rect x="96" y="136" width="48" height="24" fill="#0a3dff"/>
<text x="152" y="152" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">12% human · 88% arb loops</text>

<!-- METAc -->
<text x="24" y="198" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="12" fill="#24221e">METAc</text>
<rect x="96" y="182" width="400" height="24" fill="#f4f0e6" stroke="#24221e" stroke-width="1.2"/>
<rect x="96" y="182" width="32" height="24" fill="#0a3dff"/>
<text x="136" y="198" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">8% human · 92% arb loops</text>

<!-- Legend & Footer -->
<rect x="24" y="246" width="12" height="12" fill="#0a3dff"/>
<text x="42" y="256" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">verified non-bot human flow (8%-17%)</text>
<rect x="300" y="246" width="12" height="12" fill="#f4f0e6" stroke="#24221e" stroke-width="1.2"/>
<text x="318" y="256" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">arbitrage &amp; mm loops</text>
<text x="24" y="294" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="10.5" fill="#565049">source: quadra on-chain audit · zero inflated headline volume</text>
</svg>`);

// Chart 2: LP Returns across 656 Tokenized Stock Pools ($7.3M Fees vs $9.7M IL)
saveChart('chart-lp-fees-vs-il.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 320">
<title>656 Tokenized Stock LPs · Fees vs Impermanent Loss</title>
<rect width="560" height="320" fill="#fffdf6"/>
<path d="M0 40H560M0 80H560M0 120H560M0 160H560M0 200H560M0 240H560M0 280H560" stroke="#e9e4d9" stroke-width="1"/>
<text x="24" y="34" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#0a3dff">CHART 02 / 656 POOLS · BITQUERY AUDIT</text>
<text x="24" y="56" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="700" font-size="20" letter-spacing="-0.6" fill="#24221e">lp fees earned vs impermanent loss</text>

<!-- Axis -->
<path d="M72 232H512M72 90V232" stroke="#24221e" stroke-width="1.5"/>
<!-- Fees bar ($7.3M -> height 95) -->
<rect x="132" y="137" width="96" height="95" fill="#0a3dff" stroke="#24221e" stroke-width="1.5"/>
<text x="180" y="126" text-anchor="middle" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="22" fill="#0a3dff">$7.3M</text>
<text x="180" y="252" text-anchor="middle" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11.5" fill="#24221e">lp fees earned</text>

<!-- IL bar ($9.7M -> height 126) -->
<rect x="316" y="106" width="96" height="126" fill="#d6342b" stroke="#24221e" stroke-width="1.5"/>
<text x="364" y="95" text-anchor="middle" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="22" fill="#d6342b">-$9.7M</text>
<text x="364" y="252" text-anchor="middle" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11.5" fill="#24221e">impermanent loss</text>

<text x="24" y="294" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="10.5" fill="#565049">net lp deficit: -$2.4M across 656 tokenized stock pools</text>
</svg>`);

// Chart 3: Base Tokenized Stock Venue Share (97.5% Aerodrome Slipstream)
saveChart('chart-volume-share.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 320">
<title>Base Tokenized Stock Volume Share · $5.1B 30d</title>
<rect width="560" height="320" fill="#fffdf6"/>
<path d="M0 40H560M0 80H560M0 120H560M0 160H560M0 200H560M0 240H560M0 280H560" stroke="#e9e4d9" stroke-width="1"/>
<text x="24" y="34" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#0a3dff">CHART 03 / BASE VENUE SHARE · $5.1B 30D</text>
<text x="24" y="56" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="700" font-size="20" letter-spacing="-0.6" fill="#24221e">97.5% settles on aerodrome slipstream</text>

<!-- Single dominant stacked bar -->
<rect x="24" y="108" width="512" height="54" fill="#f4f0e6" stroke="#24221e" stroke-width="1.5"/>
<rect x="24" y="108" width="499" height="54" fill="#0a3dff"/>
<text x="42" y="141" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-weight="500" font-size="14" fill="#fffdf6">aerodrome slipstream · 97.5% ($10B+ cumulative)</text>

<!-- Key stats cards -->
<rect x="24" y="188" width="160" height="72" fill="#f4f0e6" stroke="#24221e" stroke-width="1.2"/>
<text x="38" y="218" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="24" fill="#0a3dff">~43k</text>
<text x="38" y="242" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">active wallets</text>

<rect x="200" y="188" width="160" height="72" fill="#f4f0e6" stroke="#24221e" stroke-width="1.2"/>
<text x="214" y="218" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="24" fill="#0a3dff">$99k</text>
<text x="214" y="242" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">avg vol / wallet</text>

<rect x="376" y="188" width="160" height="72" fill="#f4f0e6" stroke="#24221e" stroke-width="1.2"/>
<text x="390" y="218" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="24" fill="#0a3dff">20%</text>
<text x="390" y="242" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#24221e">weekend trading</text>

<text x="24" y="294" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="10.5" fill="#565049">direct aero pool routing · zero wrapped middleman</text>
</svg>`);

// Chart 4: Quadra Fee & Zero-Custody Architecture Diagram
saveChart('chart-fee-split.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 320">
<title>Quadra Zero-Custody Execution &amp; Fee Routing</title>
<rect width="560" height="320" fill="#fffdf6"/>
<path d="M0 40H560M0 80H560M0 120H560M0 160H560M0 200H560M0 240H560M0 280H560" stroke="#e9e4d9" stroke-width="1"/>
<text x="24" y="34" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#0a3dff">CHART 04 / QUADRA ARCHITECTURE · BASE 8453</text>
<text x="24" y="56" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="700" font-size="20" letter-spacing="-0.6" fill="#24221e">pre-sign scan -&gt; local wallet -&gt; aero pool</text>

<!-- Step 1 -->
<rect x="24" y="106" width="144" height="92" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
<text x="38" y="132" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#0a3dff">01 / SCAN</text>
<text x="38" y="154" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="700" font-size="14" fill="#24221e">trap verdict</text>
<text x="38" y="176" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="10.5" fill="#565049">tax, lock, lp check</text>

<path d="M168 152H204" stroke="#0a3dff" stroke-width="2" marker-end="url(#arrow)"/>

<!-- Step 2 -->
<rect x="208" y="106" width="144" height="92" fill="#0a3dff" stroke="#24221e" stroke-width="1.5"/>
<text x="222" y="132" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#fffdf6">02 / SIGN</text>
<text x="222" y="154" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="700" font-size="14" fill="#fffdf6">your wallet</text>
<text x="222" y="176" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="10.5" fill="#e9e6ff">never holds your key</text>

<path d="M352 152H388" stroke="#0a3dff" stroke-width="2"/>

<!-- Step 3 -->
<rect x="392" y="106" width="144" height="92" fill="#f4f0e6" stroke="#24221e" stroke-width="1.5"/>
<text x="406" y="132" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="11" fill="#0a3dff">03 / SETTLE</text>
<text x="406" y="154" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="700" font-size="14" fill="#24221e">base 8453</text>
<text x="406" y="176" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="10.5" fill="#565049">1% or 3% fee split</text>

<text x="24" y="294" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="10.5" fill="#565049">every action checked before it reaches your wallet</text>
</svg>`);

// ---------------------------------------------------------------------------
// 2. FOUR SOCIAL-READY VISUAL TEMPLATES (16:9 & 1:1 SVG cards for X / Farcaster)
// ---------------------------------------------------------------------------

// Social 1 (16:9): Q-001 Industrial Specimen Poster
saveSocial('social-q001-specimen.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
<title>Quadra Social · Q-001 Specimen (16:9)</title>
<defs>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
    <path d="M32 0H0V32" fill="none" stroke="#e4dfd4" stroke-width="1"/>
  </pattern>
  <pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse">
    <circle cx="4" cy="4" r="1.7" fill="#0a3dff" opacity=".32"/>
  </pattern>
</defs>
<rect width="1200" height="675" fill="#fffdf6"/>
<rect width="1200" height="675" fill="url(#grid)"/>
<rect x="44" y="44" width="1112" height="587" fill="none" stroke="#24221e" stroke-width="2"/>
<text x="84" y="112" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="18" fill="#0a3dff">QUADRA / SPECIMEN Q-001 · BASE 8453</text>
<text x="84" y="210" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="72" letter-spacing="-3" fill="#24221e">a personal</text>
<text x="84" y="286" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="72" letter-spacing="-3" fill="#24221e">computer</text>
<text x="84" y="362" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="72" letter-spacing="-3" fill="#0a3dff">for base.</text>
<text x="84" y="438" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="18" fill="#565049">research · trap scans · swap · launch</text>
<text x="84" y="468" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="18" fill="#24221e">it never holds your key.</text>
<rect x="84" y="534" width="248" height="46" fill="#0a3dff"/>
<text x="208" y="563" text-anchor="middle" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="17" fill="#fffdf6">quadracomputer.xyz</text>

<!-- Stylized Q-001 silhouette on right -->
<g transform="translate(690 128)">
  <ellipse cx="205" cy="410" rx="175" ry="26" fill="url(#halftone)"/>
  <polygon points="310,20 400,52 400,375 310,398" fill="url(#halftone)" stroke="#24221e" stroke-width="3"/>
  <rect x="30" y="20" width="280" height="378" rx="12" fill="#faf7ef" stroke="#24221e" stroke-width="3"/>
  <rect x="58" y="54" width="224" height="194" rx="16" fill="#e5dfd2" stroke="#24221e" stroke-width="2"/>
  <rect x="74" y="70" width="192" height="162" rx="12" fill="#0a3dff" stroke="#24221e" stroke-width="2.5"/>
  <path d="M90 105l48-20m-48 34 78-32" stroke="#fffdf6" stroke-width="3" opacity=".45"/>
  <rect x="58" y="294" width="24" height="24" rx="4" fill="#0a3dff"/>
  <rect x="166" y="308" width="114" height="9" rx="3" fill="#24221e"/>
  <rect x="52" y="398" width="236" height="28" fill="#cfc8ba" stroke="#24221e" stroke-width="2.5"/>
</g>
</svg>`);

// Social 2 (16:9): Base 24/7 Stocks Data Card
saveSocial('social-human-flow-report.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
<title>Quadra Social · Base 24/7 Stocks Flow Audit (16:9)</title>
<rect width="1200" height="675" fill="#171b29"/>
<rect x="44" y="44" width="1112" height="587" fill="none" stroke="#0a3dff" stroke-width="2"/>
<text x="88" y="108" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="18" fill="#0a3dff">QUADRA ON-CHAIN AUDIT · AERODROME SLIPSTREAM</text>
<text x="88" y="186" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="58" letter-spacing="-2.5" fill="#fffdf6">24/7 stocks on base:</text>
<text x="88" y="252" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="58" letter-spacing="-2.5" fill="#0a3dff">8%-17% human flow.</text>

<!-- Big Bar -->
<rect x="88" y="316" width="1024" height="92" fill="#22283d" stroke="#fffdf6" stroke-width="2"/>
<rect x="88" y="316" width="174" height="92" fill="#0a3dff"/>
<text x="175" y="371" text-anchor="middle" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-weight="500" font-size="24" fill="#fffdf6">17%</text>
<text x="640" y="371" text-anchor="middle" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="22" fill="#d4cfc3">83%-92% automated arbitrage &amp; mm loops</text>

<!-- 3 Bottom KPIs -->
<text x="88" y="492" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="48" fill="#fffdf6">$5.1B</text>
<text x="88" y="526" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="16" fill="#0a3dff">30d slipstream volume</text>

<text x="440" y="492" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="48" fill="#fffdf6">~43k</text>
<text x="440" y="526" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="16" fill="#0a3dff">active stock wallets</text>

<text x="790" y="492" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="48" fill="#d6342b">-$2.4M</text>
<text x="790" y="526" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="16" fill="#fffdf6">net lp return (fees vs il)</text>

<text x="88" y="592" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="16" fill="#d4cfc3">@quadracomputer · @madebyshun · base 8453</text>
</svg>`);

// Social 3 (1:1): Never Holds Your Key
saveSocial('social-zero-custody.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
<title>Quadra Social · Never Holds Your Key (1:1)</title>
<rect width="800" height="800" fill="#0a3dff"/>
<rect x="44" y="44" width="712" height="712" fill="#fffdf6" stroke="#24221e" stroke-width="4"/>
<text x="88" y="114" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="16" fill="#0a3dff">SECURITY INVARIANT / 001</text>
<text x="88" y="216" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="68" letter-spacing="-3" fill="#24221e">quadra</text>
<text x="88" y="286" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="68" letter-spacing="-3" fill="#0a3dff">never holds</text>
<text x="88" y="356" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="68" letter-spacing="-3" fill="#24221e">your key.</text>

<rect x="88" y="424" width="624" height="176" fill="#f4f0e6" stroke="#24221e" stroke-width="2.5"/>
<text x="122" y="476" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="20" fill="#0a3dff">01 / local pre-sign trap scan</text>
<text x="122" y="518" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="20" fill="#24221e">02 / zero server-side private keys</text>
<text x="122" y="560" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="20" fill="#24221e">03 / every tx signed in your wallet</text>

<text x="88" y="704" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="18" fill="#565049">quadracomputer.xyz · base 8453</text>
</svg>`);

// Social 4 (16:9): 1-Bit Bayer ASCII <-> Printed Ink Split Poster
saveSocial('social-split-wipe-poster.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
<title>Quadra Social · Dual Mode Identity (16:9)</title>
<rect width="600" height="675" fill="#171b29"/>
<rect x="600" width="600" height="675" fill="#fffdf6"/>
<line x1="600" y1="0" x2="600" y2="675" stroke="#24221e" stroke-width="4"/>
<rect x="576" y="313" width="48" height="48" fill="#171b29" stroke="#fffdf6" stroke-width="3"/>
<text x="600" y="344" text-anchor="middle" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-weight="600" font-size="18" fill="#fffdf6">&lt;&gt;</text>

<text x="64" y="106" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="18" fill="#0a3dff">MODE A / 1-BIT BAYER ASCII</text>
<text x="64" y="210" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="60" letter-spacing="-2.5" fill="#fffdf6">machine</text>
<text x="64" y="274" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="60" letter-spacing="-2.5" fill="#0a3dff">vision.</text>
<text x="64" y="592" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="16" fill="#d4cfc3">#171b29 · #0a3dff · #fffdf6</text>

<text x="664" y="106" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="18" fill="#0a3dff">MODE B / PRINTED INK PAPER</text>
<text x="664" y="210" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="60" letter-spacing="-2.5" fill="#24221e">human</text>
<text x="664" y="274" font-family="Inter,system-ui,Helvetica,Arial,sans-serif" font-weight="800" font-size="60" letter-spacing="-2.5" fill="#0a3dff">craft.</text>
<text x="664" y="592" font-family="JetBrains Mono,ui-monospace,Menlo,monospace" font-size="16" fill="#565049">one ink · zero cyan · zero neon</text>
</svg>`);

console.log('Generated 4 charts + 4 social visual SVGs');
