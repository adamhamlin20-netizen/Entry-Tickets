# The question bank

Every game takes its questions from here. There is one file per unit, named `<course>-<unit>.js`, such as `us-history-6.js`. Course ids are `us-history`, `human-geography` and `personal-finance`. Unit and topic numbers are listed in `courses.js`.

A unit file looks like this. Leave out any list the unit doesn't have.

```js
addUnit("us-history", 6, {
  questions: [
    // Multiple choice. Four options, and the RIGHT ANSWER IS FIRST. Games shuffle them.
    { topic: "6.6", prompt: "What is a trust?", options: ["Right", "Wrong", "Wrong", "Wrong"], why: "One or two sentences shown after answering." }
    // A question can have a source: a short quote, or a picture from content/sources. See "Sources" below.
    { topic: "6.13", prompt: "...", source: { quote: "The exact words...", credit: "Speaker, title, year" }, options: [...], why: "..." },
    { topic: "6.1", prompt: "...", source: { image: "us-railroad-miles.svg", alt: "What the picture shows", credit: "Who made it" }, options: [...], why: "..." }
  ],
  terms: [
    // The meaning must not contain the term. Terms are 4 to 24 letters, spaces, hyphens and apostrophes.
    { topic: "6.6", term: "Monopoly", meaning: "One company controls nearly all of an industry" }
  ],
  sorts: [
    // 2 or 3 groups and 6 to 10 items. "group" is the position in groups, counting from 0.
    { topic: "6.7", prompt: "Sort each action by who took it", groups: ["Workers", "Owners"],
      items: [{ text: "Went on strike", group: 0, why: "Short reason." }] }
  ],
  events: [
    // For timelines. Leave the date out of the event text.
    { topic: "6.2", year: 1869, event: "The transcontinental railroad is completed", why: "Short reason." }
  ],
  puzzles: [
    // Sixteen words in four hidden groups, easiest group first. Each word must fit only one group.
    // A puzzle can mix topics, so it has a topics list. A narrowed link uses it only if every topic is in the link.
    { topics: ["6.6", "6.7"], groups: [
      { name: "Labor unions and strikes", words: ["Four", "Short", "Words", "Here"], why: "Short reason." }
      // and three more groups
    ] }
  ]
});
```

## Rules
- `topic` (or `topics` for a puzzle) is required and must use that unit's topic numbers in `courses.js`.
- Text is plain text, with no HTML. Write for high school students reading on a phone: keep prompts under about 160 characters and options under about 80.
- Make the four options similar in length, so the right one doesn't stand out. Don't use "all of the above".
- Write original questions. Don't copy questions from AP or NGPF materials.
- Aim for 5 or more questions in each topic, because a teacher can narrow a link to a few topics.

## Sources
- Use only public domain or openly licensed material, or charts and maps you draw yourself from data you name. The `credit` says so. This repository is public.
- Check a quote word for word against a reliable copy. Mark anything left out with an ellipsis. Aim for under 300 characters.
- `alt` is read aloud and is all that some students get, so say everything needed to answer, without giving the answer away. The credit is on screen too, so it must not give the answer away either.
- Charts and maps are drawn by `tools/draw-sources.py`. Change them there. Sample money documents are drawn by `tools/draw-documents.py`. Keep photos and cartoons under about 250 KB.
- A game asks for these questions with `loadUnit({ sources: true })`. Then `unit.pick("questions", n)` mixes in up to 2, because they take longer to read. A game that picks for itself uses `unit.pickSources(n)`. Without `sources: true` a game never gets one.
- To show one, load `../shared/source.js` and put `EntryTicket.sourceCard(question)` above the prompt. It is `null` when there is no source. Pass `source: q.source` in the `questions` list for `showResults`, which names the source beside the question.

Before you commit, run `node tools/check.js`. It checks every file against these rules.

## AP practice sets
AP Practice (`games/ap-practice.html`) shows one source, three questions about it and a short answer that students check themselves. Its sets are in `content/ap/`, one file per unit with the same name as the unit file, so they can be edited apart from the rest. A unit's sets are used only when `courses.js` lists its number in that course's `sets`.

```js
addSets("us-history", 6, [{
  topic: "6.12",
  source: { quote: "...", credit: "..." },            // or an image, as in "Sources", or text for a situation you wrote yourself. A quote or text can run to 650 characters
  questions: [{ prompt: "...", options: ["Right", "Wrong", "Wrong", "Wrong"], why: "..." }],   // exactly three, in reading order
  write: {
    prompt: "Briefly explain ONE ...",
    earns: ["Names a specific ...", "Explains how ..."],   // the two things a student checks for, each starting with a verb
    example: "A sample answer of two or three sentences."
  }
}]);
```

Aim for at least three sets in a unit, or the daily ticket leaves the game out. The questions stop 3:00 after the start and the writing at 5:15.

## Figures
Skyline (`games/skyline.html`) asks if the next number is higher or lower. Its charts are in `content/figures/`, one file per unit with the same name as the unit file. A unit's charts are used only when `courses.js` lists its number in that course's `figures`.

```js
addFigures("human-geography", 4, [{
  topic: "4.6", name: "Seats in the US House, by state", unit: "seats", when: "after the 2020 census",   // when: "" for figures that belong to no year
  value: "$#",                                        // optional: how a number is written, with # for the number
  credit: "Who published the figures, and when",
  think: "The idea from the unit that helps a student work out the answers.",
  items: [{ name: "Texas", short: "TX", value: 38, why: "A reason, not only a fact." }],   // short is optional, for under the building. Put \u00ad where a long word may break: "Phila\u00addelphia"
  ask: { prompt: "What the chart shows, tied to the unit", options: ["Right", "Wrong", "Wrong", "Wrong"], why: "..." }
}]);
```

- A game uses three charts and five items from each. It never puts two items together that are less than 3% of the largest value apart, so give 7 or more items, spread out.
- Use figures from a source you can name, checked against it. Pick charts a student can reason about from the unit, not trivia.
- Keep the charts linear: buildings are drawn to scale. Aim for six charts in a unit, or the daily ticket leaves the game out.
- Figures with a year go out of date. `when` is on screen, so change both together.

## People
Mystery Portrait (`games/mystery-portrait.html`) gives one clue at a time about a person and uncovers a strip of their portrait with each one. Its people are in `content/people/`, one file per unit with the same name as the unit file. A unit's people are used only when `courses.js` lists its number in that course's `people`.

```js
addPeople("us-history", 6, [{
  topic: "6.11", name: "Jane Addams", lived: "1860–1935", picture: "jane-addams.webp",   // in content/people/portraits
  clues: ["Hardest clue", "...", "...", "...", "Easiest clue"],
  why: "One or two sentences on why the person matters in the unit."
}]);
```

- Clues start with a verb and have no period at the end, no name, and no "he" or "she". Order them from hardest to easiest. Together the five must fit only one person in the unit.
- Check every clue against a source.
- Portraits are 320 by 400 pixels with the eyes a little above the middle, and must be in the public domain. List where each one came from in `content/people/portraits/README.md`.
- A game uses four people with six names to pick from. Aim for 18 or more people in a unit, or the daily ticket leaves the game out.

## Game length
No game may take a student longer than 5 to 6 minutes, results screen included. Choose the number of items with that in mind, and have the game end early for a slow player, scoring only what they answered.

The clock pauses while read aloud is speaking, for up to 2 extra minutes in a game. So measure play time with `EntryTicket.played(startedAt)`, in milliseconds, not with `Date.now()`.

## Keeping a student's place
If the page reloads during a game, the game carries on where it was and the clock keeps its start time. `EntryTicket.keep` in `shared/unit.js` does this. It saves to the browser tab only, never a student's name, and works without saving where a school blocks storage.

- Games on `games/kit.js`: `t0 = EntryTicket.keep.begin()` when play starts, `Kit.save(state, t0)` after each answer, `Kit.clock.start(stop, t0)`, and `Kit.open(box, { intro, begin, resume })` in place of showing the opening screen. `state` must be plain data that `JSON.stringify` can copy. `Kit.finish` and `showResults` save the second try and the results themselves.
- Other games use `keep.begin()`, `keep.save({ t0, game })` and `keep.load()` directly. `games/four-corners.html` is an example.
- `keep.begin()` also counts how many times this device started the same game today. The results show it as the attempt number.
- Daily tickets have `&day=` in their address. The results show that day.

## Second try on missed questions
Every game gives one more try at what a student missed, and the results show the score on the first try and after the second.

- After a miss, say only that it was wrong. Don't show the right answer or the reason yet, or the second try is worth nothing.
- For multiple choice, load `../shared/second-try.js`, give each missed question a `retry` in the list for `showResults`, and pass the list through `EntryTicket.secondTry` first. The top of that file shows how. Games that use `games/kit.js` get this from `Kit.finish`.
- A game with its own second try sets `secondAnswer` and `secondCorrect` on the question instead.
- The second try stops 5 minutes 15 seconds after the game began, so end the first round by about 4:30.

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
