# Notes for Claude

A plain website, with no build step. GitHub Pages serves `main`, so a merge is live a few minutes later. Read `README.md`, then `games/README.md` before changing a game and `content/README.md` before changing questions.

- Students are in high school. They never sign in, nothing costs money, and no game runs past 5 to 6 minutes.
- Links that are already shared must keep working: `daily.html?class=`, `&ticket=ap`, `games/*.html?unit=&topics=&review=&set=&day=`, `?class=`.
- `content/*/unit-*.txt` are edited by hand. Don't generate or reformat them, and keep their notes.
- The order of `COURSES`, the order in `DAILY` in `games.js`, `SITE.start`, and the number of questions in a unit all decide the coming daily tickets.
- Settings go in `content/courses.js` and `games.js`. Shared code goes in `shared/` or `games/kit.js`, not in a second copy.
- This repository is public. Keep names, private notes and copyrighted course documents out of it.
- Before a commit: `npm run format`, `npm test`, and `npm run play -- <game>` for each game you changed.
