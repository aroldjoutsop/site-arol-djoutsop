# Le blog d'Arol Djoutsop

Blog d'Arol Djoutsop, ingénieur logiciel et IA au Cameroun : sites web, applications mobiles, paiement Mobile Money, référencement SEO et GEO, déploiement et IA.

La mise en page reprend celle d'un blog existant (bandeau, en-tête en pilule, sujets populaires, grille d'articles, page d'article, pied de page en accordéon), avec le logo, le nom et les couleurs d'Arol (vert #206A35, orange #F34115). Les articles sont écrits pour ce blog.

Le site principal d'Arol : https://www.aroldjoutsop.tech/

## Contenu du dépôt

- À la racine : le blog prêt à publier (`index.html`, `articles/`, `style.css`, `fonts/`, `sites/arol/`). Il fonctionne tel quel avec GitHub Pages.
- `source/` : le projet Next.js qui génère le blog (basé sur ai-website-cloner-template).

## Publier avec GitHub Pages

Settings > Pages > Build and deployment > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Ajouter ou modifier un article

Les articles sont dans `source/src/components/sites/arol/content.ts` (tableau `articles`). Chaque article a un titre, une catégorie, une image ou une illustration, un résumé, une durée de lecture et un corps fait de paragraphes, de sous-titres (`{ h: "..." }`), de listes (`{ ul: [...] }`, `{ ol: [...] }`), d'encadrés (`{ tip: "..." }`) et de liens « Lire aussi » (`{ also: "slug" }`). Dans le texte, `**gras**` et `[lien](https://...)` sont reconnus.

```bash
cd source
npm install
npm run dev          # aperçu sur http://localhost:3000
npm run build        # génère out/
node scripts/export-artifact.mjs out ../nouveau-blog   # blog statique autonome
```

Copiez ensuite le contenu de `nouveau-blog/` à la racine du dépôt.
