import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const assets = fileURLToPath(new URL("./assets/", import.meta.url));
mkdirSync(assets, { recursive: true });

// Faces share a dot grid. Density, rather than grayscale, separates the planes.
const face = (d, tone = "light") => `<path d="${d}" fill="url(#${tone})"/>`;
const line = (d) => `<path d="${d}" fill="none"/>`;
const icons = [
  {
    id: "watchlist", title: "Watchlist", ink: "#48216f", paper: "#f1e8f6",
    art: [
      face("M42 70 103 34 174 64 113 101Z"),
      face("M113 101 174 64V164L113 202Z", "dense"),
      face("M42 70 113 101V202L42 172Z", "mid"),
      face("M43 83 101 108 88 133 22 107Z"),
      face("M22 107 88 133 101 108V119L88 145 22 119Z", "dense"),
      face("M43 134 101 159 88 185 22 158Z"),
      face("M22 158 88 185 101 159V170L88 197 22 169Z", "dense"),
      line("m37 105 42 18m-42 32 42 17"),
    ].join(""),
  },
  {
    id: "stock-tokens", title: "Stock Tokens", ink: "#14594d", paper: "#d8f3e8",
    art: [
      face("M29 135 112 84 199 119 116 175Z"),
      face("M29 135 116 175 199 119V130L116 187 29 146Z", "mid"),
      ...[0, 13, 26].map((dy) => `<g transform="translate(0 ${-dy})">${face("M74 110C74 133 145 133 145 110V123C145 146 74 146 74 123Z", "dense")}${face("M74 110C74 86 145 86 145 110C145 133 74 133 74 110Z")}</g>`),
      line("m97 91 22-13m-16 17 22-13m-14 17 22-13"),
    ].join(""),
  },
  {
    id: "basket", title: "Treasury Basket", ink: "#941d4c", paper: "#fbe4ec",
    art: [
      face("M109 128 185 100C199 118 187 147 157 159C137 168 117 166 98 163L98 151Z", "dense"),
      face("M32 123C43 142 62 150 84 153V165C60 162 43 154 32 136Z", "mid"),
      face("M32 123C28 104 53 83 88 77L102 120 84 153C61 151 43 140 32 123Z", "mid"),
      face("M111 113 96 71C134 66 169 77 181 97Z"),
      face("M109 128 185 100C198 120 186 139 153 150C134 157 118 156 98 151Z"),
      line("m105 121 76-24m-97 56v12"),
    ].join(""),
  },
  {
    id: "markets", title: "Markets", ink: "#a43e27", paper: "#fdf0d8",
    art: [
      face("M70 54H180V149H70Z", "mid"),
      line("M70 68H180M79 61h6m6 0h6m6 0h6"),
      face("M33 81H155V179H33Z"),
      face("M33 81H155V99H33Z", "dense"),
      line("M45 90h6m7 0h6m7 0h6M48 151l24-19 15 9 22-25 12 6 19-15M47 157h95m-95-46v46"),
      face("M90 146H183V183H90Z", "mid"),
      line("M101 158h26m-26 12h18m20-12h32m-32 12h22"),
    ].join(""),
  },
  {
    id: "verdict", title: "Token Verdict", ink: "#242532", paper: "#e8e7ef",
    art: [
      face("M40 111 100 76 172 106 113 143Z", "dense"),
      face("M40 111 113 143V185L40 155Z", "mid"),
      face("M113 143 172 106V149L113 185Z", "dense"),
      face("M42 84 101 44 175 65 116 110Z"),
      face("M42 84 116 110 175 65V74L116 121 42 94Z", "mid"),
      face("M88 72 106 61 130 68 112 80Z", "mid"),
      line("m97 71 8 2 13-7m-60 61 38 16m-38-9 25 10"),
    ].join(""),
  },
];

function artwork(icon, lift = 0, prefix = "") {
  const paint = (name, radius) => `<pattern id="${prefix}${name}" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="${icon.paper}"/><circle cx="2.5" cy="2.5" r="${radius}" fill="${icon.ink}"/></pattern>`;
  return `<defs>${paint("light", .9)}${paint("mid", 1.52)}${paint("dense", 2.41)}<pattern id="${prefix}shade" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".9" fill="${icon.ink}"/></pattern></defs>
<path d="M65 174 152 134 202 146 211 160 177 185 113 204Z" fill="url(#${prefix}shade)" opacity="${(0.57 - lift * .024).toFixed(2)}"/>
<g transform="translate(0 ${-lift})" stroke="${icon.ink}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${icon.art.replaceAll("url(#", `url(#${prefix}`)}</g>`;
}

for (const icon of icons) {
  writeFileSync(join(assets, `${icon.id}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 224 224" role="img"><title>${icon.title}</title>${artwork(icon)}</svg>\n`);
}

const frames = process.argv[2];
if (frames) {
  mkdirSync(frames, { recursive: true });
  for (let frame = 0; frame < 48; frame += 1) {
    const panels = icons.map((icon, i) => {
      const phase = (frame - i * 6 + 48) % 48;
      const lift = phase < 20 ? Math.round(11 * Math.sin(Math.PI * phase / 20)) : 0;
      return `<g transform="translate(${i * 224} 0)"><rect width="224" height="280" fill="${icon.paper}"/>${artwork(icon, lift, `p${i}-`)}<text x="112" y="245" text-anchor="middle" fill="${icon.ink}" font-family="Menlo, monospace" font-size="14">${icon.title}</text></g>`;
    }).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="280">${panels}</svg>`;
    const png = new Resvg(svg, { fitTo: { mode: "width", value: 1120 } }).render().asPng();
    writeFileSync(join(frames, `frame-${String(frame).padStart(2, "0")}.png`), png);
  }
}
