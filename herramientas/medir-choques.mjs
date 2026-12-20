// Mide qué piezas se pisan entre sí (se funden) con la geometría real de los modelos, sobre el fusil de serie.
// Cada pieza → nube de puntos de su superficie; se cruzan solo las parejas cuyas cajas se tocan y se cuenta qué parte de
// la superficie de una queda METIDA dentro del volumen de la otra (relleno de vóxeles). Más de un 1 % (y 40 puntos) = choque.
// Salida: modelos/ez/encaje.json → choques: [[[hueco, id], [hueco, id]], …]  (id «base»/«exps3» = mallas de serie)
// Uso: node herramientas/medir-choques.mjs   (después de medir-encaje.mjs)
import fs from "node:fs";
import { DIR, puntos, caja, menos, solido, metido } from "./geometria.mjs";
const HUECO = { optic: "mira", sights: "alzas", "sights-front": "alzas", laser: "laser", light: "luz", foregrip: "agarre",
  handstop: "tope", bipod: "bipode", muzzle: "bocacha", magazine: "cargador", upper: "superior", handguard: "guarda" };
const SERIE = [["mira", "base", /^(EOTech_Sight|Bolt\.?003_low|Scope|Glass_scope|Switch_scope)/], ["mira", "exps3", /^(EOTech_Sight|Bolt\.?003_low)/],
  ["bocacha", "base", /^Suppressor_low/], ["agarre", "base", /^Handle_low/], ["cargador", "base", /^Mag_low/],
  ["superior", "base", /^(Upper_low|Charging|Shutter_low)/], ["guarda", "base", /^(Rail_low|Plank|Bolt\.?00[45]_low)/]];
const cat = JSON.parse(fs.readFileSync(DIR + "ez/catalogo.json", "utf8")).filter((p) => !p.hidden && HUECO[p.cat]);
const piezas = new Map(); // "hueco:id" → {h, id, pts}
const suma = (h, id, pts) => { const k = h + ":" + id, p = piezas.get(k); if (p) p.pts.push(...pts); else piezas.set(k, { h, id, pts }); };
for (const p of cat) suma(HUECO[p.cat], p.id, menos(await puntos("ez/" + p.file), 12000));
for (const [h, id, re] of SERIE) suma(h, id, menos(await puntos("ar15.glb", (n) => re.test(n)), 12000));
const L = [...piezas.values()];
for (const p of L) { p.pts = menos(p.pts, 12000); p.b = caja(p.pts); p.sol = solido(p.pts); }
// Con un guardamanos, las piezas van donde las pone el configurador: accesorios con su ajuste medido (aj) y la bocacha en
// la punta del cañón de serie o del guardamanos si es más largo.
const f = DIR + "ez/encaje.json", prev = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}, AJ = prev.aj || {};
const PUNTA = 96.5; // punta del cañón de serie (x)
const sitio = (g, p) => p.h === "bocacha" ? [Math.max(0, g.b[1][0] + 4.6 - PUNTA), 0, 0] : AJ[g.id]?.[p.id] || [0, 0, 0]; // (= colocar() del configurador)
// F = cuánto se mete una pieza en la otra (lo peor de los dos sentidos), con la pieza no-guardamanos donde la pone el configurador.
function F(a, b) {
  if (b.h === "guarda") [a, b] = [b, a];
  const d = a.h === "guarda" ? sitio(a, b) : [0, 0, 0];
  if ([0, 1, 2].some((k) => a.b[1][k] < b.b[0][k] + d[k] || b.b[1][k] + d[k] < a.b[0][k])) return 0;
  return Math.max(metido(a.pts, b.sol, d.map((v) => -v)), metido(b.pts, a.sol, d));
}
// Choque = se meten más que lo que se mete cada una con la pieza DE SERIE del otro hueco (esas van encajadas a propósito:
// cargador en el cajón, guardamanos sobre la tuerca del cañón, abrazaderas en el raíl...). Margen: 1 % de la superficie.
// (solo se compara con la de serie de los huecos que «encajan»; la mira de serie no vale de referencia para el cajón con asa)
const ESTRUCTURA = new Set(["superior", "guarda", "cargador"]);
const choques = [], serie = (p) => ESTRUCTURA.has(p.h) && p.id !== "base" && piezas.get(p.h + ":base");
for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
  const a = L[i], b = L[j]; if (a.h === b.h || a.id === b.id) continue; // mismo id = juego (p. ej. cajón y guardamanos LMT)
  // las piezas de EZ están modeladas sobre SU cajón y SU guardamanos de serie: con esos encajan por construcción
  if ([a, b].some((p) => p.id === "base" && (p.h === "superior" || p.h === "guarda"))) continue;
  const f = F(a, b); if (f <= 0.01) continue;
  const a0 = serie(a), b0 = serie(b), ref = Math.max(a0 ? F(a0, b) : 0, b0 ? F(a, b0) : 0, a0 && b0 ? F(a0, b0) : 0);
  if (f > ref + 0.01) choques.push([[a.h, a.id], [b.h, b.id]]);
}
fs.writeFileSync(f, JSON.stringify({ ...prev, choques }));
const n = {}; for (const [[ha], [hb]] of choques) { const k = [ha, hb].sort().join("+"); n[k] = (n[k] || 0) + 1; }
console.log(choques.length, "choques", JSON.stringify(n));
