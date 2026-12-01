# Arya Vansh portfolio

Static site: plain HTML, CSS and JavaScript. No build step, no framework.
Live: https://aryavansh-design.github.io/

## Files
- `index.html`: the page shell and every page (Home, About, 7 case studies) as `<template>` blocks
- `css/style.css`: design and layout. `css/motion.css`: animations. `css/fonts.css`: fonts
- `js/app.js`: page switching by URL hash, dark/light toggle (remembered), image viewer, scroll animations
- Images and fonts sit in the repo root. GitHub's web upload added a number in front of each file name (for example `100-42MKHXNL.jpg`), so those names are kept as they are, because `index.html` points to them.

## Edit
Change text inside the matching `<template id="t-...">` in `index.html`. Colours are the variables at the top of `css/style.css`.

## Host somewhere else
Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages). Open `index.html` directly to preview.
