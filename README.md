# Entry tickets

A plain website of short games. There is nothing to install or build. GitHub Pages serves the `main` branch.

- `index.html` is the student home page. Students pick a class and get games for its current unit.
- `daily.html` sends a class to today’s game.
- `teacher.html` has the daily links and makes links for a class, unit and topics.
- `class-results.html` reads the results pictures a class turned in, or the ZIP file of them from Canvas, and shows scores and missed questions. It runs in the teacher’s browser and sends nothing. `shared/results.js` puts the results in each picture as text, and `shared/class-results.js` reads them.
- `check.html` looks for mistakes in the question bank. `node tools/check.js` does the same before a commit.
- `content/` holds the question bank, one text file per unit, with a folder for each class. [content/README.md](content/README.md) shows how to edit it.
- `games.js` is the list of games, and `games/` holds one page per game. [games/README.md](games/README.md) explains how a game works and how to add a game or a class.
- `tests/` holds the tests, which also run on GitHub after every change. See [tests/README.md](tests/README.md).
- `shared/` holds the site's style, the fonts, the results screen and the code that loads a unit.

## Move a class to its next unit
Change its number in `content/current-units.txt`. The home page and the daily links follow it.

## Daily links
`daily.html?class=us-history` opens a different game each school day, the same one for the whole class, with the next set of questions from the class's current unit. `shared/daily.js` picks the game and set by the date in Denver, and `shared/unit.js` cuts the set. Weekends keep Friday's ticket.

## AP review links
`daily.html?class=us-history&ticket=ap` (or `human-geography`) opens a new review ticket each school day, drawn from every unit up to the class's current one. `shared/exam.js` holds each unit's share of the AP exam and gives units their turns. Every fourth day opens AP Practice instead of AP Review.

## Extra time
A weekly code gives a student a longer clock. See "Extra time" in [games/README.md](games/README.md).

## Maps
Map Builder and Road Trip draw the maps in `shared/maps/`, made by `tools/build-maps.js` from US Census Bureau and Natural Earth outlines, both public domain. The regions and the places in them are in `tools/map-regions.js`. The earlier US maps are in `tools/history-maps.js`, each showing the end of its year. Borders on rivers and mountain crests are close, not exact, and the 1803 map uses the line with New Spain that was only settled in 1819.

Road Trip paints its map as the car drives (`games/road-map.js`). The ground color, plants and landmark of every state and country are in `shared/maps/scenery.js`: to change a place, edit its line in `STATES`, `COUNTRIES` or `OLD` at the bottom. Earlier US maps use older landmarks, such as a steamboat in place of the Gateway Arch.

## Sounds
The files in `shared/sounds` are made by `tools/make-sounds.py` from [SFX Kit by Wyzowl](https://github.com/wyzowl/sfx-kit), dedicated to the public domain under CC0. `shared/sound.js` plays them and adds the on and off button. Sounds start off. To have them start on, change `on = false` to `on = true` and `=== 'on'` to `!== 'off'` near the top of that file.

## Fonts
Passion One, Figtree, Alfa Slab One, Barlow and Overpass, all under the SIL Open Font License.

The Aa button on every page switches the site to OpenDyslexic, by Abelardo Gonzalez, under the Creative Commons Attribution 3.0 license, based on Bitstream Vera (version 2.001, unchanged). `shared/easy-font.js` swaps it in for each web font a page uses, so a new game gets it without any code as long as it loads its fonts with `@font-face` and loads `shared/unit.js`. Its letters are wider, so check a new game with the button on, on a phone.
