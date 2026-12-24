# Anass Rjeb — Portfolio

[Consulter le portfolio](https://rjeb-anas.github.io/Portfolio/)

Étudiant en licence de cybersécurité à la FST de Fès, je présente mes projets, mon parcours et mes compétences. Le site donne accès aux applications [File Integrity Checker](https://fic.ct.ws/) et [Patrimoine](https://patrimoine.ct.ws/), à d’autres réalisations web et à quatre cours interactifs.

- [L’essentiel des réseaux](https://rjeb-anas.github.io/Reseaux-Essentiels/)
- [Hachage et chiffrement](https://rjeb-anas.github.io/Hachage-Chiffrement/)
- [SSH et Telnet](https://rjeb-anas.github.io/SSH-Telnet-Protocols/)
- [VLAN et protocole STP](https://rjeb-anas.github.io/STP-Protocol/)

## Développement

Avec Node.js 22 et npm, exécutez les commandes suivantes à la racine du dépôt.

```sh
npm ci
npm run dev
```

Ouvrez ensuite le chemin `/Portfolio/` sur le serveur affiché par Vite.

## Organisation

- `src/data/projects.js` contient les descriptions des projets et les liens vers les démonstrations et les dépôts.
- `src/data/profile.js` regroupe les liens professionnels et le CV. Les fichiers téléchargeables et les aperçus se trouvent dans `public/`.
- `src/components/Theme.jsx` permet de choisir un thème clair ou sombre. Le site suit le système jusqu’au premier choix manuel, ensuite il conserve le thème sous la clé `ar-theme`. Le script dans `index.html` applique le thème avant l’affichage.
- `src/components/Opening.jsx` et `src/motion.css` animent le monogramme AR. L’ouverture se termine automatiquement et peut être rejouée depuis le pied de page. Le site la désactive au chargement en cas de réduction des animations ou d’accès direct à une section.
- `src/components/Skills.jsx` associe un logo ou un pictogramme à chaque compétence. Les animations de `src/skills.css` se déclenchent à l’arrivée dans la zone visible et au survol. Elles respectent la préférence de réduction des animations.
- `src/components/Globe.jsx` projette les points terrestres sur un globe en SVG. Les arcs autour de Fès illustrent le thème des réseaux. Les rangées de points de `src/data/land.json` proviennent du fond de carte [Natural Earth](https://www.naturalearthdata.com/) au 1:50 000 000, distribué par [world-atlas](https://github.com/topojson/world-atlas). La licence figure dans `public/world-atlas-LICENSE.txt`.
- `src/components/Sculpture.jsx` charge Three.js à l’ouverture de la galerie. Des images WebP prennent le relais lorsque WebGL 2 est indisponible.
- Les polices Manrope, Newsreader et IBM Plex Mono sont hébergées avec le site.

## Vérification et publication

```sh
npm run lint
npm run build
npm run preview
```

À chaque mise à jour de `main`, GitHub Actions compile le site et publie le contenu de `dist/` sur la branche `gh-pages`.
