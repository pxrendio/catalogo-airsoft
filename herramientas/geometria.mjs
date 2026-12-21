// Utilidades de geometría para medir piezas 3D (nubes de puntos de la superficie y rejillas de vóxeles).
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dequantize } from "@gltf-transform/functions";
import fs from "node:fs";
export const DIR = new URL("../modelos/", import.meta.url).pathname, io = new NodeIO().registerExtensions(ALL_EXTENSIONS), RES = 0.3;

// puntos de la superficie (muestreo de triángulos cada ~RES/2) de las mallas cuyo nombre pasa el filtro
export async function puntos(f, filtro = () => true) {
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
  if (GIRADAS.some((id) => f.includes(id))) { // modelada al revés: media vuelta sobre su eje vertical (igual que el configurador)
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of out) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[2]); z1 = Math.max(z1, p[2]); }
    for (const p of out) { p[0] = x0 + x1 - p[0]; p[2] = z0 + z1 - p[2]; }
  }
  return out;
}
export const GIRADAS = ["ar-277"];
export const clave = (x, y, z) => (Math.round(x / RES) + 1000) * 4e6 + (Math.round(y / RES) + 1000) * 2000 + (Math.round(z / RES) + 1000);
export const voxeles = (pts) => new Set(pts.map((p) => clave(...p)));
export const caja = (pts) => pts.reduce((b, p) => (p.forEach((c, i) => { b[0][i] = Math.min(b[0][i], c); b[1][i] = Math.max(b[1][i], c); }), b), [[1e9, 1e9, 1e9], [-1e9, -1e9, -1e9]]);
export const pisa = (pts, vox, d) => { let n = 0; for (const p of pts) if (vox.has(clave(p[0] + d[0], p[1] + d[1], p[2] + d[2]))) n++; return n / pts.length; };
export const menos = (pts, max = 15000) => pts.length <= max ? pts : pts.filter((_, i) => i % Math.ceil(pts.length / max) === 0);


// «Sólido» de una pieza por columnas verticales: en cada columna (x, z) la pieza ocupa desde su superficie más baja hasta la más
// alta. Así cuentan como lleno los modelos huecos o abiertos y el espacio bajo un asa o un arco (donde no cabe otra pieza).
export function solido(pts) {
  const col = new Map();
  for (const p of pts) { const k = Math.round(p[0] / RES) * 100000 + Math.round(p[2] / RES), y = p[1], c = col.get(k);
    if (c) { if (y < c[0]) c[0] = y; if (y > c[1]) c[1] = y; } else col.set(k, [y, y]); }
  return col;
}
// parte de los puntos (desplazados d) que quedan metidos en el sólido s (con 2 celdas de margen arriba y abajo)
export function metido(pts, s, d = [0, 0, 0]) {
  let n = 0;
  for (const p of pts) { const c = s.get(Math.round((p[0] + d[0]) / RES) * 100000 + Math.round((p[2] + d[2]) / RES)), y = p[1] + d[1];
    if (c && y > c[0] + 2 * RES && y < c[1] - 2 * RES) n++; }
  return n / pts.length;
}
