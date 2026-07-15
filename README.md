# React FIFA Cards

Cartes joueurs façon FIFA, construites avec react-bootstrap : chaque
carte affiche le nom, l'équipe, la nationalité, le numéro de maillot,
l'âge et une illustration du joueur.

## Stack

React (Create React App) + react-bootstrap.

## Installation

```bash
npm install
npm start
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Structure

- `src/players.js` — données des joueurs (tableau d'objets).
- `src/Player.js` — composant carte, props déstructurées avec valeurs
  par défaut.
- `src/PlayersList.js` — importe `players.js` et `Player`, boucle sur
  les joueurs avec `.map()` et passe leurs données via le spread
  operator (`{...player}`).
- `src/App.js` — composant racine, affiche `PlayersList`.
