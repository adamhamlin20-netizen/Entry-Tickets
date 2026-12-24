// Pictures for each unit, by file name in this folder. Quick Check shows all eight and hands out one per right answer.
// To change one, put another SVG in this folder and use its name here. Where the art comes from: README.md
window.ART_SETS = {
  "us-history-1": "sailboat world-map ear-of-corn horse compass canoe potato sheaf-of-rice",
  "us-history-2": "sailboat house-with-garden church anchor bell candle fish deer",
  "us-history-3": "scroll feather drum teapot bell classical-building coin star",
  "us-history-4": "factory locomotive gear thread books top-hat ballot-box-with-ballot canoe",
  "us-history-5": "snow-capped-mountain pick tent drum top-hat scroll military-medal ballot-box-with-ballot",
  "us-history-6": "locomotive factory cow light-bulb oil-drum thread hammer-and-pick sheaf-of-rice",
  "us-history-7": "automobile radio military-helmet newspaper film-projector airplane saxophone statue-of-liberty",
  "us-history-8": "television rocket guitar bus satellite telephone peace-symbol placard",
  "us-history-9":
    "desktop-computer mobile-phone floppy-disk globe-showing-americas satellite-antenna chart-increasing optical-disk newspaper",
  "human-geography-1":
    "world-map compass satellite globe-showing-americas magnifying-glass-tilted-left round-pushpin bar-chart straight-ruler",
  "human-geography-2":
    "houses baby-bottle luggage airplane busts-in-silhouette bar-chart passenger-ship globe-showing-europe-africa",
  "human-geography-3":
    "speech-balloon musical-notes steaming-bowl performing-arts books soccer-ball globe-showing-asia-australia artist-palette",
  "human-geography-4":
    "classical-building world-map ballot-box-with-ballot triangular-flag scroll shield brick balance-scale",
  "human-geography-5": "tractor sheaf-of-rice cow ear-of-corn seedling droplet hot-beverage banana",
  "human-geography-6": "cityscape bus houses office-building bullet-train bicycle building-construction deciduous-tree",
  "human-geography-7": "factory gear ship package delivery-truck robot chart-increasing laptop",
  "personal-finance-1": "brain light-bulb shopping-bags coin balance-scale bullseye hourglass-not-done credit-card",
  "personal-finance-2": "bank coin dollar-banknote credit-card mobile-phone receipt key locked",
  "personal-finance-3":
    "chart-increasing seedling money-bag bar-chart deciduous-tree coin hourglass-not-done office-building",
  "personal-finance-4": "credit-card automobile house-with-garden graduation-cap bank calendar receipt fountain-pen",
  "personal-finance-5": "credit-card bar-chart calendar magnifying-glass-tilted-left shield locked telephone envelope",
  "personal-finance-6": "graduation-cap books school backpack dollar-banknote pencil laptop memo",
  "personal-finance-7":
    "briefcase necktie laptop stethoscope wrench calendar identification-card rescue-workers-helmet",
  "personal-finance-8": "umbrella automobile house-with-garden hospital shield stethoscope fire-extinguisher ring-buoy",
  "personal-finance-9": "receipt pencil coin classical-building calendar money-bag briefcase balance-scale",
  "personal-finance-10":
    "shopping-cart house-with-garden fuel-pump coin calendar clipboard fork-and-knife-with-plate bar-chart",
  "personal-finance-11":
    "shopping-bags label magnifying-glass-tilted-left mobile-phone package receipt megaphone shopping-cart",
  // For a unit that isn't in this list
  any: "books light-bulb compass globe-showing-americas pencil trophy scroll glowing-star",
};

window.Art = {
  unit: (course, unit) => (ART_SETS[course + "-" + unit] || ART_SETS.any).split(" "),
  // Eight pictures from all over a course, for games that cover more than one unit
  course(course) {
    const own = Object.keys(ART_SETS)
        .filter(k => k.startsWith(course + "-"))
        .map(k => ART_SETS[k].split(" ")),
      sets = own.length ? own : [this.unit()],
      out = [];
    for (let i = 0; out.length < 8 && i < 8; i++)
      for (const s of sets) if (out.length < 8 && !out.includes(s[i])) out.push(s[i]);
    return out;
  },
  img: name => `<img src="art/${name}.svg" alt="" width="64" height="64">`,
  // For the opening screen
  shelf(names) {
    return `<div class="shelves" aria-hidden="true">${names.map(this.img).join("")}</div>`;
  },
  // Fills a case during play: a space for each of n questions, with a picture where log has a right answer.
  // fresh: the last answer has just been given, so its picture pops in and the next space isn't marked yet
  fill(box, names, n, log, fresh) {
    box.innerHTML = Array.from({ length: n }, (_, i) => {
      const a = log[i],
        last = i === log.length - 1;
      return a
        ? a.correct
          ? `<i class="got${fresh && last ? " new" : ""}">${this.img(names[i])}</i>`
          : '<i class="missed"></i>'
        : `<i class="${!fresh && i === log.length ? "now" : ""}"></i>`;
    }).join("");
  },
};
