// THE LIST OF GAMES. The home page and the teacher page are drawn from this list.
// To add a game: put its page in the games folder, then copy one block below and change it.
//   needs: what the game can't run without. It shows up only for units that have enough.
//          Kinds are questions, terms, sorts and events. See content/README.md.
const GAMES = [
  {
    title: "Timeline Express",
    about: "Put events in order on the railroad line, then explain how two of them connect.",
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
    about: "Read the example on each parcel and send it to the right mail slot.",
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
  }
];
