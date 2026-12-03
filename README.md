# Shivam Soni - Portfolio

Static site: HTML + CSS + JS (GSAP, ScrollTrigger, Lenis from CDN). No build step.

## Run locally
The dotted portrait reads photo.webp through a canvas, which browsers block on file://. If that happens (or photo.webp fails to load)
the page automatically falls back to portrait-data.js, an inline copy of the same photo, so the portrait still renders.
Serving the folder is still the recommended way to run it (internet needed for fonts and CDN libraries):

    cd portfolio
    python3 -m http.server 8000     # Windows: python -m http.server 8000

Open http://localhost:8000
(or: npx serve .   /   VS Code "Live Server")

## Deploy
Vercel / Netlify / GitHub Pages: upload the folder as is.
Replace YOUR-DOMAIN.com in robots.txt and sitemap.xml.

## Edit
- Text and projects: index.html
- Photo: replace photo.webp (transparent-background PNG/WebP works best)
- Resume button ("Request Resume"): currently opens an email with a resume-request subject; point its href to a hosted resume.pdf when you have one
- Journey visuals (phases 3-6): the `s2`..`s5` draw functions and `OV` overlays in the particle-engine section of index.html
- Intro loader (particle-generated 0-100%): the `#ld` markup and its inline script near the top of <body>. The number is never text: each value is
  rasterised once on a hidden canvas (cached) to get target coordinates, and ~5k particles (white / violet / purple) are attracted to those points.
  Timing constants at the top of the script: `DUR` (0 -> 100, 5200 ms), `HOLD` (stable 100%, 400 ms), `EXIT` (fade into the hero, 800 ms), `GRACE`
  (max extra wait if the site is not ready, 500 ms). `PK` is the simulated progress curve, `AP` how strongly particles gather at each percent.
  Progress is simulated, never real network progress. It runs once per page load and is removed from the DOM afterwards.
  The main script waits for it via `window.__intro`. With reduced motion the loader is a short ~2 s fade with no particle travel.
- Particle scatter: `SCAT` (in the particle-engine section) multiplies how far particles scatter (2 = twice the original reach). Scattered targets are
  reflected back into the screen so nothing is lost off-screen. The journey stages and the contact portrait scatter and re-assemble on each change (`BURST` ms).
- Journey entry sync: one GSAP timeline (`jin`) fades/moves the particle illustration (`J.v`), the text block and the six-step bar together, toggled by a single
  ScrollTrigger placed where the particle engine switches to the journey. Stage switches happen at the middle of the text cross-fade.
- Closing section: `#contact` + `<footer>` are exactly one screen tall on desktop/tablet so the whole section is visible at the bottom of the page;
  sizes and gaps scale with viewport height (see the `max-height:760px` rule for short laptop windows).
- portrait-data.js: fallback copy of photo.webp as a data: URI. If you replace photo.webp, regenerate it (base64 of the new file) or delete it.
