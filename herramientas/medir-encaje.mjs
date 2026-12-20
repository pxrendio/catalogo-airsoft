// Mide offline cómo encajan los accesorios en cada guardamanos (y entre sí) con la geometría real de los modelos.
// Cada pieza se convierte en una nube de puntos de su superficie y cada guardamanos en una rejilla de vóxeles (0,3 unidades).
// Accesorio de lado/arriba/abajo: se acerca al guardamanos desde fuera hasta que su superficie toca la del guardamanos
// y se mete dentro de su largo. Salida: modelos/ez/encaje.json → aj: {guardamanos: {pieza: [dx,dy,dz]}} (los choques entre
// piezas los mide medir-choques.mjs).
// Uso: node herramientas/medir-encaje.mjs   (necesita @gltf-transform/core, extensions y functions en node_modules)
import fs from "node:fs";
import { DIR, puntos, voxeles, caja, pisa, menos } from "./geometria.mjs";
const CATS = { light: "luz", laser: "laser", foregrip: "agarre", handstop: "tope", bipod: "bipode" };
const SOLO = process.env.SOLO && new RegExp(process.env.SOLO); // para probar: SOLO="ar-827|ar-272|ar-474"
const cat = JSON.parse(fs.readFileSync(DIR + "ez/catalogo.json", "utf8")).filter((p) => !p.hidden && (!SOLO || SOLO.test(p.id)));
const guardas = [["base", null], ...cat.filter((p) => p.cat === "handguard").map((p) => [p.id, p.file])];
const piezas = [];
for (const p of cat.filter((p) => CATS[p.cat])) { const pts = menos(await puntos("ez/" + p.file)); piezas.push({ ...p, pts, b: caja(pts) }); }
const G = {};
for (const [id, f] of guardas) {
  const pts = f ? await puntos("ez/" + f) : await puntos("ar15.glb", (n) => /^(Rail_low|Plank|Bolt\.?00[45]_low)/.test(n));
  G[id] = { vox: voxeles(pts), b: caja(pts) };
}
const B = G.base.b, cy = (B[0][1] + B[1][1]) / 2, ancho = B[1][2] - B[0][2];
const aj = {}, sitio = {};
for (const p of piezas) {
  const c = [0, 1, 2].map((i) => (p.b[0][i] + p.b[1][i]) / 2);
  p.dir = Math.abs(c[2]) > ancho / 4 ? [0, 0, Math.sign(c[2])] : [0, c[1] > cy ? 1 : -1, 0];
  p.tol = 0.003; // «primer toque» desde fuera: se mide igual en el de serie y en el nuevo y se resta
}
// t = cuánto hay que alejar la pieza (en su dirección) desde donde está modelada hasta que deja de pisar el guardamanos más
// de lo que pisa el de serie. Se busca en una ventana alrededor de lo que dicen las cajas (los huecos de M-LOK/KeyMod
// dejarían pasar la pieza de largo) y se resta lo que sale con el de serie, así el error del método se anula.
const borde = (b, dir) => dir.reduce((s, v, i) => s + (v > 0 ? v * b[1][i] : v < 0 ? v * b[0][i] : 0), 0);
function contacto(p, g, dx, centro) {
  for (let s = centro + 6; s >= centro - 6; s -= 0.1) if (pisa(p.pts, g.vox, [dx + p.dir[0] * s, p.dir[1] * s, p.dir[2] * s]) > p.tol) return s + 0.1;
  return centro;
}
for (const p of piezas) p.t0 = contacto(p, G.base, 0, 0);
for (const [id] of guardas) {
  const g = G[id]; aj[id] = {};
  for (const p of piezas) {
    // si el guardamanos es más corto que el de serie, la pieza retrocede lo mismo (las linternas asoman por delante a propósito)
    const dx = Math.min(0, g.b[1][0] - B[1][0]);
    const esp = borde(g.b, p.dir) - borde(B, p.dir), t = id === "base" ? 0 : contacto(p, g, dx, p.t0 + esp) - p.t0;
    const d = [dx, p.dir[1] * t, p.dir[2] * t].map((v) => Math.round(v * 10) / 10 || 0);
    if (d.some(Boolean)) aj[id][p.id] = d;
    (sitio[id] ||= {})[p.id] = d;
  }
}
if (SOLO) for (const p of piezas) console.log(p.id, p.dir, p.tol.toFixed(4), p.t0.toFixed(1), borde(G["ar-827"]?.b || B, p.dir) - borde(B, p.dir));
else { const prev = fs.existsSync(DIR + "ez/encaje.json") ? JSON.parse(fs.readFileSync(DIR + "ez/encaje.json", "utf8")) : {};
  fs.writeFileSync(DIR + "ez/encaje.json", JSON.stringify({ ...prev, aj })); }
console.log("base:", JSON.stringify(aj.base), "\nKMR:", JSON.stringify(aj["ar-827"]).slice(0, 600));
