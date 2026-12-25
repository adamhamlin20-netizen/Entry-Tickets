# How the games work

Each game is one page in this folder, listed in [`games.js`](../games.js). Questions come from the text files in [`content/`](../content/README.md).

## Add a game
1. Copy `quick-check.html`, the shortest one, and change it.
2. Add a block for it in `games.js`. The home page, teacher page and daily ticket all read that list.
3. Try it on a phone, sideways, and with the Aa font button on. Then have the robot play it: see [`tests/`](../tests/README.md).

## What a game gets

`shared/bank.js` turns a unit's text file into these lists. The right answer is always first in `options`, so mix them before showing them.

```js
questions: [{ topic: "6.6", prompt: "…", options: ["Right", "Wrong", "Wrong", "Wrong"], why: "…",
              source: { quote: "…", credit: "…" } }]            // or source: { image: "file.svg", alt: "…", credit: "…" }, or none
terms:     [{ topic: "6.6", term: "Monopoly", meaning: "…" }]
sorts:     [{ topic: "6.7", prompt: "…", groups: ["Workers", "Owners"], items: [{ text: "…", group: 0, why: "…" }] }]
events:    [{ topic: "6.2", year: 1869, event: "…", why: "…" }]
puzzles:   [{ topics: ["6.6", "6.7"], groups: [{ name: "…", words: ["", "", "", ""], why: "…" }] }]   // four groups
sets:      [{ topic: "6.12", source: {…}, questions: [/* three */], write: { prompt: "…", earns: ["", ""], example: "…" } }]
figures:   [{ topic: "4.6", name: "…", unit: "seats", when: "2020", value: "$#", credit: "…", think: "…",
              items: [{ name: "Texas", short: "TX", value: 38, why: "…" }], ask: { prompt, options, why } }]
people:    [{ topic: "6.11", name: "…", lived: "…", picture: "file.webp", clues: [/* five, hardest first */], why: "…" }]
```

A new kind of question needs one block in `KINDS` in `shared/bank.js`, one in `RULES` in `shared/bank-check.js`, and a size for the daily ticket in `SET` in `shared/unit.js`.

## How a game uses it
Load these before the game's own script:

```html
<script src="../content/courses.js"></script>
<script src="../shared/unit.js"></script>
<script src="../shared/results.js"></script>
```

Then start the game with:

```js
EntryTicket.loadUnit({ needs: { questions: 5 } }).then(unit => {
  unit.courseName;               // "US History", pass as subject to showResults
  unit.label;                    // "Period 6: 1865–1898", pass as topic to showResults
  const ten = unit.pick("questions", 10);   // up to 10, in random order, spread across topics
  // unit.questions, unit.terms, unit.sorts, unit.events and unit.puzzles hold everything in the link's unit and topics
});
```

- **Spiral review:** `unit.pick("questions", n)` and `unit.pick("terms", n)` take about a quarter of their items from units numbered before this one. Those items have `review` set to that unit's name. Show it beside the question, and pass `review: q.review` in the `questions` list for `showResults`. A game that picks for itself finds past items in `unit.review.questions` and `unit.review.terms`, and `unit.reviewShare(n, list)` says how many to use. Adding `&review=off` to a link turns review off.
- **Read aloud:** `loadUnit` adds a read aloud button to the page's `<header>`, so a game needs no code for it. It reads what is visible in `<main>`, or in an open `<dialog>`. Put answer buttons in an element with class `opts`, and once a question is answered disable them all and give the right one class `right`. Use `data-read=""` to skip an element, such as one that would give an answer away, and `data-read="words"` to say something else, such as a description of a map. Details: `shared/read-aloud.js`.
- **Sounds:** `loadUnit` also adds a button that turns sounds on. They start off. A game plays one with `EntryTicket.sound?.("right")` or `EntryTicket.sound?.("wrong")` when a student answers, and the results screen and `second-try.js` play their own. The other names, such as `tap`, `drop` and `whoosh`, are listed in `shared/sound.js`. Keep the `?.`, and never let a sound be the only sign that something happened.
- **Skills games** don't follow the unit. They call `loadUnit({ courses: ["us-history"] })`, which loads no questions and gives `course`, `courseName`, `homeLink`, `set` and `random`. Their links say `?class=us-history` in place of a unit. `games.js` explains how to list one and what a teacher can set. The daily ticket gives them every other Friday, so the other days stay on the unit.
- **Same for everyone:** `unit.random()` works like `Math.random()`, but on a daily ticket it gives every student the same numbers. A game that makes up its own problems must use only this for them.
- **Daily tickets:** `&set=12` in the address narrows every list, review included, to that numbered set, so a class gets the same small pool that day and new items next time. `loadUnit` does this, so a game needs nothing extra. `SET` in `shared/unit.js` holds the sizes: keep each at least as big as the most a game uses.
- `needs` says what the game can't run without. Give the same `needs` in the game's block in `games.js`, so the site offers the game only where there is enough.
- The page address holds the choice: `games/x.html?unit=us-history-6`, or `?unit=us-history-6&topics=6.2,6.3` for part of a unit.
- With no unit in the address, `loadUnit` shows a "Which class are you in?" screen and uses that class's current unit. With too few questions it explains that and links back. The game does nothing in either case.
- Any link with `data-home` is pointed back at the home page for the same unit.
- **Questions with a source** come only to a game that asks with `loadUnit({ sources: true })`. Then `unit.pick("questions", n)` mixes in up to 2, because they take longer to read. A game that picks for itself uses `unit.pickSources(n)`. To show one, load `../shared/source.js` and put `EntryTicket.sourceCard(question)` above the prompt. It is `null` when there is no source. Pass `source: q.source` in the `questions` list for `showResults`, which names the source beside the question.
- **AP Practice** stops its questions 3:00 after the start and the writing at 5:15.

- **Topics:** give each line of the results the question's `topic`, which `Kit.answer` does. Class results groups scores by it.

## Game length
No game may take a student longer than 5 to 6 minutes, results screen included, unless they have a code for extra time. Choose the number of items with that in mind, and have the game end early for a slow player, scoring only what they answered.

The clock pauses while read aloud is speaking, for up to 2 extra minutes in a game. So measure play time with `EntryTicket.played(startedAt)`, in milliseconds, not with `Date.now()`.

## Extra time
A student who types this week's code on a game's opening screen gets a longer clock, `SITE.extraTime` in `content/courses.js` times as long.

- Put `<more-time></more-time>` just above the start button. `Kit.intro` does this. `shared/extra-time.js` fills it in.
- Pass every time limit through `EntryTicket.limit(270)`, at the moment you check it. `Kit.clock` and the second try do this. It gives the same number back for everyone else.
- When the opening screen says how long the game is, write it as `<span data-seconds="270">${EntryTicket.clock(EntryTicket.limit(270))}</span>`, so it changes when a code is used.
- Never show or save in the results that a student had extra time.
- The codes: `shared/extra-time.txt` has a scrambled one for each week, made by `node tools/extra-time.js codes.txt`. Keep the readable list out of this repository. Anyone can read these files, and the check runs on the student's device, so a code stops casual sharing and nothing stronger.

## Keeping a student's place
If the page reloads during a game, the game carries on where it was and the clock keeps its start time. `EntryTicket.keep` in `shared/unit.js` does this. It saves to the browser tab only, never a student's name, and works without saving where a school blocks storage. A game left alone is erased after 30 minutes, results 30 minutes after the game ends, and downloaded results after 10 minutes. The times are `LEFT_ALONE` and `DOWNLOADED`.

- Games on `games/kit.js`: `t0 = EntryTicket.keep.begin()` when play starts, `Kit.save(state, t0)` after each answer, `Kit.clock.start(stop, t0)`, and `Kit.open(box, { intro, begin, resume })` in place of showing the opening screen. `state` must be plain data that `JSON.stringify` can copy. `Kit.finish` and `showResults` save the second try and the results themselves.
- Other games use `keep.begin()`, `keep.save({ t0, game })` and `keep.load()` directly. `games/four-corners.html` is an example.
- `keep.begin()` also counts how many times this device started the same game today. The results show it as the attempt number.
- Daily tickets have `&day=` in their address. The results show that day.

## Second try on missed questions
Every game gives one more try at what a student missed, and the results show the score on the first try and after the second.

- After a miss, say only that it was wrong. Don't show the right answer or the reason yet, or the second try is worth nothing.
- For multiple choice, `Kit.answer(question, whatTheyPicked)` makes the line for the results, second try included. Without Kit, load `../shared/second-try.js`, give each missed question a `retry` in the list for `showResults`, and pass the list through `EntryTicket.secondTry` first. The top of that file shows how. Games that use `games/kit.js` get this from `Kit.finish`.
- A game with its own second try sets `secondAnswer` and `secondCorrect` on the question instead.
- The second try stops 5 minutes 15 seconds after the game began, so end the first round by about 4:30.

## Add a class
1. Copy a block in `content/courses.js` to the **end** of the list and change it. The order of the list decides which game each class gets on a day, so adding one in the middle changes everyone's daily tickets.
2. Make a folder with the same name as its `id`, with one `unit-1.txt`, `unit-2.txt` and so on for each unit.
3. Add its line to `content/current-units.txt`.
4. If you like, draw its picture for the home page: `content/covers/<id>.svg`, 400 by 300. Pick eight pictures for each unit in `games/art/sets.js`. Without them the site uses the class's color and a general set.
5. Run `node tools/check.js`.
