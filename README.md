# Averse

Sons de pluie, d'orage, de vent et de nature pour s'endormir. App web sans dépendance, à installer sur l'écran d'accueil d'un iPhone, utilisable hors ligne.

- `index.html`, `style.css`, `app.js` : l'application
- `sw.js` : garde l'app et les sons sur le téléphone
- `sounds/` : les sons

Après une modification, augmenter le numéro de `SHELL` dans `sw.js`. Si un son change, lui donner un nouveau nom de fichier.

Les sons viennent de Freesound (CC0 et CC BY) et du projet Moodist (Pixabay ou CC0). Les auteurs et les liens sont dans l'app, sous « Réglages et crédits ».

En ligne : https://mohandmak.github.io/averse-app/ (GitHub Pages, branche `gh-pages`). Pour publier une mise à jour : `git push origin main main:gh-pages`.
