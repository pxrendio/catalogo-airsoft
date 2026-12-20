// ===================================================================
//  Catálogo de AirsoftZone → datos/airsoftzone.js
//  1) python3 herramientas/airsoftzone_descargar.py urls.txt azone.jsonl
//     (urls.txt = las /en/p/… de https://www.airsoftzone.com/en/sitemap.xml)
//  2) node herramientas/airsoftzone.js azone.jsonl
//  Saca solo datos (marca, modelo, categoría, ficha técnica, foto, precio).
//  La descripción se escribe sola en la web a partir de la ficha (ES y EN).
// ===================================================================
const fs = require("fs");
const path = require("path");

const ENTRADA = process.argv[2];
if (!ENTRADA) { console.error("Uso: node herramientas/airsoftzone.js azone.jsonl"); process.exit(1); }

const F = "Fusiles de asalto", S = "Subfusiles", D = "DMR y francotirador", P = "Pistolas", E = "Escopetas",
  L = "Lanzagranadas y granadas", C = "Cargadores", B = "Baterías y cargadores de batería", H = "Hop-up y cañones internos",
  I = "Piezas internas", O = "Miras y ópticas", T = "Linternas, láser y visión nocturna", PR = "Guantes y protecciones",
  GM = "Gafas y máscaras", CA = "Cascos", MF = "Mochilas, fundas y maletines", PI = "Pistoleras",
  CH = "Chalecos, cinturones y portacargadores", R = "Ropa y calzado", CM = "Comunicaciones", BG = "Bolas, gas y consumibles",
  HP = "HPA y adaptadores", HE = "Herramientas y mantenimiento", BO = "Bocachas, silenciadores y trazadoras", AC = "Otros accesorios";

const desc = (s) => String(s || "").replace(/&amp;/g, "&").trim();
// Migas de AirsoftZone → categoría de la web. null = fuera (no es airsoft).
function categoria(bc, nombre) {
  const t = bc.map(desc).join(" > ").toLowerCase(), n = nombre.toLowerCase();
  const tiene = (...xs) => xs.some((x) => t.includes(x));
  if (!t || tiene("airguns", "blank firing", "defense training")) return null;
  if (tiene("airsoft guns")) {
    if (tiene("grenade")) return L;
    if (tiene("pistol")) return P;
    if (tiene("shotgun")) return E;
    if (tiene("sniper", "dmr")) return D;
    if (tiene("smg")) return S;
    return F; // fusiles, ametralladoras y el resto de armas largas
  }
  if (tiene("magazine") && !tiene("pouch", "magazine parts", "magazine lips", "magpuller", "coupler") && !tiene("tuning")) return C;
  if (tiene("hpa")) return HP;
  if (tiene("power supply > electric", "battery packs", "airsoft batteries", "batteries and chargers")) return tiene("radio") ? CM : B;
  if (tiene("power supply", "ammo", "bbs", "gas or co2")) return BG;
  if (tiene("tuning")) {
    if (tiene("inner barrel", "hop up", "hopup", "hop-up", "bucking", "tensioner")) return H;
    if (tiene("maintenance", "care")) return HE;
    if (tiene("outer barrel") && /silencer|tracer/.test(n)) return BO;
    return I;
  }
  if (tiene("muzzle", "silencer", "tracer", "flashhider", "compensator")) return BO;
  if (tiene("aiming", "scope", "red dot", "magnifier", "sights", "lpvo", "observation", "thermal", "night vision", "dummy items > night")) return tiene("night vision", "thermal") ? T : O;
  if (tiene("lights", "laser", "ilumination", "flashlight", "rifle modules")) return T;
  if (tiene("holster")) return PI;
  if (tiene("eyewear", "goggle", "glasses", "masks", "rx-inserts", "anti-fog")) return GM;
  if (tiene("helmet")) return CA;
  if (tiene("plate carrier", "chest rig", "pouches", "belt", "drop leg", "cummerbund", "panels", "harness", "load bearing")) return CH;
  if (tiene("backpack", "carriers", "cases", "bags", "hydration", "gun safety")) return MF;
  if (tiene("radio", "headset", "ptt", "hearing")) return tiene("hearing") ? PR : CM;
  if (tiene("pads", "gloves", "protective")) return PR;
  if (tiene("clothing", "footwear", "headwear", "baselayer")) return R;
  if (tiene("tools", "knives", "maintenance", "chrony", "cleaning")) return HE;
  return AC;
}

function sistema(cat, bc, nombre, props) {
  if (![F, S, D, P, E, L].includes(cat)) return "";
  const t = (bc.join(" ") + " " + nombre + " " + (props["Drive type"] || "")).toLowerCase();
  if (/\bhpa\b/.test(t)) return "HPA";
  if (/\bco2\b/.test(t)) return "CO2";
  if (/\baep\b/.test(t)) return "AEP";
  if (/\bgbbr?\b|blowback/.test(t)) return "GBB";
  if (/\baeg\b|electric|s-aeg/.test(t)) return "AEG";
  if (/\bgnb\b|gas/.test(t)) return "Gas";
  if (/spring|springer|bolt action|pump action|lever action|muelle/.test(t)) return "Muelle";
  return "";
}

// Plataformas: solo las seguras (las amplias, como «aeg» o «rail-picatinny», enlazan miles de piezas)
function plataformas(cat, sis, nombre, props) {
  const r = new Set(), n = (nombre + " " + (props["Weapon model"] || "")).toLowerCase();
  const rail = (props["Rail system"] || "").toLowerCase();
  if (rail.includes("m-lok") || /m-?lok/.test(n)) r.add("mlok");
  if (rail.includes("keymod") || /keymod/.test(n)) r.add("keymod");
  if (rail.includes("picatinny") || rail.includes("20 mm") || rail.includes("20mm")) r.add("rail-picatinny");
  if (/14\s*mm\s*ccw|-14\s*mm|14mm-|14\s*mm\s*(counter|anti)/i.test(props["Barrel thread"] || "")) r.add("rosca-14ccw");
  const aeg = sis === "AEG" || /\baeg\b/.test(n);
  if (aeg && /\bm4\b|\bar-?15\b|\bm16\b|hk416|\b416\b|mk18|urgi|\bcar-?15\b|sr-?16|\bm733\b/.test(n)) r.add("m4-aeg");
  if (aeg && /\bak-?\d*|akm|aks|\bak\b/.test(n)) r.add("ak-aeg");
  if (aeg && /\bg36/.test(n)) r.add("g36-aeg");
  if (aeg && /\bmp5/.test(n)) r.add("mp5-aeg");
  if (/\bvsr|\bl96\b/.test(n) && !/aeg/.test(n)) r.add("vsr10");
  const gb = (props["Gearbox version"] || "").toUpperCase();
  if (/\bV2\b|VER\.?\s*2/.test(gb)) r.add("gearbox-v2");
  if (/\bV3\b|VER\.?\s*3/.test(gb)) r.add("gearbox-v3");
  if ([GM, CA].includes(cat)) r.add("cabeza");
  if ([CH, R, PR, CM, MF].includes(cat)) r.add("jugador");
  return [...r];
}

const num = (s) => { const m = String(s || "").replace(",", ".").match(/[\d.]+/); return m ? parseFloat(m[0]) : 0; };
function ficha(props, url, cat) {
  const f = {};
  const j = props["Joule"] || "";
  const fps = j.match(/(\d{2,3})\s*FPS/i);
  if (fps) f.fps = +fps[1]; else if (num(j)) f.julios = num(j);
  if (num(props["Magazine capacity"])) f.cargador = Math.round(num(props["Magazine capacity"]));
  const arma = [F, S, D, P, E, L].includes(cat);
  if (num(props["Weight"])) f.peso = Math.round(num(props["Weight"]) * 1000);
  if (arma && num(props["Length"])) f.longitud = Math.round(num(props["Length"]) * 10);
  if (num(props["Inner barrel length"])) f.canon = Math.round(num(props["Inner barrel length"]) * (/cm/.test(props["Inner barrel length"]) ? 10 : 1));
  if (props["Gearbox version"] && !/custom|none/i.test(props["Gearbox version"])) f.gearbox = props["Gearbox version"];
  if (props["Barrel thread"] && !/none/i.test(props["Barrel thread"])) f.rosca = props["Barrel thread"];
  if (props["Rail system"]) f.rail = props["Rail system"];
  if (props["Weapon model"]) f.arma = props["Weapon model"];
  if (props["Hopup"]) f.hopupAz = props["Hopup"];
  if (props["Plug"] && !/none/i.test(props["Plug"])) f.conector = props["Plug"];
  if (props["MOSFET"] && !/none/i.test(props["MOSFET"])) f.mosfet = props["MOSFET"];
  if (props["Battery Type"]) f.bateriaAz = props["Battery Type"];
  return Object.keys(f).length ? f : null;
}

// Productos de AirsoftZone que ya están en el catálogo con otro nombre: ruta de AirsoftZone → id de la web (se les suma la tienda)
const IGUALES = {
  "knight-s-armament-sr25-e2-apc-m-lok-s-aeg-108678": "g-g-sr25-s-e2-apc-m-lok",
  "cm16-raider-2.0-108229": "g-g-cm16-raider-2-0", "arp-9-3.0-128751": "g-g-arp-9", "trident-mk2-crb-110172": "krytac-trident-mk2-crb",
  "lck-12-109333": "lct-lck-12", "arp-556-107120": "g-g-arp-556", "cmf-16-e.t.u.-110545": "g-g-cmf-16", "l85a2-etu-127167": "g-g-l85a2-etu",
  "gmg42-105415": "g-g-gmg42", "prk9-e.t.u.-109927": "g-g-prk9", "pcc45-111238": "g-g-pcc45", "mxc9-119671": "g-g-mxc9",
  "m45x-s-108548": "ares-m45x-s", "gr25-spr-128724": "g-g-gr25-spr", "vsr-10-g-spec-sniper-rifle-103552": "tokyo-marui-vsr-10-g-spec",
  "aap01c-gbb-semi-auto-120109": "action-army-aap-01c", "gtp-9-gbb-109772": "g-g-gtp9", "reaper-qrb-plate-carrier-109567": "invader-gear-reaper-qrb"
};
const filas = [], vistos = new Set(), tipos = {};
let fuera = 0;
for (const l of fs.readFileSync(ENTRADA, "utf8").split("\n")) {
  if (!l.trim()) continue;
  const d = JSON.parse(l); if (d.error || !d.name) continue;
  const bc = d.bc || [], props = d.props || {};
  const cat = categoria(bc, d.name); if (!cat) { fuera++; continue; }
  let marca = desc(d.brand || "Varios").replace(/\s+/g, " ");
  let modelo = desc(d.name).replace(/\s+/g, " ");
  if (modelo.toLowerCase().startsWith(marca.toLowerCase() + " ")) modelo = modelo.slice(marca.length + 1);
  const ruta = d.url.replace("https://www.airsoftzone.com/en/p/", "").replace(/\/$/, "");
  if (vistos.has(ruta)) continue; vistos.add(ruta);
  const sis = sistema(cat, bc, d.name, props);
  const img = String(d.img || "").replace("https://res.cloudinary.com/tmh-trading-gmbh/image/private/", "").replace(/\?_a=AAFIKBs$/, "");
  const fi = ficha(props, d.url, cat);
  // [categoría (índice), marca, modelo, sistema, plataformas, ruta en AirsoftZone, precio, foto, ficha, hoja de AZ, disponible, id ya existente]
  filas.push([cat, marca, modelo, sis, plataformas(cat, sis, d.name, props), ruta, d.price || 0, img.startsWith("s--") ? img : "", fi, desc(bc[bc.length - 1] || ""), d.avail === "InStock" ? 1 : 0, ...(IGUALES[ruta] ? [IGUALES[ruta]] : [])]);
  tipos[cat] = (tipos[cat] || 0) + 1;
}
const CATS = [...new Set(filas.map((f) => f[0]))];
filas.forEach((f) => { f[0] = CATS.indexOf(f[0]); });
const salida = `// Generado por herramientas/airsoftzone.js el ${new Date().toISOString().slice(0, 10)} con el catálogo de AirsoftZone (colaboración, código AIRSOFTSP).
// No editar a mano: vuelve a ejecutar la herramienta.
window.AIRSOFTZONE = ${JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), cats: CATS, filas })};
`;
fs.writeFileSync(path.join(__dirname, "..", "datos", "airsoftzone.js"), salida);
console.log(`${filas.length} productos (${fuera} fuera por no ser airsoft)`, tipos, (salida.length / 1e6).toFixed(2) + " MB");
