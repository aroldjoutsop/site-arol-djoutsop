# Blog d'Arol Djoutsop

Blog personnel d'Arol Djoutsop, ingénieur logiciel et IA au Cameroun.
En ligne : https://aroldjoutsop.github.io/site-arol-djoutsop/

Le site est construit avec **Jekyll** directement par GitHub Pages (branche `main`, dossier racine) :
chaque modification du dépôt met le blog à jour en une minute environ.

## Publier un article

1. Ouvrir l'espace de publication : https://aroldjoutsop.github.io/site-arol-djoutsop/admin/
2. Se connecter avec **Sign In Using Access Token** et un jeton GitHub « fine-grained »
   limité à ce dépôt, avec l'autorisation **Contents : Read and write**.
3. Cliquer sur **Articles**, puis sur **Nouveau**, remplir les champs et publier.

Les articles sont enregistrés dans `_posts/`, les images dans `assets/uploads/`.

## Organisation

| Dossier ou fichier | Contenu |
|---|---|
| `_posts/` | Les articles (Markdown) |
| `_data/site.yml` | Coordonnées, WhatsApp, réseaux sociaux |
| `_data/cats.yml` | Les catégories, leurs couleurs et descriptions |
| `_data/services.yml`, `_data/projets.yml` | Services et réalisations |
| `_data/nav.yml` | Le menu |
| `_layouts/`, `_includes/` | Les gabarits des pages |
| `assets/` | Styles, scripts, images |
| `admin/` | L'espace de publication |

## Tester sur son ordinateur

```
gem install jekyll jekyll-paginate kramdown-parser-gfm webrick
jekyll serve --baseurl /site-arol-djoutsop
```
