# Site d'Arol Djoutsop

Site vitrine d'Arol Djoutsop, développeur web, mobile et IA au Cameroun.

La mise en page s'inspire de la structure d'un blog (bandeau, en-tête en pilule, domaines populaires, grille de cartes, pied de page en accordéon), avec le logo, les couleurs (vert #206A35, orange #F34115), les textes, les services et les projets d'Arol.

## Contenu du dépôt

- À la racine : le site prêt à publier (`index.html`, `style.css`, `fonts/`, `sites/arol/`). Il fonctionne tel quel avec GitHub Pages.
- `source/` : le projet Next.js qui génère le site (basé sur ai-website-cloner-template).

## Publier avec GitHub Pages

Settings > Pages > Build and deployment > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Modifier le site

```bash
cd source
npm install
npm run dev          # aperçu sur http://localhost:3000
npm run build        # génère out/
node scripts/export-artifact.mjs out ../nouveau-site   # site statique autonome
```

Les textes, projets et services sont dans `source/src/components/sites/arol/content.ts`.
