# Create Customize Wear IT by ac2m : site catalogue et personnalisation

Site statique (HTML, CSS, JavaScript) sans outil de compilation. Il se déploie tel quel sur GitHub Pages.

## Structure

```
index.html              Page unique : accueil, collection, grammage, fiche produit
css/style.css           Styles (couleurs de la charte ac2m en haut du fichier, dans :root)
js/data.js              Catalogue : produits, coloris, emplacements et techniques de marquage
js/app.js               Loupe, catalogue, configurateur et rendus de marquage
assets/logo-wearit.png        Logo Create Customize Wear IT by ac2m (en-tête, pied de page, visuel d'exemple)
assets/logo-wearit-blanc.png  Version blanche du logo (fonds sombres)
assets/favicon-wearit.png     Icône de l'onglet du navigateur
assets/photos/          Vos photos produits (cartes de la collection)
assets/maquettes/       Photos préparées pour l'aperçu de personnalisation
outils/preparer-photo.html   Outil qui formate vos photos pour le configurateur
```

## Tester en local

Vous pouvez ouvrir `index.html` en double-cliquant dessus. Pour un test au plus proche du site en ligne, vous pouvez aussi lancer un petit serveur dans le dossier du projet :

```bash
python3 -m http.server 8000
# puis ouvrez http://localhost:8000
```

Vous pouvez aussi utiliser l'extension « Live Server » de VS Code.

## Déployer sur GitHub Pages

1. Créez un dépôt sur GitHub, par exemple `ac2m-textile`.
2. Envoyez-y le contenu de ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Site ac2m Textile"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/ac2m-textile.git
   git push -u origin main
   ```
3. Sur GitHub, ouvrez **Settings > Pages**. Dans « Build and deployment », choisissez **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`, et enregistrez.
4. Après une à deux minutes, le site est en ligne à l'adresse `https://VOTRE-COMPTE.github.io/ac2m-textile/`.

Pour un nom de domaine à vous, par exemple `textile.ac2m-communication.fr`, renseignez-le dans **Settings > Pages > Custom domain**, puis créez chez votre hébergeur DNS un enregistrement CNAME qui pointe vers `VOTRE-COMPTE.github.io`.

## Ajouter vos vraies images (sans toucher au code)

Il y a deux sortes de photos. Dans les deux cas, il suffit de **bien nommer le fichier** et de le déposer dans le bon dossier : le site le détecte tout seul.

Le nom contient toujours la **référence du modèle** et le **code couleur**, que vous trouverez sur la fiche produit, à côté du nom du coloris (par exemple « Bleu marine, 134 »).

### 1. Photo vitrine (carte de la collection)

- **Le type de photo :** une belle photo du vêtement, portée ou mise en scène.
- **Le format :** JPG en portrait, environ 920 × 1060 px et moins de 300 Ko.
- **Le nom :** `<réf>-<code couleur>.jpg`, par exemple `asw001-134.jpg`.
- **Le dossier :** `assets/photos/`.

### 2. Photo du configurateur (le vêtement que l'on personnalise)

- **Le type de photo :** le vêtement à plat, bien de face (ou de dos), entier, sur fond uni.
- **La préparation :** passez-la dans l'outil `outils/preparer-photo.html`. Il détoure, cadre, vérifie la qualité et donne le bon nom, par exemple `asw001-134-face.webp`.
- **Le dossier :** `assets/maquettes/`.

Si un coloris a une photo du configurateur mais pas de photo vitrine, la carte de la collection affiche la photo du configurateur.

Après avoir déposé vos fichiers, faites **Commit & Sync** dans VS Code.

### Option avancée : outil de calage dans le site

Pour une photo qui ne suit pas le gabarit, ouvrez le site avec `?calage` à la fin de l'adresse. Vous pouvez alors importer la photo, déplacer les zones, puis copier la configuration à coller dans js/data.js.

## Modifier le catalogue

- **Produits et coloris :** tableau `products` dans `js/data.js`. La couleur hex d'un coloris sert aux pastilles et à l'illustration.
- **Techniques de marquage :** objet `placements`. Chaque technique est une ligne `[nom, famille, format, largeur mm, hauteur mm, couleurs max (0 = quadri), nom fournisseur]`. La famille (`emb`, `flex`, `transfer`, `print`, `dtg`, `t3d`, `emb3d`, `outline`, `patch`, `sequins`, `strass`, `doming`, `emboss`, `embossT`, `hf`, `dtg3d`, `embq`) détermine le rendu visuel.
- **Données de marquage par modèle :** aujourd'hui, tous les produits utilisent les emplacements de la fiche Bondi. Le site affiche la mention « à confirmer » sur les autres modèles. Quand vous aurez la fiche d'un modèle, ajoutez-lui un champ `placements` de même structure, par exemple `"placements": { "face": { "name": "Face", "techs": [ ... ] } }`. Le produit utilise alors ses propres techniques, et la mention disparaît. Les emplacements absents de ce champ restent repris de la fiche Bondi.
- **Couleurs de la charte :** variables en haut de `css/style.css` (`--kaki`, `--brun`, `--ink`…).

## À savoir

- **Polices :** les polices Bodoni Moda (titres, proche du logo) et Montserrat (textes, police de la charte ac2m) sont chargées depuis Google Fonts.
- **Données fournisseur :** les références et noms de modèles viennent du catalogue fournisseur (Aodaci). Pensez à les renommer si vous ne souhaitez pas les afficher publiquement.
- **Prix, stocks et envoi du devis :** le site n'affiche ni prix ni stock, tout est sur devis. Le bouton « Copier le récapitulatif » copie la demande dans le presse-papiers. Pour recevoir les demandes directement, vous pourrez brancher un service de formulaire (Formspree, Netlify Forms…) ou un lien `mailto:` vers votre adresse.
