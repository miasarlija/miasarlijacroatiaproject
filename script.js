
const COMMONS = "https://commons.wikimedia.org/wiki/";
const src = name => /^https?:\/\//i.test(name)
  ? name
  : COMMONS + "Special:FilePath/" + encodeURIComponent(name) + "?width=900";

const page = name => /^https?:\/\//i.test(name)
  ? name
  : COMMONS + "File:" + encodeURIComponent(name.replace(/ /g, "_"));

const ERAS = [
  {
    nav: "Now",
    year: "NOW",
    title: "Croatia, now",
    line: "The outer shell. In the European Union since 2013; euro and Schengen since 2023.",
    map: "Republic of Croatia, today.",
    figs: [
      { file: "PeljesacBridgeCroatia.jpg",
        cap: "Pelješac Bridge from orbit, 28 July 2022. Copernicus Sentinel-2 / EU.",
        t: 15, l: 6, w: 17 },
      { file: "Pelješac bridge - Pelješki most - deck and cables 2021-07-21.jpg",
        cap: "Pelješac Bridge, deck and cables, 2021.",
        t: 54, l: 52, w: 15, over: true }
    ]
  },
  {
    nav: "1991",
    year: "1991–1995",
    title: "The Homeland War",
    line: "Independence declared on 25 June 1991. Vukovar. Dubrovnik. Operation Storm, August 1995.",
    map: "c. 1993. Hatched: territory outside government control (approximate).",
    figs: [
      { file: "Map 2 - Croatia - Battle of Vukovar, September-November 1991.jpg",
        cap: "Battle of Vukovar, September–November 1991. US Government map.",
        t: 13, l: 4, w: 20 },
      { file: "Dubrovnik Wartime Stradun.jpg",
        cap: "Stradun, Dubrovnik, in wartime.",
        t: 49, l: 14, w: 12, over: true },
      { file: "Hotel Grand - destroyed hotel in Kupari, Croatia.JPG",
        cap: "Hotel Grand, Kupari. Destroyed in 1991.",
        t: 31, l: 54, w: 13 }
    ]
  },
  {
    nav: "1945",
    year: "1945–1991",
    title: "Socialist Republic",
    line: "One of six republics of Yugoslavia.",
    map: "SR Croatia within the SFR Yugoslavia. Borders as today.",
    figs: [
      { file: "Haludovo Hotels Villa by architect Boris Magaš.jpg",
        cap: "Haludovo, island of Krk. Boris Magaš, 1969–1972.",
        t: 21, l: 7, w: 15 },
      { file: "Spomenik na Petrovoj gori 2010.jpg",
        cap: "Petrova Gora monument. Vojin Bakić, 1981. Photographed 2010.",
        t: 45, l: 55, w: 13, over: true }
    ]
  },
  {
    nav: "1527",
    year: "1527–1918",
    title: "Under the Habsburg crown",
    line: " Austria-Hungary, until 1918.",
    map: "c. 1900. Solid: Kingdom of Croatia-Slavonia. Dashed: Dalmatia and Istria, Austrian crown lands.",
    figs: [
      { file: "Map of the Kingdom of Croatia-Slavonia (1885).png",
        cap: "Kingdom of Croatia-Slavonia, c. 1885.",
        t: 12, l: 53, w: 14 },
      { file: "Banski dvori 2009.jpg",
        cap: "Banski dvori, Zagreb. Seat of the bans.",
        t: 44, l: 6, w: 17 }
    ]
  },
  {
    nav: "925",
    year: "925–1102",
    title: "The Kingdom",
    line: "Tomislav, first king, 925. Glagolitic on stone. Union with Hungary, 1102.",
    map: "10th–11th century. Approximate extent; its borders are disputed.",
    figs: [
      { file: "Bascanska ploca.jpg",
        cap: "Bašćanska tablet, c. 1100. Glagolitic script.",
        t: 17, l: 8, w: 18 },
      { file: "Crkva sv. Križa u Ninu 2010.jpg",
        cap: "Church of the Holy Cross, Nin, 9th century. Photo: Pudelek (Marcin Szala).",
        t: 50, l: 54, w: 12, over: true }
    ]
  },
  {
    nav: "VII",
    year: "VII",
    title: "Five brothers, two sisters",
    line: "Klukas, Lobel, Kosjenc, Muhlo, Hrvat and Tuga and Buga. So writes Constantine VII, c. 950.",
    map: "Arrival from the north, as the legend tells it.",
    figs: [
  {
    file: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Oton_Ivekovic%2C_Dolazak_Hrvata_na_Jadran.jpg",
    cap: "Oton Iveković, Arrival of the Croats.",
    t: 20,
    l: 15,
    w: 30
  }
]
      
    
  }
];

const LAST = ERAS.length - 1;

const SIL = "M100 10 C140 10 152 48 146 80 C141 102 129 106 136 121 C176 150 186 222 176 270 C168 306 136 316 100 316 C64 316 32 306 24 270 C14 222 24 150 64 121 C71 106 59 102 54 80 C48 48 60 10 100 10 Z";
const scaleOf = k => 1 - k * 0.1;
const tf = k => `translate(100 316) scale(${scaleOf(k)}) translate(-100 -316)`;

function body(k) {
  return `
    <path class="sil" d="${SIL}"/>
    <ellipse class="face" cx="100" cy="70" rx="26" ry="29"/>
    <text class="num" x="100" y="262">${String(k + 1).padStart(2, "0")}</text>`;
}

function dollSVG(level) {
  let ghosts = "";
  for (let k = 0; k < level; k++) {
    ghosts += `<path class="ghost${k === level - 1 ? " g-last" : ""}" d="${SIL}" transform="${tf(k)}"/>`;
  }
  const b = body(level);
  return `
  <svg viewBox="-10 0 220 330" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="ct"><rect x="-20" y="-20" width="240" height="194.2"/></clipPath>
      <clipPath id="cb"><rect x="-20" y="175.8" width="240" height="200"/></clipPath>
    </defs>
    ${ghosts}
    <g class="doll${level === LAST ? " last raw" : ""}" transform="${tf(level)}">
      <g class="g-anim">
        <g class="half bottom" clip-path="url(#cb)">${b}</g>
        <g class="half top" clip-path="url(#ct)">${b}</g>
      </g>
    </g>
  </svg>`;
}

const proj = ([lon, lat]) => [(lon - 13.3) * 100, (46.7 - lat) * 141];
const poly = pts => "M" + pts.map(p => proj(p).map(v => v.toFixed(1)).join(",")).join("L") + "Z";

const MAIN = [[13.50,45.49],[13.65,45.45],[13.90,45.47],[14.10,45.48],[14.32,45.48],[14.55,45.63],[14.70,45.53],[14.90,45.48],[15.17,45.43],[15.30,45.47],[15.35,45.62],[15.53,45.82],[15.68,45.86],[15.72,46.05],[15.62,46.18],[15.85,46.25],[16.10,46.38],[16.30,46.53],[16.60,46.47],[16.88,46.30],[17.25,46.10],[17.60,45.92],[17.90,45.80],[18.40,45.75],[18.70,45.90],[18.90,45.92],[18.95,45.75],[19.05,45.55],[19.00,45.38],[19.42,45.22],[19.30,45.18],[19.10,45.10],[19.05,44.88],[18.80,45.05],[18.40,45.10],[17.95,45.08],[17.55,45.12],[17.20,45.15],[16.95,45.24],[16.60,45.22],[16.35,45.00],[16.05,45.20],[15.80,45.20],[15.75,44.95],[15.95,44.70],[16.15,44.50],[16.35,44.20],[16.70,43.95],[17.05,43.75],[17.30,43.50],[17.55,43.30],[17.70,43.05],[17.58,42.96],[17.45,43.05],[17.20,43.25],[16.95,43.43],[16.45,43.52],[16.05,43.50],[15.95,43.60],[15.88,43.75],[15.55,43.92],[15.25,44.10],[15.10,44.30],[15.10,44.50],[14.95,44.75],[14.88,45.02],[14.62,45.22],[14.45,45.33],[14.30,45.30],[14.20,45.12],[14.05,44.95],[13.90,44.78],[13.80,44.95],[13.62,45.10],[13.55,45.30]];
const SOUTH = [[17.65,42.93],[17.85,42.82],[18.10,42.72],[18.30,42.60],[18.45,42.50],[18.53,42.42],[18.43,42.43],[18.25,42.55],[18.10,42.63],[17.90,42.70],[17.70,42.78],[17.45,42.83],[17.15,42.93],[17.02,43.02],[17.25,42.99],[17.50,42.93]];

const ISLANDS = [[14.62,45.07,18,10,-30],[14.40,44.78,5,42,15],[14.76,44.77,9,4,40],[15.05,44.47,30,4,40],[15.00,44.00,26,3,35],[15.20,44.06,18,3,35],[16.65,43.32,22,7,0],[16.75,43.15,36,4,-5],[16.15,43.05,9,5,0],[16.95,42.95,25,4,-5],[17.55,42.75,20,3,-18],[16.88,42.76,8,3,0],[16.30,43.38,10,3,0]];

const OCC_EAST  = [[18.62,45.88],[18.90,45.92],[18.95,45.75],[19.05,45.55],[19.00,45.38],[19.42,45.22],[19.30,45.18],[19.10,45.12],[18.95,45.22],[18.88,45.38],[18.78,45.52],[18.72,45.62]];
const OCC_WEST  = [[16.95,45.50],[17.30,45.55],[17.45,45.35],[17.25,45.15],[16.98,45.24]];
const OCC_SOUTH = [[15.55,45.45],[15.85,45.42],[16.28,45.44],[16.60,45.32],[16.95,45.24],[16.60,45.22],[16.35,45.00],[16.05,45.20],[15.80,45.20],[15.75,44.95],[15.95,44.70],[16.15,44.50],[16.35,44.20],[16.50,44.02],[16.20,43.85],[15.95,43.92],[15.70,44.05],[15.50,44.20],[15.35,44.40],[15.40,44.62],[15.30,44.80],[15.25,45.00],[15.40,45.20]];

const KINGDOM = [[14.15,45.30],[14.40,45.55],[15.00,45.75],[15.60,46.10],[16.20,46.40],[16.90,46.25],[17.60,45.95],[18.40,45.80],[19.00,45.60],[19.30,45.20],[18.80,45.05],[18.00,45.05],[17.40,44.95],[17.20,44.40],[17.30,43.80],[17.10,43.50],[16.70,43.45],[16.30,43.55],[15.95,43.65],[15.30,44.10],[15.05,44.50],[14.90,44.95],[14.45,45.30]];

const CRO_SLAV = [[14.45,45.33],[14.55,45.63],[14.70,45.53],[14.90,45.48],[15.17,45.43],[15.30,45.47],[15.35,45.62],[15.53,45.82],[15.68,45.86],[15.72,46.05],[15.62,46.18],[15.85,46.25],[16.10,46.38],[16.30,46.35],[16.60,46.25],[16.88,46.30],[17.25,46.10],[17.60,45.92],[17.90,45.80],[18.40,45.75],[18.80,45.65],[19.05,45.55],[19.20,45.45],[19.60,45.30],[20.00,45.15],[20.40,44.85],[19.90,44.85],[19.40,44.90],[19.05,44.88],[18.80,45.05],[18.40,45.10],[17.95,45.08],[17.55,45.12],[17.20,45.15],[16.95,45.24],[16.60,45.22],[16.35,45.00],[16.05,45.20],[15.80,45.20],[15.75,44.95],[15.95,44.70],[16.10,44.45],[15.95,44.25],[15.60,44.25],[15.45,44.30],[15.10,44.50],[14.95,44.75],[14.88,45.02],[14.62,45.22]];
const DALMATIA = [[15.45,44.28],[15.95,44.25],[16.30,44.10],[16.70,43.95],[17.05,43.75],[17.30,43.50],[17.55,43.30],[17.70,43.05],[17.85,42.82],[18.10,42.72],[18.45,42.50],[18.60,42.40],[18.75,42.30],[18.70,42.42],[18.53,42.42],[18.25,42.55],[18.10,42.63],[17.70,42.78],[17.45,42.95],[17.20,43.25],[16.95,43.43],[16.45,43.52],[16.05,43.50],[15.88,43.75],[15.55,43.92],[15.25,44.10]];
const ISTRIA = [[13.50,45.49],[13.90,45.47],[14.10,45.48],[14.32,45.48],[14.30,45.30],[14.20,45.12],[14.05,44.95],[13.90,44.78],[13.80,44.95],[13.62,45.10],[13.55,45.30]];

function islands(cls) {
  return ISLANDS.map(([lon, lat, rx, ry, r]) => {
    const [x, y] = proj([lon, lat]);
    return `<ellipse class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }).join("");
}
const croatia = cls => `<path class="${cls}" d="${poly(MAIN)}"/><path class="${cls}" d="${poly(SOUTH)}"/>` + islands(cls);

function mapSVG(level) {
  let layer = "";
  switch (level) {
    case 0: layer = croatia("m-solid"); break;
    case 1: layer = croatia("m-solid") +
              [OCC_EAST, OCC_WEST, OCC_SOUTH].map(p =>
                `<path class="m-paper" d="${poly(p)}"/><path class="m-hatch" d="${poly(p)}"/>`).join("");
            break;
    case 2: layer = croatia("m-dots"); break;
    case 3: layer = `<path class="m-solid" d="${poly(CRO_SLAV)}"/>
                     <path class="m-dash" d="${poly(DALMATIA)}"/>
                     <path class="m-dash" d="${poly(ISTRIA)}"/>`; break;
    case 4: layer = `<path class="m-solid" d="${poly(KINGDOM)}"/>`; break;
    case 5: {
      let dots = "";
      for (let k = 0; k < 7; k++) dots += `<circle class="m-dot" cx="${470 + k * 14}" cy="${k < 5 ? 18 : 34}" r="${k < 5 ? 3.4 : 2.8}"/>`;
      layer = `<path class="m-line" d="M520 48 C 500 140, 390 170, 275 232" marker-end="url(#ah)"/>` + dots;
      break;
    }
  }
  return `
  <svg viewBox="0 0 720 640" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic map">
    <defs>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#111" stroke-width="1.4"/>
      </pattern>
      <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="3.5" cy="3.5" r="1.25" fill="#111"/>
      </pattern>
      <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10" fill="none" stroke="#111" stroke-width="1.4"/>
      </marker>
    </defs>
    ${level === 0 ? "" : croatia("m-ghost")}
    ${layer}
  </svg>`;
}

const $ = s => document.querySelector(s);
const stage = $("#stage"), figs = $("#figs"), map = $("#map"), mapsvg = $("#mapsvg"),
      mapcap = $("#mapcap"), text = $("#text"), year = $("#year"), nav = $("#index");

let i = 0;
let busy = false;


function renderDoll(level) { stage.innerHTML = dollSVG(level); }

function showInfo(level) {
  const e = ERAS[level];

  year.textContent = e.year;
  $("#title").textContent = e.title;
  $("#line").textContent = e.line;

  const cue = [];
  if (level < LAST) cue.push(`<a data-go="next">open ↓</a>`);
  else cue.push(`<span>The smallest doll does not open.</span><br><br>`);
  if (level > 0) cue.push(`<a data-go="prev">↑ close</a>`);
  $("#cue").innerHTML = cue.join("");

  mapsvg.classList.remove("in");
  mapsvg.innerHTML = mapSVG(level);
  void mapsvg.offsetWidth;            
  mapsvg.classList.add("in");
  mapcap.innerHTML = `<b>Map</b>${e.map} Grey line: today's border.`;
  if (level === 0) mapcap.innerHTML = `<b>Map</b>${e.map}`;

  figs.innerHTML = e.figs.map((f, n) => `
    <figure class="${f.over ? "over" : ""}"
            style="--t:${f.t}vh; --l:${f.l}vw; --w:${f.w}vw; animation-delay:${0.25 + n * 0.18}s">
      <img src="${src(f.file)}" alt="${f.cap}" loading="eager" onerror="this.closest('figure').remove()">
      <figcaption><b>${level + 1}.${n + 1}</b>${f.cap}<a href="${page(f.file)}" target="_blank" rel="noopener">source ↗</a></figcaption>
    </figure>`).join("");

  [year, figs, map, text].forEach(el => el.classList.remove("out"));

  if (level < LAST) ERAS[level + 1].figs.forEach(f => { new Image().src = src(f.file); });
}

function hideInfo() { [year, figs, map, text].forEach(el => el.classList.add("out")); }

const EASE = "cubic-bezier(.6,0,.2,1)";
const done = a => a.finished.catch(() => {});

function openShell() {
  const top = stage.querySelector(".top"), bot = stage.querySelector(".bottom");
  return Promise.all([
    done(top.animate([
      { transform: "translateY(0) rotate(0deg)", opacity: 1 },
      { transform: "translateY(-70px) rotate(-3deg)", opacity: 1, offset: .35 },
      { transform: "translateY(-560px) rotate(-11deg)", opacity: 0 }
    ], { duration: 950, easing: EASE, fill: "forwards" })),
    done(bot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 250, fill: "forwards" }))
  ]);
}

function emerge() {
  const g = stage.querySelector(".g-anim"), gl = stage.querySelector(".g-last");
  if (gl) gl.animate([{ opacity: 0 }, { opacity: .5 }], { duration: 700, fill: "both" });
  return done(g.animate([
    { transform: "scale(.8)", opacity: 0 },
    { transform: "scale(1)", opacity: 1 }
  ], { duration: 900, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" }));
}

function shrink() {
  const g = stage.querySelector(".g-anim");
  return done(g.animate([
    { transform: "scale(1)", opacity: 1 },
    { transform: "scale(.82)", opacity: 0 }
  ], { duration: 380, easing: "ease-in", fill: "forwards" }));
}

function closeShell() {
  const top = stage.querySelector(".top"), bot = stage.querySelector(".bottom");
  return Promise.all([
    done(top.animate([
      { transform: "translateY(-560px) rotate(-11deg)", opacity: 0 },
      { transform: "translateY(0) rotate(0deg)", opacity: 1 }
    ], { duration: 900, easing: "cubic-bezier(.3,0,.15,1)", fill: "both" })),
    done(bot.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "both" }))
  ]);
}

async function go(n) {
  if (busy || n === i || n < 0 || n > LAST) return;
  busy = true;
  const forward = n > i;

  hideInfo();
  await (forward ? openShell() : shrink());

  i = n;
  renderDoll(i);
  await (forward ? emerge() : closeShell());

  showInfo(i);
  busy = false;
}

stage.addEventListener("click", e => { if (e.target.closest(".doll")) go(i + 1); });
nav.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(+b.dataset.k); });
text.addEventListener("click", e => {
  const a = e.target.closest("a[data-go]");
  if (a) go(a.dataset.go === "next" ? i + 1 : i - 1);
});
document.addEventListener("keydown", e => {
  if (["ArrowDown", "ArrowRight", " "].includes(e.key)) { e.preventDefault(); go(i + 1); }
  if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); go(i - 1); }
});

renderDoll(0);
showInfo(0);
