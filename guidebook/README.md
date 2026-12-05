# Quadra Interface Guidebook

![Five original Quadra illustrations lifting in sequence](assets/quadra-icons.gif)

Open [index.html](index.html) locally in a browser for the interactive gallery and table example. It runs without a build step. The asset library documents Quadra as a case study. The GIF renders five original Quadra illustrations.

## How the repositories fit together

**Interaction Craft** is the reusable guide. It owns the examples, interaction checks, and showcase exports. **Quadra** owns the product code and its visual system. The copied artwork in this guidebook is a snapshot for the case study. Product changes and canonical asset edits belong in [Quadra](https://github.com/madebyshun/quadra).

The showcase starts with the playable table example, then explains the element rules, and ends with the Quadra case study. This gives a reader a way to try a pattern before looking at the product assets.

## Visual library

| Set | Contents |
| --- | --- |
| [Elements](assets/elements/) | 12 original Quadra SVG illustrations, including the Treasury Basket allocation graphic, Markets, Wallet Signature, and Fee Flow. |
| [Desktop icons](assets/desktop/) | 6 redrawn guidebook glyphs on a 24-unit grid with consistent 1.75-unit strokes. |
| [Q-001](assets/q001/) | 6 views of the Quadra machine, projected from a shared chassis, with the front bezel and rear ports placed on their respective faces. |
| [Brand](assets/brand/) | Custom Quadra logotype in cobalt and warm paper, desktop mark, and computer-sky image. |

## Visual system

| Element | Recipe |
| --- | --- |
| Desktop | Cobalt wallpaper behind a warm-paper interface. Add texture to the wallpaper and keep interactive surfaces quiet. |
| Window | Thin dark border, hard 4 px offset shadow, gray title bar, warm paper body. Use a lighter title bar for inactive windows. |
| Icon | Draw a silhouette with visible front, side and top faces. Fill faces with different dot densities on one aligned grid, then add a sparse shadow. Keep the outline readable without the texture. |
| Data and labels | Use Inter for actions and descriptions, JetBrains Mono for tickers, amounts and coordinates, and Newsreader for editorial headlines. Keep button labels short. |
| Interaction colors | Warm gray `#ddd4c3` for hover, lavender `#e9e6ff` with a cobalt leading rule for selected, and a distinct cobalt outline for keyboard focus. |

### Before creating an element

Read [Quadra’s visual system](https://github.com/madebyshun/quadra/blob/main/docs/VISUAL_SYSTEM.md). Reuse an existing shape when it already represents the action. Check new work at its intended output size for consistent line weight, clipping, readable silhouette, and recognizable interaction states.

## Rebuild the behavior

| Surface | Behavior | Try it |
| --- | --- | --- |
| Finder-style folder | Icons and List present the same items. Select an item, show an Open action, and support Enter or double-click. | Select an item, switch views, and open the same item with a keyboard. |
| Window manager | Keep identity, geometry, stacking order, and minimized state per window. Bring a restored window to the front. | Minimize a filled window, open another, then restore the first and check its position and input. |
| Stocks table | Click any cell to open the row's detail. Keep a named button in the row for keyboard access. Render selected, hover and focus states separately. | Hover one ticker while another is selected, then open a ticker using Enter. |
| Price history | Tie each response to its ticker and range, label cached data, and distinguish an empty series from an upstream failure. | Change tickers during a slow request. Check that a late response cannot replace the current ticker. |
| Treasury Basket | Edit allocation in place, preserve the total when redistributing, and make quote loading and failure visible. | Change a weight by keyboard and confirm the sum. |
| Media Player | Keep the screen, transport and status in consistent positions. Enable controls only when the source supports them. | Open two files in two windows. Pause one and check the other keeps its position. |

## Regenerate the Q-001 views and logotype

From this folder, run `node render-identity.mjs`. The script writes six orthographic views and two SVG color variants of the custom lettering.

## Regenerate the GIF

Install Node.js and FFmpeg. From this folder, run:

```sh
npm install
node render.mjs /tmp/quadra-guidebook-frames
ffmpeg -framerate 16 -i /tmp/quadra-guidebook-frames/frame-%02d.png \
  -vf 'split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=none' \
  -loop 0 assets/quadra-icons.gif
```

The renderer reads the original element SVGs and adds motion in the frame composition. The SVG downloads remain unchanged.
