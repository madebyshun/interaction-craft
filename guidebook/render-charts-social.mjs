import { mkdirSync, writeFileSync } from 'node:fs';

const chartsDir = new URL('assets/charts/', import.meta.url);
const socialDir = new URL('assets/social/', import.meta.url);
mkdirSync(chartsDir, { recursive: true });
mkdirSync(socialDir, { recursive: true });

const saveChart = (name, svg) => writeFileSync(new URL(name, chartsDir), svg + '\n');
const saveSocial = (name, svg) => writeFileSync(new URL(name, socialDir), svg + '\n');

const SERIF = "Newsreader, Georgia, 'Times New Roman', serif";
const MONO = "'JetBrains Mono', ui-monospace, Menlo, monospace";

const dotGridDefs = `
  <pattern id="lk-dots" width="18" height="18" patternUnits="userSpaceOnUse">
    <circle cx="9" cy="9" r="0.85" fill="#d4cfc3"/>
  </pattern>`;

const windowFrame = (w, h, title, badgeText, footerLeft, footerRight, inner) => {
  const x = 40, y = 32, ww = w - 80, wh = h - 64;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
<defs>${dotGridDefs}</defs>
<rect width="${w}" height="${h}" fill="#f7f4ec"/>
<rect width="${w}" height="${h}" fill="url(#lk-dots)"/>
<!-- Hard drop shadow -->
<rect x="${x + 10}" y="${y + 10}" width="${ww}" height="${wh}" fill="#141412"/>
<!-- Main Platinum Window -->
<rect x="${x}" y="${y}" width="${ww}" height="${wh}" fill="#fbf9f3" stroke="#141412" stroke-width="2"/>
<!-- Titlebar -->
<rect x="${x}" y="${y}" width="${ww}" height="40" fill="#e4e0d5" stroke="#141412" stroke-width="2"/>
<rect x="${x + 16}" y="${y + 13}" width="12" height="12" fill="none" stroke="#141412" stroke-width="1.5"/>
<rect x="${x + 34}" y="${y + 13}" width="12" height="12" fill="none" stroke="#141412" stroke-width="1.5"/>
<text x="${x + 58}" y="${y + 25}" font-family="${MONO}" font-weight="600" font-size="14" fill="#141412">${title}</text>
<rect x="${x + ww - 206}" y="${y + 8}" width="190" height="24" fill="#1b26d9" stroke="#141412" stroke-width="1.5"/>
<text x="${x + ww - 111}" y="${y + 24}" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="11.5" fill="#fffdf6">${badgeText}</text>
${inner}
<!-- Bottom Terminal Footer -->
<rect x="${x + 24}" y="${y + wh - 46}" width="${ww - 48}" height="30" fill="#141412"/>
<text x="${x + 38}" y="${y + wh - 27}" font-family="${MONO}" font-size="11.5" fill="#fffdf6">${footerLeft}</text>
<text x="${x + ww - 38}" y="${y + wh - 27}" text-anchor="end" font-family="${MONO}" font-size="11.5" fill="#8fa8ff">${footerRight}</text>
</svg>`;
};

// ---------------------------------------------------------------------------
// 1. FOUR LAUNCH-KIT CHARTS & DATA VIZ (1120x640 Platinum Windows)
// ---------------------------------------------------------------------------

// Chart 1: 01 / TRADE — Pre-Trade Depth & 1-tx Stock Baskets (mirrors article-fig1-trade.png)
saveChart('chart-trade-depth.svg', windowFrame(
  1120, 640,
  'quadra / trade — 435 Coinbase Stocks &amp; Base Tokens',
  'BASE MAINNET · 8453',
  'QUADRACOMPUTER.XYZ/?DO=TRADE · BASKETROUTER 0x6986...5430',
  'NO WRAPPER TOKEN · STOCKS LAND IN YOUR WALLET',
  `
  <text x="64" y="106" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">01 / TRADE</text>
  <text x="64" y="142" font-family="${SERIF}" font-size="36" fill="#141412">Single swaps &amp; 1-tx baskets, <tspan font-style="italic" fill="#1b26d9">with real depth.</tspan></text>
  <text x="1056" y="114" text-anchor="end" font-family="${MONO}" font-size="12" fill="#4f4a43">435 Coinbase B20 stocks + ETH / USDC / Base</text>
  <text x="1056" y="132" text-anchor="end" font-family="${MONO}" font-size="12" fill="#4f4a43">tokens. Live DEX price never blended with NAV.</text>

  <!-- Left Panel: Depth Simulation Table -->
  <rect x="68" y="168" width="568" height="366" fill="#141412"/>
  <rect x="64" y="164" width="568" height="366" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="82" y="192" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">DIRECT SINGLE-TOKEN SWAPS &amp; PRE-TRADE DEPTH</text>
  <rect x="500" y="176" width="114" height="22" fill="#e9e6ff" stroke="#1b26d9" stroke-width="1.2"/>
  <text x="557" y="191" text-anchor="middle" font-family="${MONO}" font-size="10.5" fill="#1b26d9">EXACT APPROVALS</text>
  <text x="82" y="212" font-family="${MONO}" font-size="11.5" fill="#565049">Every ticker simulates live Base pool depth at $1k, $10k, and $100k before you sign.</text>

  <!-- Table Header -->
  <text x="88" y="254" font-family="${MONO}" font-size="11" fill="#565049">ASSET</text>
  <text x="206" y="254" font-family="${MONO}" font-size="11" fill="#565049">PRICING SOURCE</text>
  <text x="348" y="254" font-family="${MONO}" font-size="11" fill="#565049">$1K</text>
  <text x="424" y="254" font-family="${MONO}" font-size="11" fill="#565049">$10K</text>
  <text x="506" y="254" font-family="${MONO}" font-size="11" fill="#565049">$100K CHECK</text>
  <line x1="82" y1="264" x2="614" y2="264" stroke="#141412" stroke-width="1.5"/>

  <!-- Row 1 -->
  <rect x="82" y="274" width="532" height="40" fill="#fffdf6" stroke="#141412" stroke-width="1.2"/>
  <text x="94" y="299" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">NVDAc</text>
  <text x="206" y="299" font-family="${MONO}" font-size="12" fill="#24221e">DEX + Chainlink</text>
  <text x="348" y="299" font-family="${MONO}" font-size="12" fill="#0d6e41">sim $1k</text>
  <text x="424" y="299" font-family="${MONO}" font-size="12" fill="#141412">sim $10k</text>
  <rect x="506" y="284" width="84" height="20" fill="#e2f3ea"/>
  <text x="548" y="298" text-anchor="middle" font-family="${MONO}" font-size="11" fill="#0d6e41">PASS &lt;= 2%</text>

  <!-- Row 2 -->
  <rect x="82" y="322" width="532" height="40" fill="#fffdf6" stroke="#141412" stroke-width="1.2"/>
  <text x="94" y="347" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">AAPLc</text>
  <text x="206" y="347" font-family="${MONO}" font-size="12" fill="#24221e">DEX + Chainlink</text>
  <text x="348" y="347" font-family="${MONO}" font-size="12" fill="#0d6e41">sim $1k</text>
  <text x="424" y="347" font-family="${MONO}" font-size="12" fill="#141412">sim $10k</text>
  <rect x="506" y="332" width="84" height="20" fill="#e2f3ea"/>
  <text x="548" y="346" text-anchor="middle" font-family="${MONO}" font-size="11" fill="#0d6e41">PASS &lt;= 2%</text>

  <!-- Row 3 -->
  <rect x="82" y="370" width="532" height="40" fill="#fffdf6" stroke="#141412" stroke-width="1.2"/>
  <text x="94" y="395" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">TSLAc</text>
  <text x="206" y="395" font-family="${MONO}" font-size="12" fill="#24221e">DEX + Chainlink</text>
  <text x="348" y="395" font-family="${MONO}" font-size="12" fill="#0d6e41">sim $1k</text>
  <text x="424" y="395" font-family="${MONO}" font-size="12" fill="#141412">sim $10k</text>
  <rect x="506" y="380" width="84" height="20" fill="#fde8e8"/>
  <text x="548" y="394" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="11" fill="#d6342b">FLAG &gt; 2% !</text>

  <!-- Row 4 -->
  <rect x="82" y="418" width="532" height="40" fill="#fffdf6" stroke="#141412" stroke-width="1.2"/>
  <text x="94" y="443" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">COINc</text>
  <text x="206" y="443" font-family="${MONO}" font-size="12" fill="#24221e">DEX + Chainlink</text>
  <text x="348" y="443" font-family="${MONO}" font-size="12" fill="#0d6e41">sim $1k</text>
  <text x="424" y="443" font-family="${MONO}" font-size="12" fill="#141412">sim $10k</text>
  <rect x="506" y="428" width="84" height="20" fill="#e2f3ea"/>
  <text x="548" y="442" text-anchor="middle" font-family="${MONO}" font-size="11" fill="#0d6e41">PASS &lt;= 2%</text>

  <text x="82" y="512" font-family="${MONO}" font-size="11" fill="#24221e">TRADE BY TICKER OR ANY BASE 0x ADDRESS</text>
  <text x="614" y="512" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="11" fill="#d6342b">RED FLAG &gt; 2.0% IMPACT</text>

  <!-- Right Panel: Butter-Yellow 1-TX Baskets -->
  <rect x="656" y="168" width="404" height="284" fill="#141412"/>
  <rect x="652" y="164" width="404" height="284" fill="#fdf3c6" stroke="#141412" stroke-width="1.8"/>
  <text x="670" y="192" font-family="${MONO}" font-weight="600" font-size="13" fill="#141412">1-TX STOCK BASKETS (BasketRouter)</text>
  <rect x="946" y="176" width="94" height="20" fill="#141412"/>
  <text x="993" y="190" text-anchor="middle" font-family="${MONO}" font-size="10.5" fill="#fdf3c6">0% BASKET FEE</text>
  <text x="670" y="214" font-family="${MONO}" font-size="11.5" fill="#4f4a43">Buy 2 to 10 U.S. stocks or Base tokens in one</text>
  <text x="670" y="230" font-family="${MONO}" font-size="11.5" fill="#4f4a43">atomic tx — assets land directly in your wallet.</text>

  <rect x="670" y="260" width="368" height="50" fill="#fbf9f3" stroke="#141412" stroke-width="1.4"/>
  <text x="684" y="281" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">MAG7</text>
  <text x="684" y="299" font-family="${MONO}" font-size="10.5" fill="#4f4a43">NVDAc · AAPLc · MSFTc · GOOGLc · AMZNc · METAc</text>
  <rect x="978" y="271" width="48" height="20" fill="none" stroke="#141412" stroke-width="1.2"/>
  <text x="1002" y="285" text-anchor="middle" font-family="${MONO}" font-size="10" fill="#141412">0% FEE</text>

  <rect x="670" y="320" width="368" height="50" fill="#fbf9f3" stroke="#141412" stroke-width="1.4"/>
  <text x="684" y="341" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">AI-ON-BASE</text>
  <text x="684" y="359" font-family="${MONO}" font-size="10.5" fill="#4f4a43">NVDAc · PLTRc · MSFTc · $QUADRA · ETH</text>
  <rect x="984" y="331" width="42" height="20" fill="none" stroke="#141412" stroke-width="1.2"/>
  <text x="1005" y="345" text-anchor="middle" font-family="${MONO}" font-size="10" fill="#141412">1 TX</text>

  <rect x="670" y="380" width="368" height="50" fill="#fbf9f3" stroke="#141412" stroke-width="1.4"/>
  <text x="684" y="401" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">CUSTOM (2-10)</text>
  <text x="684" y="419" font-family="${MONO}" font-size="10.5" fill="#4f4a43">pick any U.S. stocks or Base tokens + weights</text>

  <!-- Right Bottom Card -->
  <rect x="656" y="466" width="404" height="68" fill="#141412"/>
  <rect x="652" y="462" width="404" height="68" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="670" y="486" font-family="${MONO}" font-weight="600" font-size="12" fill="#1b26d9">COLLATERAL WATCH &amp; WEEKEND MONITOR</text>
  <text x="670" y="508" font-family="${MONO}" font-size="11.5" fill="#24221e">Aave + Morpho liquidation · NYSE weekend gap</text>
  `
));

// Chart 2: 03 / EARN — 80/20 Fee Routing & Furnace Burn (mirrors article-fig3-earn.png)
saveChart('chart-fee-split.svg', windowFrame(
  1120, 640,
  'quadra / earn — On-Chain Fee Routing &amp; $QUADRA Furnace',
  'IMMUTABLE SOLIDITY',
  'QUADRAFURNACE 0x5194...5102 · BACKSTOP 0xc5b6...0409',
  'LIVE RECEIPTS: QUADRACOMPUTER.XYZ/ABOUT',
  `
  <text x="64" y="106" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">03 / EARN</text>
  <text x="64" y="142" font-family="${SERIF}" font-size="36" fill="#141412">Trading volume in, <tspan font-style="italic" fill="#1b26d9">U.S. equities &amp; burns out.</tspan></text>
  <text x="1056" y="114" text-anchor="end" font-family="${MONO}" font-size="12" fill="#4f4a43">Every swap on a Quadra Uniswap v4 pool settles</text>
  <text x="1056" y="132" text-anchor="end" font-family="${MONO}" font-size="12" fill="#4f4a43">deterministically on-chain — zero off-chain points.</text>

  <text x="64" y="176" font-family="${MONO}" font-weight="600" font-size="12" fill="#24221e">UNISWAP V4 LP TRADING FEE DISTRIBUTION (100% ON-CHAIN)</text>

  <!-- 80/20 Split Bar -->
  <rect x="68" y="190" width="992" height="84" fill="#141412"/>
  <rect x="64" y="186" width="794" height="84" fill="#1b26d9" stroke="#141412" stroke-width="1.8"/>
  <text x="86" y="226" font-family="${SERIF}" font-size="30" fill="#fffdf6">80% Creator — Paid in U.S. Stocks or ETH</text>
  <text x="86" y="252" font-family="${MONO}" font-size="12" fill="#d9e0ff">Pair with NVDAc or AAPLc · fees accrue forever in real tokenized equities</text>

  <rect x="858" y="186" width="198" height="84" fill="#fdf3c6" stroke="#141412" stroke-width="1.8"/>
  <text x="876" y="220" font-family="${MONO}" font-weight="600" font-size="18" fill="#141412">20% Protocol</text>
  <text x="876" y="242" font-family="${MONO}" font-size="11" fill="#4f4a43">5% Partner Referrer</text>
  <text x="876" y="256" font-family="${MONO}" font-size="11" fill="#4f4a43">+ Backstop ETH</text>

  <!-- Bottom Left Card -->
  <rect x="68" y="294" width="424" height="240" fill="#141412"/>
  <rect x="64" y="290" width="424" height="240" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="86" y="322" font-family="${MONO}" font-weight="600" font-size="12.5" fill="#1b26d9">PARTNER APPS &amp; AI AGENTS</text>
  <text x="86" y="362" font-family="${SERIF}" font-size="32" fill="#141412">5% Lifetime LP Fee Split.</text>
  <text x="86" y="396" font-family="${MONO}" font-size="12" fill="#4f4a43">Any wallet, trading bot, or AI agent passing</text>
  <text x="86" y="416" font-family="${MONO}" font-size="12" fill="#4f4a43">its referrer address into LaunchFactoryV3 earns</text>
  <text x="86" y="436" font-family="${MONO}" font-size="12" fill="#4f4a43">5% of every swap forever — from Quadra's 20%.</text>
  <rect x="86" y="476" width="380" height="34" fill="#f4f0e6" stroke="#141412" stroke-width="1.4"/>
  <text x="102" y="498" font-family="${MONO}" font-weight="600" font-size="12" fill="#141412">ZERO BOND · ZERO PERMISSIONED PAYOUTS</text>

  <!-- Bottom Right Card -->
  <rect x="512" y="294" width="548" height="240" fill="#141412"/>
  <rect x="508" y="290" width="548" height="240" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="530" y="322" font-family="${MONO}" font-weight="600" font-size="12.5" fill="#1b26d9">$QUADRA FURNACE &amp; BACKSTOP — LIVE RECEIPT</text>
  <rect x="920" y="306" width="118" height="22" fill="#e2f3ea" stroke="#0d6e41" stroke-width="1.2"/>
  <text x="979" y="321" text-anchor="middle" font-family="${MONO}" font-size="10.5" fill="#0d6e41">BURNT TO 0x...dEaD</text>

  <text x="530" y="416" font-family="${SERIF}" font-size="52" fill="#141412">21,015,068</text>
  <text x="774" y="414" font-family="${MONO}" font-weight="600" font-size="16" fill="#1b26d9">$QUADRA (2.1015% SUPPLY)</text>

  <rect x="530" y="458" width="244" height="52" fill="#fbf9f3" stroke="#141412" stroke-width="1.4"/>
  <text x="544" y="478" font-family="${MONO}" font-size="10.5" fill="#565049">DIRECT FROM FEES</text>
  <text x="544" y="499" font-family="${MONO}" font-weight="600" font-size="15" fill="#141412">7,014,310 $QUADRA</text>

  <rect x="788" y="458" width="248" height="52" fill="#fdf3c6" stroke="#141412" stroke-width="1.4"/>
  <text x="802" y="478" font-family="${MONO}" font-size="10.5" fill="#565049">ETH BUYBACK &amp; BURN</text>
  <text x="802" y="499" font-family="${MONO}" font-weight="600" font-size="15" fill="#141412">14,000,758 (0.1229 ETH)</text>
  `
));

// Chart 3: 04 / FLOW AUDIT — Human Order Flow vs Arb Loops (Launch-Kit Platinum Window)
saveChart('chart-human-vs-bot-flow.svg', windowFrame(
  1120, 640,
  'quadra / audit — Aerodrome Slipstream 24/7 Stock Flow',
  'ON-CHAIN AUDIT · 8453',
  'SOURCE: QUADRA ON-CHAIN AUDIT · $5.1B 30D SLIPSTREAM VOLUME',
  '97.5% AERODROME VENUE SHARE · ZERO INFLATED VOLUME',
  `
  <text x="64" y="106" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">04 / ORDER FLOW AUDIT</text>
  <text x="64" y="142" font-family="${SERIF}" font-size="36" fill="#141412">Headline volume vs <tspan font-style="italic" fill="#1b26d9">verified human flow.</tspan></text>

  <!-- Main Bar Card -->
  <rect x="68" y="170" width="992" height="236" fill="#141412"/>
  <rect x="64" y="166" width="992" height="236" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>

  <!-- NVDAc -->
  <text x="88" y="216" font-family="${MONO}" font-weight="600" font-size="14" fill="#1b26d9">NVDAc</text>
  <rect x="176" y="194" width="848" height="34" fill="#fdf3c6" stroke="#141412" stroke-width="1.5"/>
  <rect x="176" y="194" width="144" height="34" fill="#1b26d9"/>
  <text x="248" y="216" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="13" fill="#fffdf6">17% human</text>
  <text x="344" y="216" font-family="${MONO}" font-size="12.5" fill="#141412">83% automated arbitrage &amp; mm loops</text>

  <!-- GOOGLc -->
  <text x="88" y="274" font-family="${MONO}" font-weight="600" font-size="14" fill="#1b26d9">GOOGLc</text>
  <rect x="176" y="252" width="848" height="34" fill="#fdf3c6" stroke="#141412" stroke-width="1.5"/>
  <rect x="176" y="252" width="102" height="34" fill="#1b26d9"/>
  <text x="227" y="274" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="13" fill="#fffdf6">12%</text>
  <text x="302" y="274" font-family="${MONO}" font-size="12.5" fill="#141412">88% automated arbitrage &amp; mm loops</text>

  <!-- METAc -->
  <text x="88" y="332" font-family="${MONO}" font-weight="600" font-size="14" fill="#1b26d9">METAc</text>
  <rect x="176" y="310" width="848" height="34" fill="#fdf3c6" stroke="#141412" stroke-width="1.5"/>
  <rect x="176" y="310" width="68" height="34" fill="#1b26d9"/>
  <text x="210" y="332" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="13" fill="#fffdf6">8%</text>
  <text x="268" y="332" font-family="${MONO}" font-size="12.5" fill="#141412">92% automated arbitrage &amp; mm loops</text>

  <rect x="176" y="366" width="14" height="14" fill="#1b26d9"/>
  <text x="198" y="378" font-family="${MONO}" font-size="12" fill="#141412">non-bot human flow (8%-17%)</text>
  <rect x="444" y="366" width="14" height="14" fill="#fdf3c6" stroke="#141412" stroke-width="1.2"/>
  <text x="466" y="378" font-family="${MONO}" font-size="12" fill="#141412">arb &amp; mm rebalance loops (83%-92%)</text>

  <!-- 3 KPI Cards -->
  <rect x="68" y="426" width="314" height="106" fill="#141412"/>
  <rect x="64" y="422" width="314" height="106" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="86" y="452" font-family="${MONO}" font-size="11.5" fill="#1b26d9">ACTIVE STOCK WALLETS</text>
  <text x="86" y="502" font-family="${SERIF}" font-style="italic" font-size="42" fill="#141412">~43,000</text>

  <rect x="406" y="426" width="314" height="106" fill="#141412"/>
  <rect x="402" y="422" width="314" height="106" fill="#fdf3c6" stroke="#141412" stroke-width="1.8"/>
  <text x="424" y="452" font-family="${MONO}" font-size="11.5" fill="#141412">AVG VOLUME / WALLET</text>
  <text x="424" y="502" font-family="${SERIF}" font-style="italic" font-size="42" fill="#1b26d9">$99,000</text>

  <rect x="744" y="426" width="316" height="106" fill="#141412"/>
  <rect x="740" y="422" width="316" height="106" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="762" y="452" font-family="${MONO}" font-size="11.5" fill="#1b26d9">WEEKEND SHARE (SAT-SUN)</text>
  <text x="762" y="502" font-family="${SERIF}" font-style="italic" font-size="42" fill="#141412">20%</text>
  `
));

// Chart 4: 05 / LP RETURNS — 656 Tokenized Stock Pools ($7.3M Fees vs -$9.7M IL)
saveChart('chart-lp-fees-vs-il.svg', windowFrame(
  1120, 640,
  'quadra / lp-audit — 656 Tokenized Stock Liquidity Pools',
  'BITQUERY AUDIT',
  '656 POOLS AUDITED · $7.3M FEES EARNED VS $9.7M IMPERMANENT LOSS',
  'NET LP DEFICIT: -$2.4M ACROSS POOLS',
  `
  <text x="64" y="106" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">05 / LP RETURNS AUDIT</text>
  <text x="64" y="142" font-family="${SERIF}" font-size="36" fill="#141412">Pool fees earned, <tspan font-style="italic" fill="#d6342b">vs impermanent loss.</tspan></text>

  <!-- Left Chart Box -->
  <rect x="68" y="170" width="584" height="362" fill="#141412"/>
  <rect x="64" y="166" width="584" height="362" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <line x1="112" y1="454" x2="604" y2="454" stroke="#141412" stroke-width="2"/>
  <line x1="112" y1="210" x2="112" y2="454" stroke="#141412" stroke-width="2"/>

  <!-- Bar 1: $7.3M -->
  <rect x="176" y="294" width="136" height="160" fill="#1b26d9" stroke="#141412" stroke-width="1.8"/>
  <text x="244" y="276" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="34" fill="#1b26d9">$7.3M</text>
  <text x="244" y="482" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="13" fill="#141412">LP FEES EARNED</text>

  <!-- Bar 2: -$9.7M -->
  <rect x="386" y="240" width="136" height="214" fill="#d6342b" stroke="#141412" stroke-width="1.8"/>
  <text x="454" y="222" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="34" fill="#d6342b">-$9.7M</text>
  <text x="454" y="482" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="13" fill="#141412">IMPERMANENT LOSS</text>

  <!-- Right Insight Box (Butter-Yellow) -->
  <rect x="676" y="170" width="384" height="362" fill="#141412"/>
  <rect x="672" y="166" width="384" height="362" fill="#fdf3c6" stroke="#141412" stroke-width="1.8"/>
  <text x="696" y="204" font-family="${MONO}" font-weight="600" font-size="12.5" fill="#141412">NET LP VERDICT (656 POOLS)</text>
  <text x="696" y="276" font-family="${SERIF}" font-style="italic" font-size="60" fill="#d6342b">-$2.4M</text>
  <text x="696" y="314" font-family="${MONO}" font-size="13" fill="#141412">Why Quadra shows honest depth</text>
  <text x="696" y="336" font-family="${MONO}" font-size="13" fill="#141412">before every stock swap:</text>
  <rect x="696" y="366" width="336" height="134" fill="#fbf9f3" stroke="#141412" stroke-width="1.4"/>
  <text x="714" y="396" font-family="${MONO}" font-size="12" fill="#1b26d9">01 / Weekend NYSE gap creates LVR</text>
  <text x="714" y="424" font-family="${MONO}" font-size="12" fill="#141412">02 / Thin books spike &gt;2% impact</text>
  <text x="714" y="452" font-family="${MONO}" font-size="12" fill="#141412">03 / Pre-trade sim protects size</text>
  <text x="714" y="480" font-family="${MONO}" font-size="12" fill="#141412">04 / Zero wrapper middleman</text>
  `
));

// ---------------------------------------------------------------------------
// 2. FOUR LAUNCH-KIT SOCIAL VISUALS (1:1 & 5:2 & 16:9 matching launch-kit/)
// ---------------------------------------------------------------------------

// Social 1 (1:1): Bought Back and Burnt (mirrors quadra-burn-21m-1x1.png)
const blocks24 = Array.from({ length: 24 }, (_, i) =>
  `<rect x="${108 + i * 33}" y="766" width="23" height="16" fill="#1b26d9" stroke="#141412" stroke-width="1.2"/>`
).join('');

saveSocial('social-burn-receipt-1x1.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
<title>Quadra Social · Bought Back &amp; Burnt (1:1)</title>
<defs>${dotGridDefs}</defs>
<rect width="1000" height="1000" fill="#f7f4ec"/>
<rect width="1000" height="1000" fill="url(#lk-dots)"/>
<!-- Corner + marks -->
<text x="24" y="36" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>
<text x="964" y="36" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>
<text x="24" y="978" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>
<text x="964" y="978" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>

<text x="60" y="84" font-family="${SERIF}" font-size="36" fill="#1b26d9">quadra</text>
<text x="940" y="82" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="22" fill="#141412">/quadra/burn</text>

<text x="60" y="176" font-family="${SERIF}" font-size="84" letter-spacing="-2" fill="#141412">bought back</text>
<text x="60" y="254" font-family="${SERIF}" font-style="italic" font-size="84" letter-spacing="-2" fill="#1b26d9">and burnt.</text>
<rect x="60" y="274" width="108" height="4" fill="#1b26d9"/>

<!-- Platinum Window -->
<rect x="68" y="310" width="880" height="528" fill="#141412"/>
<rect x="60" y="302" width="880" height="528" fill="#fbf9f3" stroke="#141412" stroke-width="2"/>
<rect x="60" y="302" width="880" height="44" fill="#e4e0d5" stroke="#141412" stroke-width="2"/>
<rect x="78" y="316" width="15" height="15" fill="none" stroke="#141412" stroke-width="1.5"/>
<text x="104" y="330" font-family="${MONO}" font-weight="600" font-size="16" fill="#141412">QuadraFurnace / Uniswap v4</text>
<path d="M366 319H796M366 324H796M366 329H796" stroke="#b8b2a5" stroke-width="1.4"/>
<text x="922" y="330" text-anchor="end" font-family="${MONO}" font-size="14" fill="#4f4a43">2.1015% BURNT</text>

<text x="88" y="382" font-family="${MONO}" font-size="13" fill="#565049">FEES + BUYBACK / LOCKED V4 POOL</text>
<text x="912" y="382" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">ON-CHAIN BURN</text>

<!-- Cobalt Hero Receipt -->
<rect x="88" y="398" width="824" height="206" fill="#1b26d9" stroke="#141412" stroke-width="2"/>
<text x="500" y="502" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="60" fill="#fffdf6">21,015,068 <tspan fill="#7c96ff">/</tspan> <tspan fill="#f5a623">$QUADRA</tspan></text>
<text x="500" y="556" text-anchor="middle" font-family="${MONO}" font-size="15" fill="#d9e0ff">2.1015% OF 1,000,000,000 FIXED SUPPLY · 0x5194...5102</text>

<!-- 2-up Subcards -->
<rect x="92" y="628" width="402" height="76" fill="#141412"/>
<rect x="88" y="624" width="402" height="76" fill="#f4f0e6" stroke="#141412" stroke-width="1.8"/>
<text x="108" y="652" font-family="${MONO}" font-size="13" fill="#565049">BURNT FROM FEES</text>
<text x="108" y="682" font-family="${MONO}" font-weight="600" font-size="22" fill="#1b26d9">7,014,310 $QUADRA</text>

<rect x="514" y="628" width="402" height="76" fill="#141412"/>
<rect x="510" y="624" width="402" height="76" fill="#fdf3c6" stroke="#141412" stroke-width="1.8"/>
<text x="530" y="652" font-family="${MONO}" font-size="13" fill="#565049">BURNT BY BUYBACKS</text>
<text x="530" y="682" font-family="${MONO}" font-weight="600" font-size="22" fill="#141412">14,000,758 $QUADRA</text>

<!-- Segmented Meter -->
<rect x="88" y="720" width="824" height="82" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
<text x="108" y="748" font-family="${MONO}" font-weight="600" font-size="15" fill="#141412">ETH SPENT ON BUYBACKS</text>
<text x="804" y="748" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="15" fill="#1b26d9">0.122904 ETH</text>
<rect x="816" y="732" width="76" height="20" fill="#1b26d9"/>
<text x="854" y="746" text-anchor="middle" font-family="${MONO}" font-size="11" fill="#fffdf6">ON-CHAIN</text>
${blocks24}

<line x1="60" y1="922" x2="940" y2="922" stroke="#d4cfc3" stroke-width="1.5"/>
<text x="60" y="958" font-family="${MONO}" font-weight="600" font-size="20" fill="#1b26d9">quadracomputer.xyz/about</text>
<text x="940" y="958" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="20" fill="#141412">base / 8453</text>
</svg>`);

// Social 2 (5:2 Banner): Connected Base Stock & Agent Economy (mirrors quadra-pinned-banner-5x2.png)
saveSocial('social-economy-banner-5x2.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1250 500">
<title>Quadra Social · Connected Base Stock &amp; Agent Economy (5:2)</title>
<defs>${dotGridDefs}</defs>
<rect width="1250" height="500" fill="#f7f4ec"/>
<rect width="1250" height="500" fill="url(#lk-dots)"/>
<!-- Corner L crop marks -->
<path d="M46 46V34H58M1204 46V34H1192M46 454V466H58M1204 454V466H1192" fill="none" stroke="#141412" stroke-width="2"/>

<!-- Left Editorial Column -->
<text x="56" y="84" font-family="${SERIF}" font-size="36" fill="#1b26d9">quadra</text>
<rect x="150" y="62" width="138" height="24" fill="#1b26d9"/>
<text x="219" y="78" text-anchor="middle" font-family="${MONO}" font-size="11.5" fill="#fffdf6">Q-001 // BASE 8453</text>
<rect x="298" y="62" width="114" height="24" fill="#fdf3c6" stroke="#141412" stroke-width="1.2"/>
<text x="355" y="78" text-anchor="middle" font-family="${MONO}" font-size="11.5" fill="#141412">MCP · X402 · B20</text>

<text x="56" y="160" font-family="${MONO}" font-size="12" fill="#565049">THE NATIVE MONEY OF COMPUTERS — LIVE ON BASE</text>
<text x="56" y="218" font-family="${SERIF}" font-size="56" letter-spacing="-1.5" fill="#141412">A Connected Base</text>
<text x="56" y="278" font-family="${SERIF}" font-style="italic" font-size="56" letter-spacing="-1.5" fill="#1b26d9">Stock &amp; Agent</text>
<text x="56" y="338" font-family="${SERIF}" font-style="italic" font-size="56" letter-spacing="-1.5" fill="#1b26d9">Economy.</text>
<rect x="56" y="364" width="70" height="3.5" fill="#1b26d9"/>
<text x="136" y="370" font-family="${MONO}" font-weight="600" font-size="11.5" fill="#141412">FOR HUMANS AT ONE DESKTOP &amp; AI AGENTS IN CODE</text>

<text x="56" y="442" font-family="${MONO}" font-size="11.5" fill="#565049">NEVER HOLDS YOUR KEY · VERIFIED ON SOURCIFY</text>
<text x="560" y="442" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="11.5" fill="#1b26d9">QUADRACOMPUTER.XYZ</text>

<!-- Right Platinum Agent Bus Window -->
<rect x="652" y="58" width="546" height="398" fill="#141412"/>
<rect x="646" y="52" width="546" height="398" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
<rect x="646" y="52" width="546" height="34" fill="#e4e0d5" stroke="#141412" stroke-width="1.8"/>
<text x="668" y="74" font-family="${MONO}" font-weight="600" font-size="12" fill="#141412">□ Q-001 // AUTONOMOUS BASE COMPUTER</text>
<text x="1176" y="74" text-anchor="end" font-family="${MONO}" font-size="11" fill="#565049">AGENT RAIL LIVE</text>

<!-- Dark Bus Terminal -->
<rect x="662" y="140" width="514" height="102" fill="#171b29" stroke="#141412" stroke-width="1.5"/>
<text x="676" y="162" font-family="${MONO}" font-size="10.5" fill="#8fa8ff">● LIVE AGENT EXECUTION BUS — BASE MAINNET 8453</text>
<text x="676" y="186" font-family="${MONO}" font-size="11.5" fill="#fffdf6">claude@mcp  launch $BQUA with AAPLc 1%</text>
<text x="676" y="206" font-family="${MONO}" font-size="11.5" fill="#fffdf6">codex@cli   buy $20 NVDAc + TSLAc + AAPLc</text>
<text x="676" y="226" font-family="${MONO}" font-size="11.5" fill="#fffdf6">bot@x402    GET /api/skills/verdict</text>

<!-- Bus Connectors -->
<path d="M919 242V258M724 258H1114M724 258V272M854 258V272M984 258V272M1114 258V272" fill="none" stroke="#1b26d9" stroke-width="1.8"/>

<!-- 4 Architecture Cards -->
<rect x="662" y="272" width="122" height="114" fill="#fbf9f3" stroke="#141412" stroke-width="1.5"/>
<text x="672" y="294" font-family="${MONO}" font-size="10.5" fill="#141412">/trade</text>
<text x="672" y="320" font-family="${SERIF}" font-size="17" fill="#1b26d9">435 U.S. Stocks</text>
<text x="672" y="344" font-family="${MONO}" font-size="10" fill="#565049">single swaps</text>
<text x="672" y="358" font-family="${MONO}" font-size="10" fill="#565049">1-tx baskets</text>

<rect x="792" y="272" width="122" height="114" fill="#fbf9f3" stroke="#141412" stroke-width="1.5"/>
<text x="802" y="294" font-family="${MONO}" font-size="10.5" fill="#141412">/launch</text>
<text x="802" y="320" font-family="${SERIF}" font-size="17" fill="#141412">Stock-Paired</text>
<text x="802" y="344" font-family="${MONO}" font-size="10" fill="#565049">65 stocks + ETH</text>
<text x="802" y="358" font-family="${MONO}" font-size="10" fill="#565049">v4 locked</text>

<rect x="922" y="272" width="122" height="114" fill="#fdf3c6" stroke="#141412" stroke-width="1.5"/>
<text x="932" y="294" font-family="${MONO}" font-size="10.5" fill="#141412">/earn</text>
<text x="932" y="320" font-family="${SERIF}" font-size="17" fill="#141412">80% Stock Fees</text>
<text x="932" y="344" font-family="${MONO}" font-size="10" fill="#565049">21M+ burnt</text>
<text x="932" y="358" font-family="${MONO}" font-size="10" fill="#565049">5% partners</text>

<rect x="1052" y="272" width="124" height="114" fill="#fbf9f3" stroke="#141412" stroke-width="1.5"/>
<text x="1062" y="294" font-family="${MONO}" font-size="10.5" fill="#141412">/agents</text>
<text x="1062" y="320" font-family="${SERIF}" font-size="17" fill="#1b26d9">MCP · CLI · x402</text>
<text x="1062" y="344" font-family="${MONO}" font-size="10" fill="#565049">gasless launch</text>
<text x="1062" y="358" font-family="${MONO}" font-size="10" fill="#565049">WC sign</text>

<!-- Blue Footer Strip -->
<rect x="662" y="406" width="514" height="28" fill="#1b26d9"/>
<text x="676" y="424" font-family="${MONO}" font-size="11" fill="#fffdf6">CLAUDE · CODEX · CLI · HTTP · X402 V2</text>
<text x="1164" y="424" text-anchor="end" font-family="${MONO}" font-size="11" fill="#fffdf6">435 U.S. STOCKS + UNISWAP V4</text>
</svg>`);

// Social 3 (1:1): Never Holds Your Key Security Card (Launch-Kit 1:1 style)
saveSocial('social-zero-custody-1x1.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
<title>Quadra Social · Never Holds Your Key (1:1)</title>
<defs>${dotGridDefs}</defs>
<rect width="1000" height="1000" fill="#f7f4ec"/>
<rect width="1000" height="1000" fill="url(#lk-dots)"/>
<text x="24" y="36" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>
<text x="964" y="36" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>
<text x="24" y="978" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>
<text x="964" y="978" font-family="${MONO}" font-size="16" fill="#b4aea2">+</text>

<text x="60" y="84" font-family="${SERIF}" font-size="36" fill="#1b26d9">quadra</text>
<text x="940" y="82" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="22" fill="#141412">/quadra/check</text>

<text x="60" y="176" font-family="${SERIF}" font-size="80" letter-spacing="-2" fill="#141412">every tx checked,</text>
<text x="60" y="254" font-family="${SERIF}" font-style="italic" font-size="80" letter-spacing="-2" fill="#1b26d9">never holds your key.</text>
<rect x="60" y="274" width="108" height="4" fill="#1b26d9"/>

<rect x="68" y="310" width="880" height="528" fill="#141412"/>
<rect x="60" y="302" width="880" height="528" fill="#fbf9f3" stroke="#141412" stroke-width="2"/>
<rect x="60" y="302" width="880" height="44" fill="#e4e0d5" stroke="#141412" stroke-width="2"/>
<text x="86" y="330" font-family="${MONO}" font-weight="600" font-size="16" fill="#141412">□ QuadraGuard / Pre-Sign Security Invariant</text>
<text x="916" y="330" text-anchor="end" font-family="${MONO}" font-size="14" fill="#1b26d9">SELF-CUSTODY</text>

<rect x="88" y="378" width="824" height="102" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
<text x="114" y="416" font-family="${MONO}" font-weight="600" font-size="15" fill="#1b26d9">01 / PRE-SIGN TRAP SCAN</text>
<text x="114" y="452" font-family="${MONO}" font-size="17" fill="#141412">Simulates tax, honeypot, LP lock &amp; depth before wallet prompt.</text>

<rect x="88" y="502" width="824" height="102" fill="#fdf3c6" stroke="#141412" stroke-width="1.8"/>
<text x="114" y="540" font-family="${MONO}" font-weight="600" font-size="15" fill="#141412">02 / EXACT APPROVALS ONLY</text>
<text x="114" y="576" font-family="${MONO}" font-size="17" fill="#141412">Zero unlimited token approvals · zero server-side private keys.</text>

<rect x="88" y="626" width="824" height="102" fill="#1b26d9" stroke="#141412" stroke-width="1.8"/>
<text x="114" y="664" font-family="${MONO}" font-weight="600" font-size="15" fill="#d9e0ff">03 / SIGNED IN YOUR OWN WALLET</text>
<text x="114" y="700" font-family="${MONO}" font-size="17" fill="#fffdf6">Every send, swap, basket &amp; launch signs locally on Base 8453.</text>

<rect x="88" y="754" width="824" height="44" fill="#141412"/>
<text x="500" y="782" text-anchor="middle" font-family="${MONO}" font-size="15" fill="#fffdf6">SOURCIFY VERIFIED · ZERO CUSTODY · OPEN RECEIPTS</text>

<line x1="60" y1="922" x2="940" y2="922" stroke="#d4cfc3" stroke-width="1.5"/>
<text x="60" y="958" font-family="${MONO}" font-weight="600" font-size="20" fill="#1b26d9">quadracomputer.xyz</text>
<text x="940" y="958" text-anchor="end" font-family="${MONO}" font-weight="600" font-size="20" fill="#141412">base / 8453</text>
</svg>`);

// Social 4 (16:9): Base 24/7 Stocks Research Card (Launch-Kit 16:9 style)
saveSocial('social-human-flow-16x9.svg', windowFrame(
  1200, 675,
  'quadra / research — Base 24/7 Tokenized Stocks Audit',
  'AERODROME SLIPSTREAM',
  '@QUADRACOMPUTER · @MADEBYSHUN · QUADRACOMPUTER.XYZ',
  '8%-17% HUMAN FLOW · 83%-92% ARB LOOPS',
  `
  <text x="64" y="110" font-family="${MONO}" font-weight="600" font-size="13" fill="#1b26d9">ON-CHAIN RESEARCH / BASE 8453</text>
  <text x="64" y="154" font-family="${SERIF}" font-size="44" fill="#141412">$5.1B on Aerodrome, <tspan font-style="italic" fill="#1b26d9">8%-17% human flow.</tspan></text>

  <!-- Full-width Proportion Bar -->
  <rect x="68" y="194" width="1072" height="106" fill="#141412"/>
  <rect x="64" y="190" width="182" height="106" fill="#1b26d9" stroke="#141412" stroke-width="2"/>
  <text x="155" y="242" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-size="38" fill="#fffdf6">17%</text>
  <text x="155" y="272" text-anchor="middle" font-family="${MONO}" font-size="12" fill="#d9e0ff">HUMAN FLOW</text>

  <rect x="246" y="190" width="890" height="106" fill="#fdf3c6" stroke="#141412" stroke-width="2"/>
  <text x="691" y="242" text-anchor="middle" font-family="${SERIF}" font-size="34" fill="#141412">83%-92% Automated Arbitrage &amp; MM Loops</text>
  <text x="691" y="272" text-anchor="middle" font-family="${MONO}" font-size="13" fill="#4f4a43">NVDAc · GOOGLc · METAc · 97.5% settled on Aerodrome Slipstream</text>

  <!-- 3 Bottom Receipt Cards -->
  <rect x="68" y="334" width="340" height="206" fill="#141412"/>
  <rect x="64" y="330" width="340" height="206" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="86" y="366" font-family="${MONO}" font-weight="600" font-size="12.5" fill="#1b26d9">30D SLIPSTREAM VOLUME</text>
  <text x="86" y="446" font-family="${SERIF}" font-style="italic" font-size="62" fill="#141412">$5.1B</text>
  <text x="86" y="498" font-family="${MONO}" font-size="12" fill="#565049">$10B+ cumulative on Base</text>

  <rect x="434" y="334" width="340" height="206" fill="#141412"/>
  <rect x="430" y="330" width="340" height="206" fill="#fbf9f3" stroke="#141412" stroke-width="1.8"/>
  <text x="452" y="366" font-family="${MONO}" font-weight="600" font-size="12.5" fill="#1b26d9">ACTIVE STOCK WALLETS</text>
  <text x="452" y="446" font-family="${SERIF}" font-style="italic" font-size="62" fill="#141412">~43k</text>
  <text x="452" y="498" font-family="${MONO}" font-size="12" fill="#565049">$99k avg vol · 20% weekend</text>

  <rect x="800" y="334" width="340" height="206" fill="#141412"/>
  <rect x="796" y="330" width="340" height="206" fill="#fdf3c6" stroke="#141412" stroke-width="1.8"/>
  <text x="818" y="366" font-family="${MONO}" font-weight="600" font-size="12.5" fill="#141412">NET LP RETURN (656 POOLS)</text>
  <text x="818" y="446" font-family="${SERIF}" font-style="italic" font-size="62" fill="#d6342b">-$2.4M</text>
  <text x="818" y="498" font-family="${MONO}" font-size="12" fill="#4f4a43">$7.3M fees vs $9.7M IL</text>
  `
));

console.log('Generated 4 Launch-Kit Charts + 4 Launch-Kit Social Visuals');
