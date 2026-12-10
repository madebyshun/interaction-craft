import { writeFileSync } from 'node:fs';

const save = (name, body) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke-linecap="square" stroke-linejoin="miter" shape-rendering="geometricPrecision"><title>${name}</title>${body}</svg>\n`;
  writeFileSync(new URL('assets/desktop/' + name + '.svg', import.meta.url), svg);
};

// Unified 24x24 Quadra Prod Desktop Icon Kit:
// #24221e warm ink (1.5px stroke) + #fffdf6 warm paper + #0a3dff cobalt accent
const ICONS = {
  computer: `
    <rect x="4" y="2.5" width="16" height="16.5" rx="1.5" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <rect x="6.5" y="5" width="11" height="8.5" rx="0.8" fill="#0a3dff" stroke="#24221e" stroke-width="1.3"/>
    <path d="M6.5 16h2.2M12.5 16h5" stroke="#24221e" stroke-width="1.4"/>
    <rect x="6.5" y="19" width="11" height="2.5" fill="#f4f0e6" stroke="#24221e" stroke-width="1.5"/>
  `,
  stocks: `
    <rect x="3" y="4" width="18" height="16" rx="1.2" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <rect x="6" y="13" width="2.6" height="4.5" fill="#24221e"/>
    <rect x="10.7" y="10" width="2.6" height="7.5" fill="#0a3dff"/>
    <rect x="15.4" y="7" width="2.6" height="10.5" fill="#0a3dff"/>
  `,
  traders: `
    <rect x="3" y="3.5" width="18" height="17" rx="1.2" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <path d="M5.5 13h3l1.8-4.5 2.6 7 2-4.5 1.3 2h2.3" stroke="#0a3dff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M3 7.5h18" stroke="#d4cfc3" stroke-width="1"/>
  `,
  swap: `
    <rect x="3" y="4" width="11" height="8" rx="1" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <rect x="10" y="12" width="11" height="8" rx="1" fill="#f4f0e6" stroke="#24221e" stroke-width="1.5"/>
    <path d="M16 6.5h3.5V10M19.5 6.5 16 10" stroke="#0a3dff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M8 17.5H4.5V14M4.5 17.5 8 14" stroke="#0a3dff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  wallet: `
    <rect x="2.8" y="5.5" width="18.4" height="13" rx="1.4" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <path d="M14.2 9.5h7v5h-7a2.5 2.5 0 0 1 0-5Z" fill="#0a3dff" stroke="#24221e" stroke-width="1.4"/>
    <circle cx="16.4" cy="12" r="1.1" fill="#fffdf6"/>
  `,
  safety: `
    <path d="M12 2.8 19 5.5v6.2c0 4.3-2.9 7.3-7 9-4.1-1.7-7-4.7-7-9V5.5Z" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <rect x="11.1" y="7.2" width="1.8" height="5.8" rx="0.8" fill="#0a3dff"/>
    <circle cx="12" cy="15.6" r="1.1" fill="#0a3dff"/>
  `,
  launch: `
    <rect x="4" y="3.5" width="16" height="17" rx="1.2" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <rect x="7" y="3.5" width="9" height="5.5" fill="#f4f0e6" stroke="#24221e" stroke-width="1.3"/>
    <rect x="13" y="4.8" width="1.6" height="2.8" fill="#24221e"/>
    <rect x="6.5" y="12.5" width="11" height="8" fill="#0a3dff" stroke="#24221e" stroke-width="1.3"/>
    <path d="M9 15.5h6M9 18h4" stroke="#fffdf6" stroke-width="1.3"/>
  `,
  coins: `
    <ellipse cx="9.5" cy="17.2" rx="5.5" ry="2.2" fill="#f4f0e6" stroke="#24221e" stroke-width="1.4"/>
    <path d="M4 17.2v-3.2c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2v3.2" fill="#fffdf6" stroke="#24221e" stroke-width="1.4"/>
    <ellipse cx="9.5" cy="14" rx="5.5" ry="2.2" fill="#fffdf6" stroke="#24221e" stroke-width="1.4"/>
    <circle cx="16.2" cy="9.2" r="4.6" fill="#0a3dff" stroke="#24221e" stroke-width="1.4"/>
    <circle cx="16.2" cy="9.2" r="1.5" fill="#fffdf6"/>
  `,
  'folder-agents': `
    <path d="M2.8 19.5V5.2h6.4l1.6 2h10.4v12.3Z" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <path d="M3.5 9.2h17" stroke="#d4cfc3" stroke-width="1.1"/>
    <rect x="8.5" y="11" width="7" height="5.8" rx="0.8" fill="#0a3dff" stroke="#24221e" stroke-width="1.2"/>
    <circle cx="10.7" cy="13.8" r="0.8" fill="#fffdf6"/>
    <circle cx="13.3" cy="13.8" r="0.8" fill="#fffdf6"/>
  `,
  x402: `
    <path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" stroke="#24221e" stroke-width="1.5"/>
    <rect x="4.5" y="10.5" width="15" height="9.8" rx="1.2" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <circle cx="12" cy="14.5" r="1.7" fill="#0a3dff"/>
    <rect x="11.2" y="15.4" width="1.6" height="2.8" fill="#0a3dff"/>
  `,
  mcp: `
    <path d="M9.5 6V3.2M14.5 6V3.2M9.5 20.8V18M14.5 20.8V18M6 9.5H3.2M6 14.5H3.2M20.8 9.5H18M20.8 14.5H18" stroke="#0a3dff" stroke-width="1.6"/>
    <rect x="6" y="6" width="12" height="12" rx="1.2" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <rect x="9.2" y="9.2" width="5.6" height="5.6" fill="#0a3dff"/>
  `,
  verify: `
    <path d="M12 2.8 19 5.5v6.2c0 4.3-2.9 7.3-7 9-4.1-1.7-7-4.7-7-9V5.5Z" fill="#fffdf6" stroke="#24221e" stroke-width="1.5"/>
    <path d="m8.4 11.8 2.5 2.5 4.7-5.1" stroke="#0a3dff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  `,
};

for (const [name, body] of Object.entries(ICONS)) {
  save(name, body.trim());
}
