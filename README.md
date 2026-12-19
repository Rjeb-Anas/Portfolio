# Anass Rjeb — Portfolio

[Consulter le portfolio](https://rjeb-anas.github.io/Portfolio/)

Étudiant en licence de cybersécurité à la FST de Fès, je présente ici mes projets, mes compétences et mon parcours. Le site réunit notamment un outil de vérification d’intégrité par SHA-256, un simulateur VLAN et STP et une plateforme dédiée au patrimoine.

## Développement

Le site utilise React et Vite. Les polices Geist et les illustrations sont servies avec le site.

Avec Node.js 22 et npm, depuis la racine du dépôt, lancez les commandes suivantes.

```sh
npm ci
npm run dev
```

## Organisation

- `src/components/` contient la navigation, l’illustration et les sections du portfolio.
- `src/data/projects.js` regroupe les projets, les liens de démonstration et les dépôts.
- `src/data/profile.js` contient les liens professionnels et celui du CV.
- `src/index.css` définit les styles et la navigation mobile.
- `src/motion.css` et `src/useMotion.js` gèrent les animations, les interactions au survol et la pause du bouclier hors écran. Le site respecte la préférence système de réduction des animations.
- `public/` contient le CV, les aperçus des projets et l’attestation Cisco complète avec son aperçu et son PDF original.

## Publication

```sh
npm run lint
npm run build
npm run preview
```

Le site utilise le chemin `/Portfolio/`. À chaque mise à jour de `main`, GitHub Actions compile le site et publie le contenu de `dist/` sur la branche `gh-pages`.
