# La frise d'histoire CM1-CM2 (histoire.wagramconseil.fr)

**Site en ligne : [histoire.wagramconseil.fr](https://histoire.wagramconseil.fr/)** · tous les jeux et simulateurs : [jeux.wagramconseil.fr/nos-jeux.html](https://jeux.wagramconseil.fr/nos-jeux.html) · [vote.wagramconseil.fr](https://vote.wagramconseil.fr/) · [frais.wagramconseil.fr](https://frais.wagramconseil.fr/) · [freelance.wagramconseil.fr](https://freelance.wagramconseil.fr/)

Site statique (GitHub Pages, branche `main` = production). Jeu : frise muette, dates, ordre, contrôle /20, erreurs, profils. Gratuit : le Moyen Âge ; frise complète 4,99 € (code FR-) ; Pass famille 19,99 € (code PA-).

| Je veux changer… | Fichier |
| --- | --- |
| Les repères (dates, événements, périodes, ce qui est gratuit) | `js/frise-data.js` |
| Les jeux | `js/frise.js` |
| Le prix affiché, l'offre, le code d'accès, les profils | `js/commun.js` (le même fichier existe dans wggaming/geographie : garder les deux identiques) |
| Les couleurs | `jeux.css` |
| Mentions légales, CGV | `legal.html` |

Paiement et codes : Worker Cloudflare `dictee-ia` (dépôt wggaming/dictee, actions `acheter_jeu`, `retour`, `verifier`). Le code est enregistré dans le navigateur, par site : un client du Pass le ressaisit une fois ici (« J'ai déjà un code »).
Statistiques : GoatCounter, chemins et événements préfixés `histoire`.
Tests : `node test/voix.test.js` (dates cohérentes avec la frise, texte lu par la voix : « avant Jésus-Christ », chiffres romains, intervalles), puis `python3 -m http.server 8081` et `node test/frise.mjs` (390 px).
