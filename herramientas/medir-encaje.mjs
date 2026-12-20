// Mide offline cómo encajan los accesorios en cada guardamanos (y entre sí) con la geometría real de los modelos.
// Cada pieza se convierte en una nube de puntos de su superficie y cada guardamanos en una rejilla de vóxeles (0,3 unidades).
// Accesorio de lado/arriba/abajo: se acerca al guardamanos desde fuera hasta que su superficie toca la del guardamanos
// (con la misma holgura que tiene con el guardamanos de serie) y se mete dentro de su largo. Luego se buscan pares de
// accesorios que se pisan. Salida: modelos/ez/encaje.json  →  { aj: {guardamanos: {pieza: [dx,dy,dz]}}, choques: [[a,b]] }
// Uso: node herramientas/medir-encaje.mjs   (necesita @gltf-transform/core, extensions y functions en node_modules)
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dequantize } from "@gltf-transform/functions";
import fs from "node:fs";
const DIR = new URL("../modelos/", import.meta.url).pathname, io = new NodeIO().registerExtensions(ALL_EXTENSIONS), RES = 0.3;
const CATS = { light: "luz", laser: "laser", foregrip: "agarre", handstop: "tope", bipod: "bipode" };

// puntos de la superficie (muestreo de triángulos cada ~RES/2) de las mallas cuyo nombre pasa el filtro
async function puntos(f, filtro = () => true) {
  const d = await io.read(DIR + f); await d.transform(dequantize());
  const out = [];
  for (const n of d.getRoot().listNodes()) {
    const m = n.getMesh(); if (!m || !filtro(n.getName())) continue;
    const W = n.getWorldMatrix(), tr = (v) => [0, 1, 2].map((i) => W[i] * v[0] + W[4 + i] * v[1] + W[8 + i] * v[2] + W[12 + i]);
    for (const p of m.listPrimitives()) {
      const pos = p.getAttribute("POSITION"), idx = p.getIndices(), n3 = idx ? idx.getCount() : pos.getCount(), v = [[], [], []];
      for (let t = 0; t < n3; t += 3) {
        for (let k = 0; k < 3; k++) v[k] = tr(pos.getElement(idx ? idx.getScalar(t + k) : t + k, []));
        const l = Math.max(Math.hypot(...v[1].map((c, i) => c - v[0][i])), Math.hypot(...v[2].map((c, i) => c - v[0][i])));
        const s = Math.max(1, Math.min(40, Math.ceil(l / (RES / 2)))); // (triángulos degenerados: l = 0)
        for (let a = 0; a <= s; a++) for (let b = 0; a + b <= s; b++) {
          const u = a / s, w = b / s; out.push(v[0].map((c, i) => c + (v[1][i] - c) * u + (v[2][i] - c) * w));
        }
      }
    }
  }
  return out;
}
const clave = (x, y, z) => (Math.round(x / RES) + 1000) * 4e6 + (Math.round(y / RES) + 1000) * 2000 + (Math.round(z / RES) + 1000);
const voxeles = (pts) => new Set(pts.map((p) => clave(...p)));
const caja = (pts) => pts.reduce((b, p) => (p.forEach((c, i) => { b[0][i] = Math.min(b[0][i], c); b[1][i] = Math.max(b[1][i], c); }), b), [[1e9, 1e9, 1e9], [-1e9, -1e9, -1e9]]);
const pisa = (pts, vox, d) => { let n = 0; for (const p of pts) if (vox.has(clave(p[0] + d[0], p[1] + d[1], p[2] + d[2]))) n++; return n / pts.length; };
const menos = (pts, max = 15000) => pts.length <= max ? pts : pts.filter((_, i) => i % Math.ceil(pts.length / max) === 0);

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
// pares de accesorios (de huecos distintos) que se pisan sobre el guardamanos de serie
const choques = [], vox = new Map(piezas.map((p) => [p.id, voxeles(p.pts.map((q) => q.map((c, i) => c + sitio.base[p.id][i])))]));
for (let i = 0; i < piezas.length; i++) for (let j = i + 1; j < piezas.length; j++) {
  const a = piezas[i], b = piezas[j]; if (a.cat === b.cat) continue;
  const da = sitio.base[a.id], db = sitio.base[b.id];
  if ([0, 1, 2].some((k) => a.b[1][k] + da[k] < b.b[0][k] + db[k] || b.b[1][k] + db[k] < a.b[0][k] + da[k])) continue;
  const f = pisa(a.pts.map((q) => q.map((c, k) => c + da[k] - db[k])), new Set([...vox.get(b.id)].map((x) => x)), db.map(() => 0));
  if (f > 0.01) choques.push([a.id, b.id]);
}
if (SOLO) for (const p of piezas) console.log(p.id, p.dir, p.tol.toFixed(4), p.t0.toFixed(1), borde(G["ar-827"]?.b || B, p.dir) - borde(B, p.dir));
else fs.writeFileSync(DIR + "ez/encaje.json", JSON.stringify({ aj, choques }));
console.log("base:", JSON.stringify(aj.base), "\nKMR:", JSON.stringify(aj["ar-827"]).slice(0, 600), "\nchoques:", choques.length, JSON.stringify(choques.slice(0, 20)));
