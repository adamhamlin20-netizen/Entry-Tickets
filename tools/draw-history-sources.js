// Draws the maps of the early United States in content/sources, from the shapes in shared/maps/us.js.
// Run: node tools/draw-history-sources.js
const fs = require("fs"),
  vm = require("vm"),
  path = require("path"),
  root = path.join(__dirname, "..");
const box = {};
box.window = box;
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(root, "shared/maps/us.js"), "utf8"), box);
const VIEWS = box.MAPS.us.views,
  W = 480,
  INK = "#191919",
  SOFT = "#595959",
  BLUE = "#257de0",
  ORANGE = "#f47230",
  GREEN = "#4c9a5a",
  SEA = "#dcebf3",
  LAND = "#efe9dc",
  EDGE = "#8a8273";
const T = (x, y, s, size, anchor = "start", fill = INK, weight = 400, extra = "") =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}" ${extra}>${String(s).replace(/&/g, "&amp;")}</text>`;
const HALO = 'paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"';
// groups: [color, legend, "place; place"]. labels: [x, y, text] in the map's own 975 by 610 grid. crop: [x, y, width, height] of that grid
function map(
  name,
  title,
  sub,
  view,
  groups,
  labels = [],
  { crop = [0, 0, 975, 610], size = 14, draw = () => "" } = {},
) {
  const [x0, y0, w, h] = crop,
    k = W / w,
    top = sub ? 68 : 44,
    P = VIEWS[view].places,
    on = {};
  let H = top + h * k;
  groups.forEach(([c, , list]) =>
    list.split("; ").forEach(n => {
      if (!P[n]) throw Error(name + ": no place called " + n);
      on[n] = c;
    }),
  );
  let o = `<clipPath id="f"><rect x="0" y="${top}" width="${W}" height="${(h * k).toFixed(1)}"/></clipPath><rect y="${top}" width="${W}" height="${(h * k).toFixed(1)}" fill="${SEA}"/><g clip-path="url(#f)"><g transform="translate(${(-x0 * k).toFixed(2)} ${(top - y0 * k).toFixed(2)}) scale(${k.toFixed(4)})" stroke-linejoin="round">`;
  // a little less detail, since the picture is small
  const thin = d => d.replace(/(\d+)\.\d/g, (m, a) => m);
  for (const [n, p] of Object.entries(P))
    o += `<path d="${thin(p.d)}" fill="${on[n] || LAND}" stroke="${on[n] ? "#fff" : EDGE}" stroke-width="${(on[n] ? 1.2 : 0.8) / k}"/>`;
  o +=
    `</g>${draw(([a, b]) => [(a - x0) * k, top + (b - y0) * k])}</g>` +
    T(20, 30, title, 19, "start", INK, 700) +
    (sub ? T(20, 54, sub, 15, "start", SOFT) : "");
  for (const [a, b, t, s] of labels) o += T((a - x0) * k, top + (b - y0) * k, t, s || size, "middle", INK, 600, HALO);
  for (const [c, l] of groups)
    if (l) {
      o += `<rect x="20" y="${(H + 12).toFixed(0)}" width="14" height="14" rx="3" fill="${c}"/>` + T(42, H + 24, l, 15);
      H += 24;
    }
  H = Math.round(H + (groups.some(g => g[1]) ? 14 : 0));
  fs.writeFileSync(
    path.join(root, "content/sources", name),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif"><rect width="${W}" height="${H}" fill="#fff"/>${o}</svg>\n`,
  );
}

// ---- US History Period 5
map(
  "us-growth.svg",
  "How the United States grew",
  "",
  "ygrowth",
  [[ORANGE, "", "Mexican Cession (1848)"]],
  [
    [745, 265, "US in 1783"],
    [470, 225, "Louisiana"],
    [470, 255, "Purchase, 1803"],
    [185, 95, "Oregon"],
    [185, 125, "Country, 1846"],
    [165, 300, "1848", 18],
    [440, 450, "Texas, 1845"],
    [775, 555, "Florida, 1819"],
    [215, 478, "Gadsden Purchase, 1853", 12],
  ],
);
const FREE =
    "Maine; New Hampshire; Vermont; Massachusetts; Rhode Island; Connecticut; New York; New Jersey; Pennsylvania; Ohio; Indiana; Illinois; Michigan; Wisconsin; Iowa; California",
  DEEP =
    "North Carolina; South Carolina; Georgia; Florida; Tennessee; Alabama; Mississippi; Louisiana; Arkansas; Texas; Virginia";
map(
  "compromise-of-1850.svg",
  "The United States after 1850",
  "",
  "y1850",
  [
    [BLUE, "Free states", FREE],
    [ORANGE, "Slave states", DEEP + "; Delaware; Maryland; Kentucky; Missouri"],
    [GREEN, "Settlers will decide on slavery", "Utah Territory; New Mexico Territory"],
  ],
  [
    [70, 265, "California"],
    [210, 265, "Utah"],
    [275, 395, "New Mexico"],
    [430, 470, "Texas"],
  ],
);
const NORTH = FREE + "; Minnesota; Oregon";
map("election-1860.svg", "The presidential election of 1860", "Who won each state", "y1861", [
  [BLUE, "Lincoln, Republican", NORTH],
  [
    ORANGE,
    "Breckinridge, southern Democrat",
    "North Carolina; South Carolina; Georgia; Florida; Alabama; Mississippi; Louisiana; Arkansas; Texas; Maryland; Delaware",
  ],
  [GREEN, "Bell, Constitutional Union", "Virginia; Kentucky; Tennessee"],
  ["#8a5cc4", "Douglas, northern Democrat", "Missouri"],
]);
map("union-confederacy-1861.svg", "The United States in 1861", "After the war began", "y1861", [
  [BLUE, "Free states in the Union", NORTH + "; Kansas"],
  [GREEN, "Slave states in the Union", "Missouri; Kentucky; Maryland; Delaware"],
  [ORANGE, "Confederate states", DEEP],
]);

// ---- US History Period 4
map(
  "louisiana-purchase.svg",
  "The Louisiana Purchase, 1803",
  "",
  "y1803",
  [
    [ORANGE, "", "Louisiana Purchase"],
    [
      BLUE,
      "US states",
      "New Hampshire; Vermont; Rhode Island; Connecticut; New York; New Jersey; Pennsylvania; Delaware; Maryland; North Carolina; South Carolina; Georgia; Kentucky; Tennessee; Ohio; Massachusetts; Virginia",
    ],
    [GREEN, "US territories", "Indiana Territory; Mississippi Territory"],
  ],
  [
    [430, 235, "Louisiana"],
    [430, 265, "Purchase"],
    [190, 420, "New Spain"],
    [130, 100, "Oregon Country"],
  ],
);
map(
  "missouri-compromise.svg",
  "The Missouri Compromise, 1820",
  "",
  "y1822",
  [
    [
      BLUE,
      "Free states",
      "Maine; New Hampshire; Vermont; Massachusetts; Rhode Island; Connecticut; New York; New Jersey; Pennsylvania; Ohio; Indiana; Illinois",
    ],
    [
      ORANGE,
      "Slave states",
      "Delaware; Maryland; Virginia; North Carolina; South Carolina; Georgia; Kentucky; Tennessee; Alabama; Mississippi; Louisiana; Missouri",
    ],
    [GREEN, "Territory closed to slavery", "Unorganized territory; Michigan Territory"],
    ["#d9a441", "Territory open to slavery", "Arkansas Territory; Florida Territory"],
  ],
  [
    [565, 320, "Missouri"],
    [925, 75, "Maine"],
    [230, 430, "Mexico"],
  ],
);
const arrow =
  at =>
  ([a, b]) => {
    const [x1, y1] = at(a),
      [x2, y2] = at(b),
      q = Math.atan2(y2 - y1, x2 - x1),
      p = d => `${(x2 - 13 * Math.cos(q + d)).toFixed(1)} ${(y2 - 13 * Math.sin(q + d)).toFixed(1)}`;
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${(x2 - 8 * Math.cos(q)).toFixed(1)} ${(y2 - 8 * Math.sin(q)).toFixed(1)}" stroke="${ORANGE}" stroke-width="4"/><path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${p(0.45)}L${p(-0.45)}Z" fill="${ORANGE}"/>`;
  };
map(
  "indian-removal.svg",
  "Indian removal in the 1830s",
  "",
  "y1822",
  [],
  [
    [418, 366, "Indian"],
    [418, 384, "Territory"],
    [745, 372, "Cherokee"],
    [712, 450, "Creek"],
    [628, 378, "Chickasaw"],
    [588, 470, "Choctaw"],
    [800, 520, "Seminole"],
  ],
  {
    crop: [340, 280, 520, 300],
    size: 15,
    draw: at =>
      [
        [
          [690, 385],
          [472, 352],
        ],
        [
          [668, 430],
          [474, 378],
        ],
        [
          [590, 392],
          [474, 365],
        ],
        [
          [585, 440],
          [474, 392],
        ],
        [
          [760, 520],
          [472, 406],
        ],
      ]
        .map(arrow(at))
        .join(""),
  },
);

// ---- US History Period 3
const ORIGINAL =
  "New Hampshire; Rhode Island; Connecticut; New York; New Jersey; Pennsylvania; Delaware; Maryland; North Carolina; South Carolina; Massachusetts; Virginia; Georgia; Vermont Republic";
map(
  "northwest-territory.svg",
  "The United States around 1790",
  "",
  "y1790",
  [
    [ORANGE, "Northwest Territory", "Northwest Territory"],
    [BLUE, "States", ORIGINAL],
  ],
  [],
  { crop: [520, 20, 455, 500] },
);
map(
  "proclamation-line.svg",
  "The Proclamation of 1763",
  "",
  "y1790",
  [],
  [
    [660, 250, "Reserved for"],
    [660, 272, "Native nations"],
    [850, 335, "Open to"],
    [850, 357, "colonists"],
  ],
  {
    crop: [520, 20, 455, 500],
    size: 16,
    draw: at =>
      `<path d="M${[
        [718, 470],
        [724, 402],
        [748, 365],
        [775, 320],
        [794, 285],
        [798, 245],
        [806, 205],
        [850, 178],
        [878, 125],
        [905, 98],
        [935, 88],
      ]
        .map(p =>
          at(p)
            .map(v => v.toFixed(1))
            .join(" "),
        )
        .join("L")}" fill="none" stroke="${ORANGE}" stroke-width="6" stroke-dasharray="14 7"/>`,
  },
);

// ---- US History Period 2
map(
  "colonial-regions.svg",
  "Regions of the British colonies",
  "Shown with the state borders of 1790",
  "y1790",
  [
    [BLUE, "New England", "Massachusetts; New Hampshire; Rhode Island; Connecticut; Vermont Republic"],
    [GREEN, "Middle colonies", "New York; New Jersey; Pennsylvania; Delaware"],
    [ORANGE, "Chesapeake and southern colonies", "Maryland; Virginia; North Carolina; South Carolina; Georgia"],
  ],
  [],
  { crop: [620, 20, 355, 470] },
);
