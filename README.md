# BAREBONES PROJECTS® | Particle Loader

![Documentation cover](assets/title.svg)

`CULTURE BY CONCEPT` · v1.0.0-rc.1

A dependency-free, transparent, white particle animation that assembles a logo once and holds its final frame. The default mark is the supplied BareBones skull. The source vector retains its original lime color; the canvas uses white.

## Run locally
Requires Node 22 and Python 3. Run `npm test`, then `npm start`. Open http://localhost:8000. The standalone preview now uses a pure black background automatically; the canvas remains transparent. No npm install is needed.

## GitHub Codespaces
In [bb-particle-loader](https://github.com/BareBones-Projects/bb-particle-loader), select Code > Codespaces > Create codespace on main. The devcontainer runs tests and starts the server; open forwarded port 8000. If the server is not running, execute `npm start`.

## Replace the logo
![Replacement instructions](docs/change-logo.svg)

1. Put a self-contained SVG or transparent PNG in `assets/` (avoid opaque backgrounds).
2. In `index.html`, change `data-logo="assets/skull.svg"` to the new relative path.
3. Reload the page. The mask is generated automatically from alpha at a configurable maximum dimension of 16–512 pixels (default 128). Aspect ratio is preserved; transparent holes remain empty. Fine edges are thresholded at alpha 128.
4. For timing set `data-duration` on the canvas; set `data-resolution` for detail. Default 2800 ms. No replay control or loop is included.

## Integration
Copy `src/pile.js` and `src/app.js`, the canvas markup and your logo into a same-origin web host. The engine exposes `mountPile(canvas, mask, options)` with `duration`, `seed`, `onComplete`, `reducedMotion` and optional scheduler. It mounts once per canvas and stops requesting frames when complete. For embedding, choose the host background independently. If the local preview is blank, run `git pull origin main` and hard-refresh with Ctrl+Shift+R. Reduced-motion users receive the final frame immediately.

## Showcase and browser QA
Open `/demo.html` for independent SVG/PNG loaders and local image upload. Run `npm install --no-save --package-lock=false @playwright/test@1.56.1`, `npx playwright install chromium`, then `npm run test:browser`. CI runs these checks. Release candidate pending hosted QA.

## Project maintenance
See [folder structure](FOLDER-STRUCTURE.txt), [roadmap](docs/ROADMAP.md) and folder-level production notes. Run tests before opening a PR. Update folder notes and the tree with each PR. Codespaces and hosted CI require an actual GitHub repository; this package does not create one automatically.

## Credits and rights
Visual effect reference: https://codepen.io/jkantner/pen/mydjmxy. Independent implementation; no original sprite or source copied. No open-source license grant is implied.

© 2026 BareBones Projects®. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
