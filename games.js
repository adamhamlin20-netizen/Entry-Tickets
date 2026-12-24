// THE LIST OF GAMES. The home page and the teacher page are drawn from this list.
// To add a game: put its page in the games folder, then copy one block below and change it.
//   needs: what the game can't run without. It shows up only for units that have enough.
//          Kinds are questions, terms, sorts, events, puzzles, sets, figures and people. See games/README.md.
// A skills game doesn't follow the unit. Leave out needs and give it these instead:
//   courses: ["us-history"]   the classes it is for. It shows under "Skills practice" for every unit.
//   daily: false              keeps it out of the daily ticket
//   options: what a teacher can set in the link maker. Each one adds &key=value to the game's link.
//     { key: "level", label: "Level", choices: [["", "A mix"], ["1", "Level 1"]] }        a menu, first one is the default
//     { key: "places", label: "Places", many: true, choices: [...] }                     checkboxes, joined with commas
//     choices can hold groups: { group: "Africa", items: [["west-africa", "West Africa"]] }
//     and can differ by class: { "us-history": [...], "human-geography": [...] }
// The daily ticket uses a new game without any other change. DAILY, at the bottom, says how it takes turns.
const GAMES = [
  {
    title: "Timeline Express",
    about: "Put each event where it goes in the train, then explain how two of them connect.",
    minutes: 5,
    page: "games/timeline-express.html",
    needs: { events: 7 },
  },
  {
    title: "Quick Check",
    about: "Answer up to eight quick questions and find out why each answer is right.",
    minutes: 4,
    page: "games/quick-check.html",
    needs: { questions: 5 },
  },
  {
    title: "Jump Start",
    about: "Answer questions to charge up your robot, then use that charge to jump across the rooftops.",
    minutes: 5,
    page: "games/jump-start.html",
    needs: { questions: 5 },
  },
  {
    title: "Sorting Office",
    about: "Read what’s on each package and drop it in the right bin.",
    minutes: 5,
    page: "games/sorting-office.html",
    needs: { sorts: 1 },
  },
  {
    title: "Stepping Stones",
    about: "Pick topics and answer questions to get the frog across the pond.",
    minutes: 5,
    page: "games/stepping-stones.html",
    needs: { questions: 8 },
  },
  {
    title: "Picnic Patrol",
    about: "Answer questions to earn sprinklers, slingshots and fans, then use them to keep the ants off the picnic.",
    minutes: 5,
    page: "games/picnic-patrol.html",
    needs: { questions: 8 },
  },
  {
    title: "Switchboard",
    about: "You’re the telephone operator. Connect each term to its meaning.",
    minutes: 4,
    page: "games/switchboard.html",
    needs: { terms: 5 },
  },
  {
    title: "Crack the Term",
    about: "Read the meaning, then spell the term to open the safe before the alarm goes off.",
    minutes: 5,
    page: "games/crack-the-term.html",
    needs: { terms: 5 },
  },
  {
    title: "Word Trail",
    about: "Find the term that goes with each clue by tracing its letters as they wind across a map.",
    minutes: 5,
    page: "games/word-trail.html",
    needs: { terms: 6 },
  },
  {
    title: "Skyline",
    about:
      "Decide if the next number is higher or lower. Get it right and the lights come on in a building as tall as the number.",
    minutes: 5,
    page: "games/skyline.html",
    needs: { figures: 2 },
  },
  {
    title: "Mystery Portrait",
    about: "Uncover a portrait one clue at a time and name the person before you run out of clues.",
    minutes: 5,
    page: "games/mystery-portrait.html",
    needs: { people: 4 },
  },
  {
    title: "Four Corners",
    about: "Sort sixteen words into four groups of four, then see what ties each group together.",
    minutes: 5,
    page: "games/four-corners.html",
    needs: { puzzles: 1 },
  },
  {
    title: "AP Practice",
    about: "Read a source, answer three questions about it, then write a short answer like you will on the AP exam.",
    minutes: 6,
    page: "games/ap-practice.html",
    needs: { sets: 1 },
  },
  {
    title: "Map Builder",
    about: "Drag states, countries, continents and oceans to where they go on a blank map.",
    minutes: 5,
    page: "games/map-builder.html",
    courses: ["us-history", "human-geography"],
    options: [
      {
        key: "places",
        label: "Places",
        many: true,
        hint: "Pick one or more. Leave them all unchecked for a mix.",
        choices: (window.MAP_CHOICES || {}).builder || {},
      },
    ],
  },
  {
    title: "Road Trip",
    about: "Drive across the map by picking a neighbor at every stop.",
    minutes: 4,
    page: "games/road-trip.html",
    courses: ["us-history", "human-geography"],
    options: [
      {
        key: "places",
        label: "Places",
        many: true,
        hint: "Pick one or more. Leave them all unchecked for a mix.",
        choices: (window.MAP_CHOICES || {}).road || {},
      },
    ],
  },
  {
    title: "AP Review",
    about: "Answer eight questions from all the units so far, then see what you should study first.",
    minutes: 5,
    page: "games/ap-review.html",
    courses: ["us-history", "human-geography"],
    daily: false,
    options: [
      {
        key: "units",
        label: "Units",
        many: true,
        hint: "Pick the units to review. Leave them all unchecked for every unit up to the one the class is on now.",
        choices: Object.fromEntries(COURSES.map(c => [c.id, c.units.map(u => [String(u.id), u.name])])),
      },
    ],
  },
  {
    title: "Corner Store",
    about: "Count money, pay exact prices and make change, just like at a real store.",
    minutes: 5,
    page: "games/corner-store.html",
    courses: ["personal-finance"],
    options: [
      {
        key: "level",
        label: "Level",
        choices: [
          ["", "Students choose"],
          ["1", "Level 1: under $10, coins labeled"],
          ["2", "Level 2: under $20"],
          ["3", "Level 3: up to $100"],
        ],
      },
      {
        key: "play",
        label: "Practice",
        choices: [
          ["", "A mix of all three"],
          ["count", "Counting money"],
          ["pay", "Paying exact amounts"],
          ["change", "Making change"],
        ],
      },
    ],
  },
  {
    title: "Make It to Payday",
    about: "Make four paychecks last. Pay your bills, handle a credit card and save for surprises.",
    minutes: 5,
    page: "games/make-it-to-payday.html",
    courses: ["personal-finance"],
  },
];

// How the daily ticket picks a game
const DAILY = {
  // The order games take turns in, so that ones with the same kind of question are apart. Games not listed go last.
  // Changing the order, or adding a game, changes which game the coming days get.
  order: [
    "timeline-express",
    "quick-check",
    "crack-the-term",
    "stepping-stones",
    "sorting-office",
    "word-trail",
    "picnic-patrol",
    "four-corners",
    "mystery-portrait",
    "jump-start",
    "switchboard",
    "skyline",
    "ap-practice",
  ],
  // How many of a kind a unit needs before its games come up. With fewer, the same ones would soon come around again.
  plenty: { puzzles: 3, events: 10, sets: 3, figures: 6, people: 18 },
};
