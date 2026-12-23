// THE LIST OF GAMES. The home page and the teacher page are drawn from this list.
// To add a game: put its page in the games folder, then copy one block below and change it.
//   needs: what the game can't run without. It shows up only for units that have enough.
//          Kinds are questions, terms, sorts, events, puzzles and sets. See content/README.md.
// A skills game doesn't follow the unit. Leave out needs and give it these instead:
//   courses: ["us-history"]   the classes it is for. It shows under "Skills practice" for every unit.
//   daily: false              keeps it out of the daily ticket
//   options: what a teacher can set in the link maker. Each one adds &key=value to the game's link.
//     { key: "level", label: "Level", choices: [["", "A mix"], ["1", "Level 1"]] }        a menu, first one is the default
//     { key: "places", label: "Places", many: true, choices: [...] }                     checkboxes, joined with commas
//     choices can hold groups: { group: "Africa", items: [["west-africa", "West Africa"]] }
//     and can differ by class: { "us-history": [...], "human-geography": [...] }
const GAMES = [
  {
    title: "Timeline Express",
    about: "Use a crane to put each event in its place in the train, then explain how two of them connect.",
    minutes: 5,
    page: "games/timeline-express.html",
    needs: { events: 7 }
  },
  {
    title: "Quick Check",
    about: "Answer up to eight quick questions and see why each answer is right.",
    minutes: 4,
    page: "games/quick-check.html",
    needs: { questions: 5 }
  },
  {
    title: "Jump Start",
    about: "Answer questions to charge your robot, then spend the charge jumping across the rooftops.",
    minutes: 5,
    page: "games/jump-start.html",
    needs: { questions: 5 }
  },
  {
    title: "Sorting Office",
    about: "Read the example on each parcel and drop it into the right bin.",
    minutes: 5,
    page: "games/sorting-office.html",
    needs: { sorts: 1 }
  },
  {
    title: "Stepping Stones",
    about: "Pick topics and answer questions to get a frog across the river.",
    minutes: 5,
    page: "games/stepping-stones.html",
    needs: { questions: 8 }
  },
  {
    title: "Picnic Patrol",
    about: "Answer questions to earn sprinklers, slingshots and fans, then use them to keep the ants off the picnic.",
    minutes: 5,
    page: "games/picnic-patrol.html",
    needs: { questions: 8 }
  },
  {
    title: "Switchboard",
    about: "Play telephone operator and connect each term to its meaning.",
    minutes: 4,
    page: "games/switchboard.html",
    needs: { terms: 5 }
  },
  {
    title: "Crack the Term",
    about: "Read a meaning and spell the term to open the safe before the alarm goes off.",
    minutes: 5,
    page: "games/crack-the-term.html",
    needs: { terms: 5 }
  },
  {
    title: "Four Corners",
    about: "Sort sixteen words into four hidden groups of four, then see what links them.",
    minutes: 5,
    page: "games/four-corners.html",
    needs: { puzzles: 1 }
  },
  {
    title: "AP Practice",
    about: "Read a source, answer three questions about it, then write a short answer like the ones on the AP exam.",
    minutes: 6,
    page: "games/ap-practice.html",
    needs: { sets: 1 }
  },
  {
    title: "Map Builder",
    about: "Drag states, countries, continents and oceans to their places on a blank map.",
    minutes: 5,
    page: "games/map-builder.html",
    courses: ["us-history", "human-geography"],
    options: [{ key: "places", label: "Places", many: true, hint: "Pick one or more. Leave them all unchecked for a mix.", choices: (window.MAP_CHOICES || {}).builder || {} }]
  },
  {
    title: "Road Trip",
    about: "Drive across the map by naming a neighbor at every stop.",
    minutes: 4,
    page: "games/road-trip.html",
    courses: ["us-history", "human-geography"],
    options: [{ key: "places", label: "Places", many: true, hint: "Pick one or more. Leave them all unchecked for a mix.", choices: (window.MAP_CHOICES || {}).road || {} }]
  },
  {
    title: "AP Review",
    about: "Answer eight questions from every unit so far, then see what to study first.",
    minutes: 5,
    page: "games/ap-review.html",
    courses: ["us-history", "human-geography"],
    daily: false,
    options: [{ key: "units", label: "Units", many: true, hint: "Pick the units to review. Leave them all unchecked for every unit up to the one the class is on now.", choices: Object.fromEntries(COURSES.map(c => [c.id, c.units.map(u => [String(u.id), u.name])])) }]
  },
  {
    title: "Corner Store",
    about: "Count money, pay exact prices and make change at the register.",
    minutes: 5,
    page: "games/corner-store.html",
    courses: ["personal-finance"],
    options: [
      { key: "level", label: "Level", choices: [["", "Students choose"], ["1", "Level 1: under $10, coins labeled"], ["2", "Level 2: under $20"], ["3", "Level 3: up to $100"]] },
      { key: "play", label: "Practice", choices: [["", "A mix of all three"], ["count", "Counting money"], ["pay", "Paying exact amounts"], ["change", "Making change"]] }
    ]
  }
];
