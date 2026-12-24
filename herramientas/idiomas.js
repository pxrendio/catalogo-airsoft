#!/usr/bin/env node
/* Qué textos faltan por traducir en cada idioma (salen en inglés mientras tanto).
 * Uso: node herramientas/idiomas.js            → resumen
 *      node herramientas/idiomas.js fr         → lista de frases en inglés que faltan en francés (JSON)
 *      node herramientas/idiomas.js fr --fichas → además, descripciones de fichas y guías */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const DIR = path.join(__dirname, ".."), leer = (f) => fs.readFileSync(path.join(DIR, f), "utf8");
const ctx = { window: {}, console, URLSearchParams, URL }; ctx.globalThis = ctx.window; vm.createContext(ctx);
const idiomas = fs.readdirSync(path.join(DIR, "datos/idiomas")).filter((f) => f.endsWith(".js")).sort((a, b) => (b === "lista.js") - (a === "lista.js") || a.includes("-") - b.includes("-")).map((f) => "datos/idiomas/" + f);
for (const f of ["config.js", ...idiomas, "datos/catalogo.js", "datos/ingles.js", "datos/opiniones-web.js", "datos/traducciones.js", "datos/guias.js", "datos/guias-mas.js", "datos/normas.js", "datos/campos.js", "datos/compatibles-web.js", "datos/compat-paginas.js", "datos/compat-listas.js", "datos/airsoftzone.js", "nucleo.js"]) vm.runInContext(leer(f), ctx, { filename: f });
const W = ctx.window, uno = process.argv[2];

// Frases sueltas de los archivos que no se ejecutan aquí: L("…", "…") y pares ["español", "inglés"] del configurador y el tiro
const cadena = String.raw`"((?:[^"\\]|\\.)*)"`;
function sueltas(f) {
  const s = leer(f), r = new Set(), mete = (x) => r.add(JSON.parse('"' + x + '"'));
  for (const m of s.matchAll(new RegExp(String.raw`\bL\(\s*${cadena},\s*${cadena}\)`, "g"))) mete(m[2]);
  if (/^(configurador|tiro)/.test(f)) for (const m of s.matchAll(new RegExp(String.raw`\[${cadena},\s*${cadena}\]`, "g"))) if (/[a-z]{3}/i.test(m[2]) && m[1] !== m[2]) mete(m[2]);
  for (const m of s.matchAll(/\bF`((?:[^`\\$]|\\.|\$\{(?:[^{}`]|`(?:[^`])*`|\{[^}]*\})*\})*)`/g)) { let n = 0; r.add(m[1].replace(/\$\{(?:[^{}`]|`(?:[^`])*`|\{[^}]*\})*\}/g, () => "{" + n++ + "}")); }
  return r;
}
function faltan(idi) {
  W.FALTAN = new Set(); const T = W.IDIOMAS[idi] = W.IDIOMAS[idi] || {}; T.normas = true; T.campos = T.campos || {}; // para que salgan también las frases de las normas y de los campos
  const N = W.CatalogoNucleo.crear({ ...W.CONFIG, idioma: idi }, W.CATALOGO_BASE); N.construir(null);
  N.todasLasRutas().filter((r) => !r.startsWith("p/") || N.conContenido(N.datos.porId[r.split("/")[1]])).forEach((r) => N.pagina(r)); N.pagina("?q=m4"); N.pagina("?buscar=1");
  for (const f of ["nucleo.js", "app.js", "configurador.js", "tiro.js", "idiomas.js", "generar.js"]) sueltas(f).forEach((k) => { if (k && (T.t || {})[k] == null) W.FALTAN.add(k); });
  const X = W.CATALOGO_EN, bloques = {};
  for (const b of ["CAT", "PLAT", "SISTEMAS", "VAL"]) { const x = Object.entries(X[b]).filter(([k]) => !(T[b] || {})[k]); if (x.length) bloques[b] = Object.fromEntries(x); }
  return { frases: [...W.FALTAN].filter((f) => !/^([\w-]+\.)+[a-z]{2,}$/.test(f)), ...bloques, fichas: Object.fromEntries(Object.entries(X.P).filter(([k]) => !(T.P || {})[k])), guias: Object.keys(W.GUIAS).filter((s) => W.GUIAS[s].en && !(T.guias || {})[s]) };
}
for (const [idi] of W.IDIOMAS_LISTA.slice(2)) { if (uno && uno !== idi) continue; const f = faltan(idi);
  if (uno) { if (!process.argv.includes("--fichas")) delete f.fichas; console.log(JSON.stringify(f, null, 0).replace(/","/g, '",\n"')); }
  else console.log(`${idi}: ${f.frases.length} frases, ${Object.keys(f.fichas).length} fichas, ${f.guias.length} guías sin traducir`); }
