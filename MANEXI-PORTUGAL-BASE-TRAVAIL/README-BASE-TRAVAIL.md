# MANEXI Portugal — Base de travail unique

Ce dossier devient la base unique du site. Ne travaille plus sur plusieurs ZIP différents.

## Structure

- `index.html` : page d'accueil
- `css/site.css` : styles globaux
- `js/site.js` : animations simples et interactions
- `assets/brand/` : logo officiel
- `assets/images/` : images locales à conserver
- `pages/` : pages internes
- `deploy/` : guides Cloudflare / Dominios.pt
- `robots.txt` et `sitemap.xml` : SEO technique

## Utilisation locale

Méthode simple : ouvrir `index.html` dans un navigateur.

Méthode recommandée :
1. Ouvrir le dossier dans Visual Studio Code.
2. Installer l'extension Live Server.
3. Cliquer sur `Go Live`.

## Mise en ligne

Le site est un site statique. Il peut être publié sur :
- Cloudflare Pages, recommandé, 0 €/mois ;
- Netlify ;
- hébergement Dominios.pt classique.

Pour Cloudflare Pages : déposer le contenu du dossier, ou connecter un dépôt GitHub.
Aucun build n'est nécessaire.

## Règle de travail

À partir de maintenant :
1. On modifie ce dossier uniquement.
2. Chaque nouvelle version remplace la précédente.
3. On évite les noms `final-v2-final`.
4. Les changements sont listés dans `SUIVI-MODIFICATIONS.md`.


## Modifier les photos

Toutes les photos du site sont maintenant stockées localement dans :

`assets/images/`

Pour changer une photo, remplace simplement le fichier correspondant en gardant le même nom.
Exemple : pour changer l'image de la section France → Portugal, remplace :

`assets/images/france-portugal-double-exposure.jpg`

par ta nouvelle image, avec exactement le même nom.

Un guide complet est disponible ici :

`assets/images/README-IMAGES.md`
