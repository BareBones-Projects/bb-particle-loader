<div align="center">

![BareBones Particle Loader](assets/title.svg)

# BAREBONES PROJECTS® / PARTICLE LOADER

`CULTURE BY CONCEPT`

![Version](https://img.shields.io/badge/version-1.0.0--rc.1-white?style=flat-square)
![Runtime](https://img.shields.io/badge/runtime-vanilla_JS-white?style=flat-square)
![Playback](https://img.shields.io/badge/playback-single--play-white?style=flat-square)

**One formation. One final frame. No loop.**

[Quick start](#quick-start) · [Customize](#customize) · [Integration](#integration) · [QA](#qa)

</div>

## Overview
A dependency-free canvas loader that assembles a transparent SVG or PNG into white particles, then holds its final frame without scheduling more animation frames. The standalone preview is black; the canvas itself remains transparent.

## Quick start
Requires Node 22 and Python 3.

```bash
git clone https://github.com/BareBones-Projects/bb-particle-loader.git
cd bb-particle-loader
npm test
npm start
```

Open http://localhost:8000 or /demo.html for the interactive showcase. Private repository access is required. In GitHub, use Code → Codespaces to start the configured development container.

## Customize
![Logo replacement guide](docs/change-logo.svg)

Place a self-contained SVG or transparent PNG in assets/ and set the canvas attributes:

```html
<canvas data-logo="assets/skull.svg" data-duration="2800" data-resolution="128"></canvas>
<script src="src/pile.js"></script>
<script src="src/app.js"></script>
```

| Attribute | Default | Purpose |
|---|---|---|
| data-logo | assets/skull.svg in demo | Same-origin logo path |
| data-duration | 2800 | Duration in milliseconds |
| data-resolution | 128 | Mask maximum dimension, 16–512 |

The original skull vector remains unchanged. Alpha values at least 128 become white pixels. Fine details may be lost at lower resolutions.

## Integration
Multiple canvases initialize independently. Listen for the pilecomplete event to coordinate host UI. Reduced-motion users receive the final frame immediately. See [integration guide](docs/INTEGRATION.md) for HTML, React and UE5 browser-widget guidance.

## QA
```bash
npm test
npm install --no-save --package-lock=false @playwright/test@1.56.1
npx playwright install chromium
npm run test:browser
```
Hosted CI and local browser results must be verified before a stable release.

## Troubleshooting
If the preview is blank, update with git pull origin main and hard-refresh. Check browser console and canvas data-error for image decoding failures. Serve over HTTP rather than opening files directly.

## Project structure
See [file inventory](FOLDER-STRUCTURE.txt), [roadmap](docs/ROADMAP.md), and folder-level production notes.

## Credits and rights
Visual reference: https://codepen.io/jkantner/pen/mydjmxy. Independent implementation. No open-source license grant is implied.

© 2026 BareBones Projects®. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
