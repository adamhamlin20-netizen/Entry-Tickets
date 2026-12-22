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
    needs: { events: 6 }
  },
  {
    title: "Quick Check",
    about: "Answer up to eight quick questions and see why each answer is right.",
    minutes: 3,
    page: "games/quick-check.html",
    needs: { questions: 5 }
  },
  {
    title: "Four Corners",
    about: "Sort sixteen words into four hidden groups of four, then see what links them.",
    minutes: 5,
    page: "games/four-corners.html",
    needs: { puzzles: 1 }
  }
];
