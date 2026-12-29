# Shivam Soni — portfolio

Extract the archive before opening index.html. No build or package installation is needed. For HTTP testing, open a terminal inside the extracted folder, run `python -m http.server 8000`, and open http://localhost:8000. Upload the contents of this folder together, including vendor/, to your static host.

## Interaction checks

- Move or drag through the intro particles. Click or tap for a ripple, or press Space or Enter for a centered ripple. On the hero, move a pointer over your face or touch the portrait. Drags starting on either portrait reveal the photograph without scrolling. Lift and swipe outside the portrait to scroll. Pinch zoom remains available.
- Open Menu, use Tab to move through the links, and press Escape to dismiss it.
- In Journey, click or tap a numbered step. With a step focused, use left/right arrows, Home or End. Scroll backward to check the earlier illustrations.
- In Projects, choose any title to jump to it. Desktop uses horizontal scrolling and phones use vertical panels.
- Enable reduced motion before loading to get static portraits, expanded journey text and stacked projects.

## Editing

The HTML, CSS and animation logic are in index.html. The portrait uses photo.webp. If replacing it, update the matching data URI in portrait-data.js for direct file opening. Update og-image.png separately for link previews. The existing workers.dev address is retained in the page metadata, sitemap and robots file. Update those if moving hosts.

GSAP and ScrollTrigger 3.12.5 and Lenis 1.1.13 are bundled locally under vendor/. Keep their license notices. Google Fonts are optional and load asynchronously. Offline typography may differ.

## Motion changes

The intro now runs for roughly 6.4 seconds (5.2 seconds to form 100%, a 0.4 second pause and a 0.8 second exit) when assets are ready. Reduced motion and direct section links bypass the intro. The displayed percentage is a visual animation. The loader hands off only valid coordinates to the larger canvas. The budget is 10,000 particles on desktop and 4,800 on narrow screens at initial load. Render resolution is capped at about 2.8 million canvas pixels. On phones, swipe vertically once per Journey step. Use the numbered buttons for direct jumps. Swipe beyond either end to resume normal page scrolling. The desktop Lenis instance follows the 800px breakpoint.

## Particle continuity

The intro uses staggered, curved transitions between percentage milestones. White and violet loader dots use the original portrait sizes (desktop 1.2 and 1.5 CSS pixels, mobile 1.5 and 1.8). At the end the two canvases share the scattered coordinates.

After Journey the particles gather into a moving cluster. Entering Contact spreads them into the closing portrait. Scrolling back collects them again. A fine pointer uses a custom dot and ring once it moves. Phones skip the pointer cluster entirely. The Python and Software illustrations use irregular, stable particle positions on phones. Reduced motion retains the system cursor and static layout.

## Particle scrollbar

Keep rail.js and rail.css beside index.html when deploying. Drag or tap the right edge to scrub. The active section and percentage appear in the header while inspecting the rail. Select a section marker to jump there. Keyboard users can Tab to the rail and use Up, Down, Page Up, Page Down, Home and End. The native scrollbar remains available in forced-colors mode or if the JavaScript fails to initialize. The rail animation rests between interactions and respects reduced motion.

## Phone layout
On screens up to 600 CSS pixels wide and short touch landscapes up to 1000 × 500, the particle rail is disabled and dots are about 32% smaller. Native touch scrolling and the portrait gesture lock remain in place. Wider layouts retain the existing particle sizes and rail.

Phone layouts show the portrait only at the top. Contact has no portrait, particle cluster or portrait touch target on phones.
