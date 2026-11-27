# Trattoria Luca Cinì · site web

Site une page, statique (HTML/CSS/JS, sans build) : `index.html`, `styles.css`, `app.js`, `assets/`.

- Voir en local : `python -m http.server 8000` puis http://localhost:8000
- Textes EN/RU, menu et FAQ : en haut de `app.js`
- Design : variables en haut de `styles.css`
- Documentation complète (structure, où modifier quoi, points ouverts) : **`CLAUDE.md`**

Mise en ligne : glisser ce dossier sur Netlify (ou connecter le dépôt, dossier de publication `/`, pas de commande de build).
Avant la mise en ligne définitive : retirer `<meta name="robots" content="noindex">` dans `index.html`.
