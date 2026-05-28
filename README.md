# Mech Equation Coach

A static iPhone-friendly mechanical engineering interview prep app with swipeable cards, worked examples, weak-card review, interview chains, and a hierarchical equation map.

## Use this fixed version first

Open `index.html` or `standalone.html`. Both are now self-contained: the CSS, JavaScript and all 130 cards are embedded directly in the file, so they do not depend on separate `app.js` / `cards.js` links to respond.

## Why the first link may have looked unresponsive

The previous `index.html` depended on nearby files such as `app.js`, `styles.css` and `cards.js`. Some file previewers, including in-app previews and some mobile file views, open the HTML file without serving the neighbouring files. In that case the page appears visually but does not respond because the JavaScript never loads. This version fixes that by embedding the app code directly in `index.html`.

## Best iPhone route

1. Upload the whole folder to GitHub Pages, Netlify, Cloudflare Pages, Vercel or another HTTPS static host.
2. Open the hosted URL in Safari on your iPhone.
3. Tap Share → Add to Home Screen.
4. Launch it from the icon.

## Quick local test

On desktop, double-click `index.html` or `standalone.html`.

On iPhone, save/open `standalone.html` in Safari where possible. Some document previewers disable JavaScript; if tapping the card does nothing, use Safari or a hosted URL.

## Controls

- Tap card: reveal answer
- Swipe right after reveal: knew it
- Swipe left after reveal: missed it
- Swipe up: reveal worked example
- Swipe down: reveal derivation trail
- Buttons: Missed / Shaky / Knew / Mastered

## Files

- `index.html` — self-contained app, recommended entry point
- `standalone.html` — identical self-contained fallback
- `cards.json` — card database for future editing
- `cards.js` — card database wrapped as JavaScript
- `app.js` / `styles.css` — original separated source files
- `manifest.webmanifest` / `service-worker.js` — PWA install/offline support when hosted over HTTPS
- `index-multifile.html` — previous multi-file entry point, kept for reference
