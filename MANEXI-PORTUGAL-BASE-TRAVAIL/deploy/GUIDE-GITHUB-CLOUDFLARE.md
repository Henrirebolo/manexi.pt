# Déploiement recommandé — GitHub + Cloudflare Pages + Dominios.pt

1. Créer un dépôt GitHub privé ou public : `manexi-portugal`.
2. Déposer tout le contenu de ce dossier dans le dépôt.
3. Dans Cloudflare Pages : Create project > Connect to Git.
4. Framework preset : None / Static HTML.
5. Build command : laisser vide.
6. Output directory : `/` ou racine du projet.
7. Ajouter le domaine acheté chez Dominios.pt dans Cloudflare Pages > Custom domains.
8. Chez Dominios.pt, remplacer les DNS du domaine par ceux fournis par Cloudflare, ou créer les entrées CNAME/A demandées.
9. Attendre la propagation DNS.
10. Tester HTTPS, formulaire, pages services et sitemap.

Formulaires : ce projet est prêt pour Netlify Forms. Sur Cloudflare, utiliser Formspree, Tally, Basin, Resend ou Cloudflare Workers.
