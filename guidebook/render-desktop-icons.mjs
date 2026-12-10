import { writeFileSync } from 'node:fs';

const save = (name, body) =>
  writeFileSync(
    new URL('assets/desktop/' + name + '.svg', import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#24221e" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">\n${body}\n</svg>\n`
  );

// 16 prod-aligned one-ink 24x24 glyphs (#24221e ink + #0a3dff cobalt accent + #fffdf6 warm paper)

// 1. My Computer (Q-001 silhouette)
save('computer', `<rect x="4" y="3" width="16" height="15" rx="2" fill="#fffdf6"/>
<rect x="6.5" y="5.5" width="11" height="8" rx="1" fill="#0a3dff"/>
<path d="M6.5 16h2m4 0h5"/>
<rect x="7" y="18" width="10" height="3" rx="0.8" fill="#e8e2d5"/>`);

// 2. Stocks (candlestick / rising market bars)
save('stocks', `<rect x="3" y="3" width="18" height="18" rx="2" fill="#fffdf6"/>
<path d="M7 17v-4" stroke-width="2.2"/>
<path d="M12 17v-7" stroke="#0a3dff" stroke-width="2.2"/>
<path d="M17 17v-10" stroke="#0a3dff" stroke-width="2.2"/>`);

// 3. Traders (live order-flow pulse)
save('traders', `<rect x="3" y="3" width="18" height="18" rx="2" fill="#fffdf6"/>
<path d="M5 13h3.5l2-5 3 8 2-3H19" stroke="#0a3dff" stroke-width="1.9"/>
<path d="M3 8h18" stroke="#d4cfc3" stroke-width="1.2"/>`);

// 4. Swap (direct pool exchange)
save('swap', `<rect x="3" y="3" width="18" height="18" rx="2" fill="#fffdf6"/>
<path d="M7 9h10l-2.5-2.5" stroke="#0a3dff"/>
<path d="M17 15H7l2.5 2.5"/>`);

// 5. Wallet (hardware key, never holds your key)
save('wallet', `<rect x="3" y="5" width="18" height="14" rx="2" fill="#fffdf6"/>
<path d="M3 9h18"/>
<rect x="14" y="12" width="7" height="4" rx="1" fill="#0a3dff"/>
<circle cx="16.5" cy="14" r="0.7" fill="#fffdf6" stroke="none"/>`);

// 6. Safety / Check (pre-sign trap scanner)
save('safety', `<path d="M12 3l7.5 3v5.5c0 4.8-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.7-7.5-9.5V6L12 3z" fill="#fffdf6"/>
<path d="M8.8 12.2l2.2 2.2 4.5-4.5" stroke="#0a3dff" stroke-width="2"/>`);

// 7. Launchpad (token launch + fair curve)
save('launch', `<rect x="3" y="3" width="18" height="18" rx="2" fill="#fffdf6"/>
<path d="M6.5 17.5C10 17.5 12 14 13.5 10.5c1-2.2 2-3.5 4-4" stroke="#0a3dff" stroke-width="2"/>
<circle cx="17.5" cy="6.5" r="1.5" fill="#0a3dff" stroke="none"/>`);

// 8. Coins / Token Verdict
save('coins', `<circle cx="10" cy="13.5" r="5.5" fill="#fffdf6"/>
<circle cx="14.5" cy="10.5" r="5.5" fill="#0a3dff"/>
<path d="M12.5 10.5h4M14.5 8.5v4" stroke="#fffdf6" stroke-width="1.5"/>`);

// 9. Agents Folder
save('folder-agents', `<path d="M3 6.5a2 2 0 0 1 2-2h4.2l1.8 2H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5z" fill="#fffdf6"/>
<circle cx="9.5" cy="13.5" r="1.3" fill="#0a3dff" stroke="none"/>
<circle cx="14.5" cy="13.5" r="1.3" fill="#0a3dff" stroke="none"/>`);

// 10. x402 Protocol (micropayment gate)
save('x402', `<rect x="3" y="5" width="18" height="14" rx="2" fill="#fffdf6"/>
<path d="M7 9.5l3 5m0-5l-3 5" stroke="#0a3dff" stroke-width="1.8"/>
<path d="M13 10h4v2h-4v2.5h4"/>`);

// 11. MCP Server (tool bus node)
save('mcp', `<rect x="4" y="4" width="16" height="16" rx="2" fill="#fffdf6"/>
<circle cx="9" cy="12" r="2" fill="#0a3dff" stroke="none"/>
<circle cx="15" cy="8.5" r="1.5"/>
<circle cx="15" cy="15.5" r="1.5"/>
<path d="M11 11l2.5-1.7M11 13l2.5 1.7"/>`);

// 12. Verify (PQ / signature proof)
save('verify', `<rect x="4" y="3" width="16" height="18" rx="2" fill="#fffdf6"/>
<path d="M8 9h8M8 13h5"/>
<circle cx="15.5" cy="15.5" r="3" fill="#0a3dff" stroke="#fffdf6" stroke-width="1.2"/>`);

// 13. Chart / Analytics
save('chart', `<rect x="3" y="3" width="18" height="18" rx="2" fill="#fffdf6"/>
<path d="M6.5 16.5V7.5M6.5 16.5h11"/>
<path d="M8.5 14l3-3.5 2.5 2 3.5-4.5" stroke="#0a3dff" stroke-width="1.9"/>`);

// 14. Social / Specimen Post
save('social', `<rect x="3" y="4" width="18" height="14" rx="2" fill="#fffdf6"/>
<path d="M7 18l-2 3v-3"/>
<rect x="6.5" y="7.5" width="11" height="7" rx="1" fill="#0a3dff" stroke="none"/>
<path d="M9 11h6" stroke="#fffdf6" stroke-width="1.5"/>`);

// 15. Portfolio / Treasury Basket
save('portfolio', `<circle cx="12" cy="12" r="8.5" fill="#fffdf6"/>
<path d="M12 12V3.5A8.5 8.5 0 0 1 20.5 12H12z" fill="#0a3dff"/>
<path d="M12 12l6 6"/>`);

// 16. Terminal / CLI
save('terminal', `<rect x="3" y="4" width="18" height="16" rx="2" fill="#171b29"/>
<path d="M7 9.5l3 2.5-3 2.5" stroke="#0a3dff" stroke-width="2"/>
<path d="M12.5 14.5H17" stroke="#fffdf6" stroke-width="1.8"/>`);

console.log('Generated 16 one-ink prod-aligned desktop icons in assets/desktop/');
