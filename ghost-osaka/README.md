# GHOST OSAKA — redesign

Single-page redesign of ghostosaka.com. It has the same content as the live site in the same 6 languages (JA, EN, KO, PT, 简体, 繁體).

- `index.html`: the finished site, a single self-contained file. Open it in a browser.
- `src/`: the source files. Edit these, then run `python3 build.py` to regenerate `index.html`.
  - `src/i18n.js`: interface text in each language.
  - `src/data.js`: FAQ, ticket conditions and privacy policy in each language, taken from the live site.
  - `src/app.js`: interactions and animations (GSAP + ScrollTrigger, Lenis smooth scroll).
  - `src/style.css`: styles.

Photos and videos load from the club's existing media storage. "Checkout", "Reserve this table" and "Bottle menu" link to the live booking and ticket pages. The contact form opens the visitor's email app, addressed to info@ghostosaka.com.
