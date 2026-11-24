# Trattoria Luca Cinì · website

Static one-page site (no build step): `index.html`, `styles.css`, `app.js`, `assets/`.

- Smooth scroll (Lenis) + scroll animations (GSAP ScrollTrigger), loaded from jsDelivr.
- EN / RU, live open/closed status (Phuket time), WhatsApp booking links.
- Menu, translations and FAQ data live at the top of `app.js`.
- Respects "reduce motion" and still works if the animation scripts fail to load.

Deploy: drag this folder onto Netlify, or connect the repo with publish directory `/`.
Note: `<meta name="robots" content="noindex">` is kept from the preview; remove it for the live site.
