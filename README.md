# Entry tickets

A plain website of short games. There is nothing to install or build. GitHub Pages serves the `main` branch.

- `index.html` is the student home page. Students pick a class and get games for its current unit.
- `teacher.html` makes links for a class, unit and topics.
- `content/` holds the question bank, one file per unit. See [content/README.md](content/README.md).
- `games.js` is the list of games, and `games/` holds one page per game.
- `shared/` holds the site's style, the fonts, the results screen and the code that loads a unit.

## Move a class to its next unit
Change its number under `CURRENT_UNIT` at the top of `content/courses.js`.

## Add a game
1. Copy `games/quick-check.html` and change it. [content/README.md](content/README.md) shows how a game gets its questions.
2. Add a block for it in `games.js`.

## Fonts
Passion One, Figtree, Alfa Slab One, Barlow and Overpass, all under the SIL Open Font License.
