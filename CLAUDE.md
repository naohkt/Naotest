# Trattoria Luca Cinì · site web

Site vitrine d'un restaurant italien (Blue Tree, Phuket). Une seule page, en HTML/CSS/JS pur : **pas de framework, pas de build, pas de `npm install`**. Le client a validé ce design (version 2, « moderne ») : toute modification doit garder ce style.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Toute la structure de la page, section par section |
| `styles.css` | Tout le design : couleurs, typographie, mise en page, versions tablette et téléphone |
| `app.js` | Textes EN/RU, carte du menu, FAQ, et toutes les animations |
| `assets/` | Images (`.webp`), vidéos (`.mp4`, plus des versions `-m.mp4` plus légères pour téléphone), logos |
| `_headers` | Cache des fichiers sur Netlify |

Bibliothèques chargées depuis un CDN (jsDelivr), sans installation : **GSAP 3.12.5** + **ScrollTrigger** (animations au défilement) et **Lenis 1.1.13** (défilement fluide).

## Voir le site en local

Lancer un petit serveur depuis ce dossier, puis ouvrir http://localhost:8000 :

```
python -m http.server 8000
```

(ou `npx serve .`, ou l'extension « Live Server » de VS Code). Un double-clic sur `index.html` marche aussi en général, mais un serveur est plus fiable pour les vidéos.

## Où modifier quoi

- **Textes du site (anglais et russe)** : objet `T` en haut de `app.js` (`T.en` et `T.ru`). Dans le HTML, chaque texte porte un attribut `data-i="clé"` qui pointe vers cette clé. Le texte écrit dans le HTML n'est qu'une valeur de secours : **c'est `T` qui s'affiche**. Toujours modifier `en` ET `ru`, avec les mêmes clés.
  - `<em>…</em>` dans un texte = mot en italique serif coloré (le style « accent » du site).
  - `<br>` dans `h1` = retour à la ligne du grand titre d'accueil.
- **Carte du menu** : objet `M` en haut de `app.js`. Chaque plat : `[nom, sous-titre EN, sous-titre RU, description EN, description RU, prix, badges]`. Badges : `"s"` = Signature, `"v"` = Végétarien, `"vs"` = les deux, `""` = aucun. L'ordre des onglets est dans `ORDER`.
- **FAQ** : `T.en.faq` et `T.ru.faq` (liste de paires `[question, réponse]`).
- **Bandeau défilant** : `T.en.mq` et `T.ru.mq`.
- **Événements** : directement dans `index.html`, section `id="events"` (cartes `.wk` pour les rendez-vous hebdomadaires, `.ev` pour les dates). Pour chaque événement daté : le jour dans `.ev-date`, le texte via les clés `ev1…`/`ev2…`/`ev3…` dans `T`, l'affiche dans `data-zoom` et `<img>`, et le nom envoyé dans le message WhatsApp dans `data-m`.
- **Téléphone WhatsApp** : constante `WA` en haut de `app.js`. Tous les liens qui ont la classe `wa` reçoivent automatiquement le lien WhatsApp avec un message pré-rempli dans la bonne langue.
- **Horaires d'ouverture (badge « Ouvert / Fermé » en direct)** : fonction `status()` dans `app.js` (heure de Phuket, UTC+7 : lun-sam 10h-22h, dim 12h-22h). Si les horaires changent, mettre aussi à jour les textes `r_h1`, `r_h2`, `f_h`, `st_*` et le JSON-LD dans le `<head>`.
- **Couleurs, polices, arrondis** : variables en haut de `styles.css` (`:root`). Principales : `--bg` crème, `--ink` noir, `--wine` bordeaux, `--blush` rose poudré, `--gold` doré. Polices : **Inter Tight** (titres et texte) et **Cormorant Garamond italique** (mots en accent). Les deux gèrent le cyrillique : en cas de changement de police, vérifier que la nouvelle le gère aussi.

## Sections de la page (dans l'ordre)

1. **Hero** (`#hero`) : 3 vidéos qui s'enchaînent toutes les 5 s dans un cadre arrondi, avec des miniatures cliquables.
2. **Manifesto** (`#story`) : grand texte qui se colore mot par mot au défilement.
3. **Bento** (`.story`) : grille de cartes (photo, texte, chiffres animés).
4. **Cartes empilées** (`#pillars`) : Pasta / Pizza / Vino, chaque carte glisse sur la précédente. Les boutons `data-tab="pasta"` / `"pizza"` ouvrent directement l'onglet du menu.
5. **Menu** (`#menu`) : onglets verticaux qui restent visibles sur ordinateur, pastilles horizontales sur téléphone.
6. **Bandeau défilant**, puis **Événements** (`#events`) : posters agrandissables au clic.
7. **Galerie** (`#gallery`) : défilement horizontal épinglé sur ordinateur, glissement au doigt sur téléphone.
8. **Réservation** (`#visit`), **FAQ** (`#faq`), **pied de page**.

Plus : barre « Menu / Réserver » fixée en bas sur téléphone (`.mbar`), menu plein écran mobile (`.mnav`), curseur personnalisé et boutons magnétiques (souris uniquement).

## Animations (dans `app.js`)

- Tout ce qui est après `/* ===== MOTION ===== */` ne s'exécute que si GSAP est chargé **et** que l'utilisateur n'a pas activé « réduire les animations ». Sinon, le site reste complet et statique : ne pas casser ce comportement.
- `data-split` sur un titre = le titre apparaît mot par mot. `data-reveal` = l'élément apparaît en fondu vers le haut. `data-magnetic` = bouton aimanté. `data-cursor="Texte"` = le curseur affiche ce texte au survol.
- Après avoir changé la hauteur de la page en JS (contenu ajouté, menu changé…), appeler `ScrollTrigger.refresh()`.
- Ne pas animer de propriétés coûteuses (`filter`, `width`, `top`…) au défilement : rester sur `transform` et `opacity` pour garder la fluidité.

## Vérifications avant de livrer

- Tester à 3 largeurs : ordinateur (1440 px), tablette (820 px), téléphone (390 px). Aucun défilement horizontal parasite.
- Tester EN **et** RU (bouton dans la barre du haut).
- Console du navigateur sans erreur.

## À faire / points ouverts

- **Événements datés passés** (19, 21 et 25 novembre) : à remplacer par les prochains événements du client.
- **`<meta name="robots" content="noindex">`** dans `<head>` : à **supprimer** pour la mise en ligne définitive, sinon Google ne référence pas le site.
- `assets/logo-dark.png` (logo foncé pour fond clair) est fourni mais pas encore utilisé.

## Mise en ligne

Site statique : glisser le dossier sur Netlify (app.netlify.com → « Add new site » → « Deploy manually »), ou connecter le dépôt Git avec le dossier de publication `/` et aucune commande de build.
