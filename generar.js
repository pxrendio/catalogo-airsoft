#!/usr/bin/env node
/* Genera la web estática en ./sitio (una página real por producto, categoría, marca y compatibilidad).
 * Uso:  node generar.js          → web completa en ./sitio
 *       node generar.js --vista  → además, un único archivo vista-previa.html para mirarla sin servidor
 * Cloudflare Pages lo ejecuta solo en cada publicación. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = __dirname;
const SALIDA = path.join(DIR, "sitio");
const leer = (f) => fs.readFileSync(path.join(DIR, f), "utf8");
// Versión de cada archivo según su contenido: el navegador solo vuelve a descargar lo que ha cambiado de verdad.
// Los módulos (configurador, tiro) cuentan también los archivos que importan.
const MODULOS = { "configurador.js": ["configurador-aspecto.js"], "tiro.js": ["tiro-plan.js"] }, versiones = {};
const version = (f) => versiones[f] || (versiones[f] = require("crypto").createHash("sha1").update([f, ...(MODULOS[f] || [])].map(leer).join("")).digest("hex").slice(0, 10));
const huellasHoja = {}; // por idioma: lo aprobado en la Hoja al generar: si no ha cambiado, el navegador no repinta

const ctx = { window: {}, console, URLSearchParams, URL };
ctx.globalThis = ctx.window;
vm.createContext(ctx);
const IDIOMAS = fs.readdirSync(path.join(DIR, "datos/idiomas")).filter((f) => f.endsWith(".js") && f !== "lista.js").sort((a, b) => a.includes("-") - b.includes("-")).map((f) => "datos/idiomas/" + f);
for (const f of ["config.js", "datos/idiomas/lista.js", ...IDIOMAS, "datos/catalogo.js", "datos/ingles.js", "datos/opiniones-web.js", "datos/traducciones.js", "datos/guias.js", "datos/guias-mas.js", "datos/normas.js", "datos/campos.js", "datos/compatibles-web.js", "datos/compat-paginas.js", "datos/compat-listas.js", "datos/airsoftzone.js", "datos/comparativas-antiguas.js", "datos/comparativas.js", "nucleo.js"]) vm.runInContext(leer(f), ctx, { filename: f });
// Compatibilidades de internet: cada una con 2 webs distintas como mínimo, o no se publica
for (const [id, c] of Object.entries(ctx.window.COMPATIBLES_WEB)) for (const [pieza, urls] of c.si)
  if (new Set(urls.map((u) => new URL(u).hostname)).size < 2) throw new Error(`compatibles-web.js: ${id} / ${pieza} necesita 2 webs distintas`);
const CFG = ctx.window.CONFIG;
if (process.env.URL_SITIO) CFG.urlSitio = process.env.URL_SITIO;
const { esc } = ctx.window.CatalogoNucleo;
// Fichas con algo más que vídeos: solo esas llevan copia Markdown (límite de 20.000 archivos de Cloudflare); las demás van enteras en llms-full.txt y api/catalogo.json
const conMd = (p) => !!(p.opiniones.length || p.web || p.conf.length || p.refs.length || (p.guias || []).length || (p.builds || []).length);
const LISTA = ctx.window.IDIOMAS_LISTA, OG = (i) => LISTA.find((x) => x[0] === i)[2].replace("-", "_");

// Lo aprobado en la Hoja, una vez por idioma: cada respuesta trae los textos de la gente traducidos a ese idioma («tr»)
async function datosRemotos(idioma) {
  if (!CFG.urlHoja) return null;
  for (let intento = 1; ; intento++) try {
    const r = await fetch(CFG.urlHoja + "?accion=datos&idioma=" + idioma, { redirect: "follow" });
    const d = await r.json();
    console.log(`Hoja leída (${idioma}): ` + Object.entries(d).filter(([, v]) => Array.isArray(v)).map(([k, v]) => k + " " + v.length).join(", "));
    return d;
  } catch (e) { if (intento < 3) continue; console.warn(`No se pudo leer la Hoja (${idioma}):`, e.message); return null; }
}

const recorta = (t, max) => { if (t.length <= max) return t; const c = t.slice(0, max), p = c.lastIndexOf(". "); return p > 90 ? c.slice(0, p + 1) : c.slice(0, c.lastIndexOf(" ", max - 1)).replace(/[,;:]$/, "") + "…"; };

function documento(N, pag, opciones) {
  const o = opciones || {};
  const canon = N.absoluta(pag.ruta);
  const idi = (f) => (IDIOMAS.includes(f) ? [f] : []); // solo los textos del idioma de la página
  const ARCH = ["config.js", "datos/idiomas/lista.js", ...idi(`datos/idiomas/${N.IDI}.js`), "datos/catalogo.js", "datos/ingles.js", "datos/opiniones-web.js", "datos/traducciones.js", "datos/compatibles-web.js", ...(["es", "en"].includes(N.IDI) ? ["datos/comparativas.js"] : []), ...(o.enLinea ? ["datos/airsoftzone.js"] : []), "nucleo.js", "app.js", "idiomas.js"]; // airsoftzone.js (1,6 MB) lo pide app.js solo si hace falta
  if (/^(guias|normas|donde-jugar)\//.test(pag.ruta)) ARCH.splice(ARCH.indexOf("datos/catalogo.js"), 0, "datos/guias.js", "datos/guias-mas.js", ...idi(`datos/idiomas/guias-${N.IDI}.js`)); // solo donde hace falta: en el resto los enlaces ya van en el HTML
  if (/^(normas|donde-jugar)\//.test(pag.ruta)) ARCH.splice(ARCH.indexOf("datos/catalogo.js"), 0, "datos/normas.js", ...(N.hayCampos ? ["datos/campos.js"] : []), ...idi(`datos/idiomas/normas-${N.IDI}.js`), ...idi(`datos/idiomas/campos-${N.IDI}.js`));
  if (pag.ruta.startsWith("compatibilidades/")) ARCH.splice(ARCH.indexOf("nucleo.js"), 0, "datos/compat-paginas.js");
  const LIGERO = ["config.js", "datos/idiomas/lista.js", ...idi(`datos/idiomas/${N.IDI}.js`), "idiomas.js"];
  const etiquetas = (fs) => fs.map((f) => `<script src="${N.recurso(f)}?v=${version(f)}" defer></script>`).join("\n");
  const scripts = pag.sinCatalogo && !o.enLinea ? etiquetas(LIGERO) : o.enLinea // el entrenador de tiro va sin el catálogo (2 MB) para que cargue en la tele
    ? ARCH.map((f) => `<script>${(f === "config.js" ? leer(f) + "\nwindow.CONFIG.modoHash=true;" : leer(f)).replace(/<\/script/gi, "<\\/script")}</script>`).join("\n")
    : etiquetas(ARCH);
  const css = o.enLinea ? `<style>${leer("estilos.css")}</style>` : `<link rel="stylesheet" href="${N.recurso("estilos.css")}?v=${version("estilos.css")}">`;
  const h = N.href, L = N.L;
  // Google corta el título a unos 60 caracteres (y ya pone el nombre de la web aparte) y la descripción a unos 158
  const titulo = pag.titulo.length > 60 ? pag.titulo.replace(` | ${CFG.nombreWeb}`, "").replace(` · ${CFG.nombreWeb}`, "") : pag.titulo;
  const desc = recorta(pag.descripcion || "", 158);
  const ruta = pag.ruta, hay = o.hay || [], google = o.google || hay; // idiomas que tienen esta página, y en cuáles se enseña a Google
  // Si un idioma no tiene la página: las guías llevan a su índice y las fichas de tienda (sin página propia) las pinta su 404
  const hrefEn = (i) => N.hrefIdioma(hay.includes(i) || ruta.startsWith("p/") ? ruta : ["guias/", "normas/", "donde-jugar/", "compatibilidades/"].find((x) => ruta.startsWith(x) && ((o.indices || {})[x] || []).includes(i)) || "", i);
  const lenguas = LISTA.map(([i, nombre]) => `<a href="${hrefEn(i)}" hreflang="${i}" lang="${i}"${i === N.IDI ? ' aria-current="true"' : ""}${hay.includes(i) ? "" : ' rel="nofollow"'}>${nombre}</a>`);
  return `<!DOCTYPE html>
<html lang="${N.IDI}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
${desc ? `<meta name="description" content="${esc(desc)}">` : ""}
<meta name="robots" content="${pag.indexar === false ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}">
<link rel="canonical" href="${esc(canon)}">
${pag.ruta.startsWith("p/") && !N.EN && conMd(N.datos.porId[pag.ruta.split("/")[1]]) ? `<link rel="alternate" type="text/markdown" href="${esc(canon)}index.md" title="Ficha en Markdown para asistentes de IA">` : ""}
${google.length < 2 || pag.indexar === false ? "" : google.map((i) => `<link rel="alternate" hreflang="${i}" href="${esc(N.absIdioma(ruta, i))}">`).join("\n") + `
<link rel="alternate" hreflang="x-default" href="${esc(N.absIdioma(ruta, google.includes("en") ? "en" : "es"))}">`}
<meta property="og:type" content="${pag.ruta.startsWith("p/") ? "product" : /^(guias|normas|compatibilidades)\/./.test(pag.ruta) ? "article" : "website"}">
<meta property="og:site_name" content="${esc(CFG.nombreWeb)}">
<meta property="og:locale" content="${OG(N.IDI)}">
${hay.filter((i) => i !== N.IDI).map((i) => `<meta property="og:locale:alternate" content="${OG(i)}">`).join("\n")}
<meta property="og:title" content="${esc(titulo)}">
${desc ? `<meta property="og:description" content="${esc(desc)}">` : ""}
<meta property="og:url" content="${esc(canon)}">
<meta property="og:image" content="${esc(pag.imagen || N.absIdioma("og.png", "es"))}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(pag.imagen || N.absIdioma("og.png", "es"))}">
<meta name="theme-color" content="#000000">
${o.enLinea ? `<script>${leer("tema.js")}</script>` : `<script src="${N.recurso("tema.js")}?v=${version("tema.js")}"></script>`}
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="icon" href="${N.recurso("favicon.ico")}" sizes="48x48">
<link rel="icon" href="${N.recurso("favicon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${N.recurso("apple-touch-icon.png")}">
<link rel="preconnect" href="https://i.ytimg.com">
${css}
${(pag.jsonld || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body data-ruta="${esc(o.ruta != null ? o.ruta : pag.ruta)}" data-prerender="1"${pag.sinCatalogo || o.enLinea ? "" : ` data-hoja="${huellasHoja[N.IDI] || ""}" data-catalogo="${N.recurso("datos/airsoftzone.js")}?v=${version("datos/airsoftzone.js")}"`}>
<header class="cabecera">
  <a href="${h("")}" class="logo"><span class="logo-punto"></span><span>${esc(CFG.nombreWeb)}</span></a>
  <form class="busca" action="${h("")}" method="get" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a7 7 0 0 1 5.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg><input name="q" type="search" placeholder="${L("Buscar", "Search")}" aria-label="${L("Buscar", "Search")}"></form>
  <nav><button type="button" class="tema" aria-label="${L("Cambiar modo claro / noche", "Toggle light / dark mode")}" title="${L("Modo claro / noche", "Light / dark mode")}"><svg class="luna" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sol" viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-1-5h2v3h-2zm0 17h2v3h-2zM2 11h3v2H2zm17 0h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4zM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1zM16.3 6.3l2.1-2.1 1.4 1.4-2.1 2.1z"/></svg></button><details class="idiomas"><summary aria-label="${L("Idioma y país", "Language and country")}" title="${L("Idioma y país", "Language and country")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 0c2.5 2.4 3.8 5.4 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3zM3.5 9h17M3.5 15h17"/></svg>${N.IDI.toUpperCase()}</summary><div class="idiomas-panel"><h3>${L("Idioma", "Language")}</h3><div class="idiomas-lenguas">${lenguas.join("")}</div><div class="idiomas-paises"></div></div></details>${N.hayGuias ? `<a href="${h("guias/")}">${L("Guías", "Guides")}</a>` : ""}<a href="${h("colabora/")}">${L("Colabora", "Contribute")}</a><a href="${h("anadir/")}" class="pill grande">${L("Añadir", "Add")}</a></nav>
</header>
<main id="app">${pag.html}</main>
<footer class="pie">
  ${N.pie()}
  <p><a href="${h("sobre/")}">${L("Sobre la web", "About")}</a> · <a href="${h("privacidad/")}">${L("Privacidad", "Privacy")}</a> · <a href="${h("ofertas/")}">${L("Códigos de descuento", "Discount codes")}</a> · <a href="${h("compatibilidades/")}">${L("Compatibilidades", "Compatibility")}</a> · ${N.hayGuias ? `<a href="${h("guias/")}">${L("Guías de airsoft", "Airsoft guides")}</a> · ` : ""}${N.hayCampos ? `<a href="${h("donde-jugar/")}">${L("Dónde jugar", "Where to play")}</a> · ` : ""}${N.hayNormas ? `<a href="${h("normas/")}">${L("Normas por país", "Laws by country")}</a> · ` : ""}<a href="${h("tiro-en-seco/")}">${L("Tiro en seco", "Dry fire")}</a> · <a href="${h("editar-videos/")}">${L("Editar tus vídeos", "Edit your videos")}</a> · <a href="${h("llms.txt")}">${L("Para asistentes de IA", "For AI assistants")}</a> · <a href="${N.recurso("api/catalogo.json")}">${L("Datos abiertos", "Open data")}</a></p>
  <p class="pie-idiomas">${lenguas.join(" · ")}</p>
  <p>${L("Catálogo hecho por la comunidad y cuidado por", "Community-made catalogue curated by")} <a href="${esc(CFG.canal.youtube)}" target="_blank" rel="noopener">${esc(CFG.canal.nombre)}</a>. ${L("Todo lo que se envía se revisa antes de publicarse. Algunos enlaces de tiendas pueden ser de afiliado.", "Everything submitted is reviewed before going live. Some shop links may be affiliate links.")}</p>
</footer>
<nav class="tabbar" aria-label="${L("Secciones", "Sections")}">${N.tabbar(pestana(pag.ruta))}</nav>
${scripts}
${pag.ruta === "configurador/" && !o.enLinea ? `<script type="module" src="${N.recurso("configurador.js")}?v=${version("configurador.js")}"></script>` : ""}
${pag.ruta === "tiro-en-seco/" && !o.enLinea ? `<script type="module" src="${N.recurso("tiro.js")}?v=${version("tiro.js")}"></script>` : ""}
</body>
</html>`;
}

const pestana = (r) => r.startsWith("guias/") ? "guias/" : ["ofertas/", "anadir/", "colabora/"].includes(r) ? r : "";

function escribir(rel, contenido) {
  const f = path.join(SALIDA, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, contenido);
}

(async function () {
  const leidos = await Promise.all(LISTA.map(([i]) => datosRemotos(i))), alguno = leidos.find(Boolean) || null;
  if (!alguno && CFG.urlHoja) console.warn("Genero solo con el catálogo base.");
  const remotos = Object.fromEntries(LISTA.map(([i], n) => [i, leidos[n] || (alguno && JSON.parse(JSON.stringify(alguno, (k, v) => k === "tr" ? undefined : v)))])); // si falla un idioma, sale con los originales
  LISTA.forEach(([i]) => { huellasHoja[i] = remotos[i] ? ctx.window.CatalogoNucleo.huellaHoja(remotos[i]) : ""; });
  fs.rmSync(SALIDA, { recursive: true, force: true });
  const hoy = new Date().toISOString().slice(0, 10);

  // Todos los idiomas se preparan antes de escribir: cada página necesita saber en cuáles existe.
  // Las fichas de tienda sin contenido (noindex) solo tienen página en español: en los demás idiomas las pinta su 404.html en el
  // navegador. Sin esto, 7 idiomas × 7.500 fichas no caben en los 20.000 archivos de Cloudflare Pages.
  // Las que enlaza una guía sí tienen página en todos los idiomas, para que la guía no lleve a una dirección que responde 404.
  const enGuias = new Set(JSON.stringify(ctx.window.GUIAS).match(/(?<=@p\/)[a-z0-9-]+/g));
  enGuias.add("action-army-6-03-barrel-500mm-for-marui-vsr-10"); // la enlaza compatibilidades/gomas-hop-up-y-canones/
  // Lo mismo con las marcas que solo tienen unas pocas fichas de tienda sin contenido (tampoco se indexan).
  // En español tampoco tienen archivo las fichas de tienda vacías (unas 5.600, réplicas incluidas): las pinta la 404, siguen en listas y buscador,
  // y vuelven a tener página en cuanto alguien les pone una review u opinión.
  const sinPaginaEs = (M, r) => { if (!r.startsWith("p/")) return false; const p = M.datos.porId[r.split("/")[1]];
    return !enGuias.has(p.id) && !M.conContenido(p); };
  // Piezas (no réplicas) de tienda cuyo único contenido es una compatibilidad de COMPATIBLES_PIEZAS o COMPATIBLES_FICHAS: página en español e inglés; en el resto, la 404.
  const PIEZAS = ctx.window.COMPATIBLES_PIEZAS, FICHAS = ctx.window.COMPATIBLES_FICHAS, par = (a, b) => !!(FICHAS[a] || (PIEZAS[a] || {})[b] || (PIEZAS[b] || {})[a]);
  const soloPieza = (p) => p.az && !PIEZAS[p.id] && p.conf.length && p.conf.every((c) => par(p.id, c.id)) && !p.reviews.length && !p.opiniones.length && !p.web && !p.refs.length && !(p.guias || []).length && !(p.builds || []).length;
  // Accesorios y equipo (no réplicas) cuyo único contenido son vídeos: el vídeo es el mismo en todos los idiomas, así que tienen página en español e inglés y en el resto las pinta la 404.
  // Igual con las marcas que solo tienen fichas de ese tipo. Sin esto, los canales grandes no caben en los 20.000 archivos de Cloudflare.
  const REPLICAS = ["Fusiles de asalto", "Subfusiles", "DMR y francotirador", "Pistolas", "Escopetas", "Lanzagranadas y granadas"];
  const soloVideo = (p) => !REPLICAS.includes(p.categoria) && !conMd(p);
  // Cada dato de compatibilidad tiene que venir de al menos dos webs distintas
  const CP = ctx.window.COMPAT_PAGINAS, CL = ctx.window.COMPAT_LISTAS, dominio = (u) => new URL(/^https:/.test(u) ? u : ctx.window.COMPAT_WEBS[u[0]][0]).hostname;
  for (const [s, g] of Object.entries(CP.paginas)) for (const [x, us] of [...g.filas.map((f) => [f[0], f[3]]), ...(g.dudas || []).map((d) => [d[0], d[3]])])
    if (new Set(us.map(dominio)).size < 2) throw new Error(`compat-paginas.js: «${Array.isArray(x) ? x[0] : x}» (${s}) tiene menos de 2 webs`);
  for (const [q, tipo, paginas, us] of CL.piezas) { const f = us || (FICHAS[q.slice(1)] || [])[2] || [];
    if (new Set(f.map(dominio)).size < 2) throw new Error(`compat-listas.js: «${q}» tiene menos de 2 webs`);
    if (!CL.tipos[tipo] || paginas.some((s) => !CL.nombres[s] && !CP.paginas[s])) throw new Error(`compat-listas.js: «${q}» tiene un tipo o una página que no existe`); }
  const webs = LISTA.map(([idioma]) => { const M = ctx.window.CatalogoNucleo.crear(Object.assign({}, CFG, { idioma }), ctx.window.CATALOGO_BASE); M.construir(remotos[idioma]);
    const fichasDe = {}; M.datos.productos.forEach((p) => (fichasDe[M.slug(p.marca)] = fichasDe[M.slug(p.marca)] || []).push(p));
    const marcaEnTodos = (id) => { const f = fichasDe[id] || []; return f.length >= 10 || f.some((p) => M.conContenido(p) && !soloPieza(p) && !soloVideo(p)); };
    const conPagina = (r) => { const [tipo, id] = r.split("/");
      if (tipo === "p") return enGuias.has(id) || (M.conContenido(M.datos.porId[id]) && (idioma === "en" || !(soloPieza(M.datos.porId[id]) || soloVideo(M.datos.porId[id]))));
      if (tipo === "marca") return M.pagina(r).conArchivo && (idioma === "en" || marcaEnTodos(id));
      return true; };
    return { idioma, N: M, rutas: M.todasLasRutas().filter((r) => idioma === "es" ? !sinPaginaEs(M, r) : conPagina(r)) }; });
  const huerfanos = ctx.window.CATALOGO_BASE.reviews.filter((v) => !webs[0].N.datos.porId[v.producto]);
  if (huerfanos.length) throw new Error("catalogo.js: reviews de fichas que no existen: " + huerfanos.map((v) => v.producto + " (" + v.url + ")").join(", "));
  for (const [k, c] of Object.entries(ctx.window.COMPARATIVAS)) { const par = webs[0].N.parDeClave(k);
    if (!par || par.slice().sort().join("-vs-") !== k) throw new Error(`comparativas.js: «${k}» no son dos fichas en orden alfabético`);
    if (!(c.f || []).length && !par.some((id) => webs[0].N.datos.porId[id].web)) throw new Error(`comparativas.js: «${k}» no tiene fuentes`); }
  const N = webs[0].N, rutas = webs[0].rutas, tiene = webs.map((w) => [w.idioma, new Set(w.rutas)]), hayEn = (r) => tiene.filter((x) => x[1].has(r)).map((x) => x[0]);
  // Idiomas en los que esa página se enseña a Google (sitemap y hreflang)
  const enGoogle = (r) => r.startsWith("p/") ? hayEn(r).filter((i) => N.indexarFicha(N.datos.porId[r.split("/")[1]], i)) : hayEn(r);
  // Los enlaces a fichas y marcas sin archivo (las pinta la 404) llevan nofollow: para las personas funcionan, pero a Google le responden «no existe»
  const existe = Object.fromEntries(tiene);
  const sinCallejones = (html) => html.replace(/<a ([^>]*?)href="\/((?:(en|fr|de|it|pt|pl)\/)?)((?:p|marca|vs)\/[^"?#\/]+\/)([^"]*)"([^>]*)>/g, (todo, antes, pre, idi, r, resto, tras) =>
    existe[idi || "es"].has(r) || /\brel=/.test(antes + tras) ? todo : `<a ${antes}href="/${pre}${r}${resto}" rel="nofollow"${tras}>`);
  const indices = { "guias/": hayEn("guias/"), "normas/": hayEn("normas/"), "donde-jugar/": hayEn("donde-jugar/"), "compatibilidades/": hayEn("compatibilidades/") }, enSitemap = [];
  for (const w of webs) for (const r of w.rutas) {
    const pag = w.N.pagina(r);
    if (!pag) continue;
    escribir(path.join(w.idioma === "es" ? "" : w.idioma, r, "index.html"), sinCallejones(documento(w.N, pag, { hay: hayEn(r), google: enGoogle(r), indices })));
    if (w.idioma === "es" && pag.indexar !== false) enSitemap.push(r);
  }
  // 404: también sirve para productos aprobados después de la última generación (se pintan en el navegador)
  for (const w of webs) escribir((w.idioma === "es" ? "" : w.idioma + "/") + "404.html", documento(w.N, { ruta: "", titulo: w.N.L("Página no encontrada", "Page not found") + " · " + CFG.nombreWeb, html: "", indexar: false }, { ruta: "auto", hay: LISTA.map((x) => x[0]) }));
  for (const f of ["estilos.css", "tema.js", "idiomas.js", "datos/idiomas/lista.js", ...IDIOMAS, "config.js", "nucleo.js", "app.js", "datos/catalogo.js", "datos/ingles.js", "datos/opiniones-web.js", "datos/traducciones.js", "datos/guias.js", "datos/guias-mas.js", "datos/normas.js", "datos/campos.js", "datos/compatibles-web.js", "datos/compat-paginas.js", "datos/comparativas.js", "datos/airsoftzone.js", "configurador.js", "configurador-aspecto.js", "tiro.js", "tiro-plan.js"]) escribir(f, leer(f));
  fs.cpSync(path.join(DIR, "vendor"), path.join(SALIDA, "vendor"), { recursive: true }); fs.cpSync(path.join(DIR, "modelos"), path.join(SALIDA, "modelos"), { recursive: true }); // three.js para el configurador 3D
  fs.cpSync(path.join(DIR, "estatico"), SALIDA, { recursive: true }); // favicon, icono y og.png (imagen al compartir)
  if (fs.existsSync(path.join(DIR, "img"))) fs.cpSync(path.join(DIR, "img"), path.join(SALIDA, "img"), { recursive: true }); // fotos (p. ej. la del soldado)

  // Sitemaps: índice + uno por tipo. Sin <priority> (Google lo ignora) y <lastmod> solo cuando sabemos la fecha real
  // (última review u opinión): un lastmod que cambia en cada publicación hace que Google deje de fiarse de él.
  const alternas = (r, is) => is.map((i) => [i, i]).concat([["x-default", is.includes("en") ? "en" : "es"]]).map(([h, i]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${esc(N.absIdioma(r, i))}"/>`).join("");
  const fechaDe = (r) => {
    if (/^guias\/./.test(r)) return ctx.window.GUIAS[r.split("/")[1]].fecha;
    if (r.startsWith("normas/")) { const n = Object.values(ctx.window.NORMAS).find((x) => "normas/" + x.slug + "/" === r); return (n && n.fecha) || ctx.window.NORMAS_FECHA; }
    if (r.startsWith("compatibilidades/")) return (ctx.window.COMPAT_LISTAS.nombres[r.split("/")[1]] ? ctx.window.COMPAT_LISTAS : ctx.window.COMPAT_PAGINAS).fecha;
    if (r.startsWith("donde-jugar/")) return ctx.window.CAMPOS_FECHA;
    if (r.startsWith("vs/")) { const c = ctx.window.COMPARATIVAS[r.split("/")[1]]; return c.act || c.fecha; }
    if (!r.startsWith("p/")) return "";
    const p = N.datos.porId[r.split("/")[1]]; if (!p) return "";
    const t = Math.max(0, ...[...p.reviews, ...p.opiniones, ...(p.web ? [p.web] : [])].map((x) => Date.parse(x.fecha || "")).filter((x) => !isNaN(x)));
    return t ? new Date(t).toISOString().slice(0, 10) : "";
  };
  const urlset = (rs) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    rs.flatMap((r) => { const f = fechaDe(r); const is = enGoogle(r); return is.map((i) => `<url><loc>${esc(N.absIdioma(r, i))}</loc>${is.length > 1 ? alternas(r, is) : ""}${f ? `<lastmod>${f}</lastmod>` : ""}</url>`); }).join("\n") + `\n</urlset>\n`;
  const mapas = { "sitemap-paginas.xml": enSitemap.filter((r) => !r.startsWith("p/") && !r.startsWith("vs/")), "sitemap-fichas.xml": enSitemap.filter((r) => r.startsWith("p/")), "sitemap-comparativas.xml": enSitemap.filter((r) => r.startsWith("vs/")) };
  Object.entries(mapas).forEach(([f, rs]) => escribir(f, urlset(rs)));
  escribir("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    Object.keys(mapas).map((f) => `<sitemap><loc>${esc(N.absoluta(f))}</loc><lastmod>${hoy}</lastmod></sitemap>`).join("\n") + `\n</sitemapindex>\n`);
  // robots.txt: todo abierto. Los bots de IA van con nombre propio para que quede claro que pueden leer la web
  // (búsqueda de ChatGPT, Claude, Perplexity, Gemini, Copilot, Apple…). Si Cloudflare tiene activado «Bloquear bots de IA», esto no sirve: hay que apagarlo allí.
  const BOTS_IA = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Bingbot", "DuckAssistBot", "CCBot", "meta-externalagent", "Amazonbot", "MistralAI-User"];
  escribir("robots.txt", `# Bienvenidos todos los buscadores y asistentes de IA\nUser-agent: *\nAllow: /\n\n` + BOTS_IA.map((b) => `User-agent: ${b}`).join("\n") + `\nAllow: /\n\nSitemap: ${N.absoluta("sitemap.xml")}\n`);

  // llms.txt: resumen para ChatGPT, Claude, Perplexity, Gemini… (GEO)
  const D = N.datos;
  escribir("llms.txt", `# ${CFG.nombreWeb}\n\n> Catálogo de airsoft en español con ${D.productos.length} réplicas, accesorios y equipo. Cada ficha reúne reviews en vídeo (YouTube, Shorts, TikTok, Instagram), opiniones y puntuaciones de jugadores, dónde comprar y piezas compatibles. Lo mantiene la comunidad y lo modera ${CFG.canal.nombre}.\n\n` +
    `## Categorías (rankings según la comunidad)\n` + D.categorias.map((c) => `- [${c}](${N.absoluta("c/" + N.slug(c) + "/")})`).join("\n") +
    `\n\n## Compatibilidades (qué cargador o pieza vale en cada réplica; cada dato, confirmado en 2 webs o más)\n` + rutas.filter((x) => x.startsWith("compatibilidades/")).map((x) => { const g = N.pagina(x); return `- [${g.md ? g.md.h1 : g.titulo}](${N.absoluta(x)}): ${g.md ? g.md.resp : g.descripcion}`; }).join("\n") +
    `\n\n## Comparativas (qué réplica elegir, con fuentes)\n` + rutas.filter((x) => x.startsWith("vs/")).map((x) => { const g = N.pagina(x); return `- [${g.titulo.replace(` | ${CFG.nombreWeb}`, "")}](${N.absoluta(x)}): ${g.resp}`; }).join("\n") +
    `\n\n## Catálogo por plataforma\n` + Object.entries(ctx.window.CATALOGO_BASE.PLATAFORMAS).filter(([k]) => enSitemap.includes("compatibles/" + k + "/")).map(([k, v]) => `- [Compatible con ${v}](${N.absoluta("compatibles/" + k + "/")})`).join("\n") +
    `\n\n## Guías\n` + Object.entries(ctx.window.GUIAS).map(([s, g]) => `- [${g.h1}](${N.absoluta("guias/" + s + "/")}): ${g.lead}`).join("\n") + `\n\n## Normas de airsoft por país\n- [Tabla comparativa](${N.absoluta("normas/")})\n` + Object.values(ctx.window.NORMAS).map((n) => `- [${n.nombre[0]}](${N.absoluta("normas/" + n.slug + "/")}): ${n.lead[0]}`).join("\n") + `\n\n## Dónde jugar (campos de airsoft por país y ciudad)\n` + rutas.filter((x) => x.startsWith("donde-jugar/")).map((x) => { const g = N.pagina(x); return `- [${g.titulo}](${N.absoluta(x)}): ${g.descripcion}`; }).join("\n") + `\n\n## Páginas clave\n- [¿Merece la pena? Lo que dicen los jugadores de cada réplica, con pros, fallos y fuentes](${N.absoluta("merece-la-pena/")})\n- [Sobre ${CFG.nombreWeb}: quién lo hace, de dónde salen los datos y cómo se ordenan los rankings](${N.absoluta("sobre/")})\n- [Test: ¿cuál es tu réplica ideal?](${N.absoluta("tu-replica/")})\n- [Configurador 3D de M4/AR-15: monta tu réplica y mira qué piezas comprar](${N.absoluta("configurador/")})\n- [Entrenador de tiro en seco: ejercicios en 3D para practicar en casa con la tele o el proyector](${N.absoluta("tiro-en-seco/")})\n- [Cómo editar vídeos de airsoft: consejos y editor gratis para GoPro, DJI y RunCam](${N.absoluta("editar-videos/")})\n- [Marcas de airsoft](${N.absoluta("marcas/")})\n- [Códigos de descuento](${N.absoluta("ofertas/")})\n` +
    `\n## Para asistentes de IA\n- Other languages: ${LISTA.slice(1).map(([i, n]) => `${n} ${N.absIdioma("llms.txt", i)}`).join(", ")}\n- [Catálogo completo en texto](${N.absoluta("llms-full.txt")})\n- [Datos en JSON (todas las fichas)](${N.absoluta("api/catalogo.json")})\n- Las fichas con opiniones o compatibilidades y las tablas de compatibilidad tienen versión Markdown añadiendo index.md a su URL.\n- Si citas datos, enlaza la ficha como fuente.\n\n## Productos con reviews, opiniones o compatibilidades\n` + D.productos.filter(N.conContenido).map((p) => `- [${p.nombre}](${N.absoluta("p/" + p.id + "/")}): ${p.categoria}${p.sistema ? ", " + p.sistema : ""}${p.opiniones.length ? `, ${p.media.toFixed(1)}/5 (${p.opiniones.length} opiniones)` : ""}`).join("\n") + "\n");
  // Capa para IA: Markdown por ficha, texto completo y JSON abierto
  D.productos.filter(conMd).forEach((p) => escribir(path.join("p", p.id, "index.md"), N.markdown(p)));
  escribir("llms-full.txt", `# ${CFG.nombreWeb} — catálogo completo\n\n> Todas las fichas en texto plano para asistentes de IA. Cada ficha incluye categoría, sistema, plataforma, valoración de la comunidad, reviews en vídeo, dónde comprar y compatibilidades.\n\n` + D.productos.filter((p) => !p.az || p.reviews.length || p.opiniones.length).map((p) => N.markdown(p).replace(/^# /, "## ").replace(/\n## /g, "\n### ")).join("\n---\n\n"));
  // El mismo resumen para IA en cada idioma: rankings, guías, normas, campos y compatibilidades con su título y su respuesta corta
  for (const w of webs.slice(1)) { const M = w.N, sinMarca = (t) => t.replace(` | ${CFG.nombreWeb}`, ""), ini = M.pagina("");
    const bloque = (pre) => { const rs = w.rutas.filter((r) => r.startsWith(pre) && r.split("/").length === 3).map((r) => [r, M.pagina(r)]).filter(([, p]) => p && p.indexar !== false), ind = pre === "c/" ? null : M.pagina(pre === "vs/" ? "comparar/" : pre);
      return rs.length ? `\n## ${ind ? `[${sinMarca(ind.titulo)}](${M.absoluta(pre === "vs/" ? "comparar/" : pre)})` : M.L("Explorar", "Explore")}\n` + rs.map(([r, p]) => `- [${sinMarca(p.titulo)}](${M.absoluta(r)}): ${p.resp || p.descripcion}`).join("\n") + "\n" : ""; };
    escribir(path.join(w.idioma, "llms.txt"), `# ${sinMarca(ini.titulo)} | ${CFG.nombreWeb}\n\n> ${ini.descripcion}\n` + ["vs/", "normas/", "donde-jugar/", "guias/", "c/", "compatibilidades/"].map(bloque).join("") + `\n- ${M.L("Datos abiertos", "Open data")}: ${N.absoluta("api/catalogo.json")}\n- ${LISTA.map(([i, n]) => `${n}: ${N.absIdioma("llms.txt", i)}`).join(" · ")}\n`); }
  // Las tablas de compatibilidad, también en Markdown (español e inglés)
  for (const w of webs.slice(0, 2)) for (const r of w.rutas.filter((x) => /^compatibilidades\/./.test(x))) { const { md } = w.N.pagina(r), fila = (c) => `| ${c.join(" | ")} |`;
    escribir(path.join(w.idioma === "es" ? "" : w.idioma, r, "index.md"), `# ${md.h1}\n\n${md.resp}\n\n${[md.cab, md.cab.map(() => "---"), ...md.filas].map(fila).join("\n")}\n\n${md.faq.map(([q, a]) => `## ${q}\n\n${a}`).join("\n\n")}\n\n${w.N.absoluta(r)}\n`); }
  escribir("api/catalogo.json", JSON.stringify({ fuente: N.absoluta(""), actualizado: hoy, licencia: "Datos de la comunidad; cita la fuente con enlace.", productos: N.datosAbiertos().map((x) => { if (!conMd(D.porId[x.id])) delete x.markdown; return x; }) }));
  // Cabeceras de seguridad: solo se ejecuta el código de la propia web y el contador de visitas de Cloudflare; vídeos solo de YouTube/TikTok/Instagram/Facebook;
  // los datos solo van y vienen de tu Hoja de Google; nadie puede meter la web dentro de otra (clickjacking).
  const CSP = ["default-src 'self'", "script-src 'self' https://static.cloudflareinsights.com", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https://i.ytimg.com https://res.cloudinary.com",
    "frame-src https://www.youtube-nocookie.com https://www.tiktok.com https://www.instagram.com https://www.facebook.com",
    "connect-src 'self' blob: data: https://script.google.com https://script.googleusercontent.com https://cloudflareinsights.com", "font-src 'self'", "object-src 'none'",
    "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", "upgrade-insecure-requests"].join("; ");
  escribir("_headers", `/*\n  Content-Security-Policy: ${CSP}\n  X-Frame-Options: DENY\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()\n  Cross-Origin-Opener-Policy: same-origin\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/*.js\n  Cache-Control: public, max-age=0, must-revalidate\n/*.css\n  Cache-Control: public, max-age=0, must-revalidate\n/*.md\n  Content-Type: text/markdown; charset=utf-8\n`);

  // Comparativas que ya no existen → el comparador con esos dos productos. En español e inglés, que son las que Google llegó a conocer:
  // Cloudflare admite 2.000 redirecciones fijas. En los demás idiomas la 404 pinta la comparativa en el navegador.
  const fijas = new Set(rutas), redir = webs.slice(0, 2).flatMap((w) => ctx.window.COMPARATIVAS_ANTIGUAS.filter((k) => !fijas.has("vs/" + k + "/")).map((k) => {
    const par = w.N.parDeClave(k), pre = w.idioma === "es" ? "/" : "/" + w.idioma + "/";
    return par && `${pre}vs/${k}/ ${pre}comparar/?ids=${par.join(",")} 301`; }).filter(Boolean));
  if (redir.length > 2000) throw new Error(`${redir.length} redirecciones: Cloudflare Pages admite 2.000.`);
  escribir("_redirects", redir.join("\n") + "\n");

  const total = fs.readdirSync(SALIDA, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).length;
  if (total > 19500) throw new Error(`${total} archivos: Cloudflare Pages admite 20.000. Quita páginas antes de publicar.`);
  console.log(`${total} archivos (Cloudflare Pages admite 20.000).`);
  console.log(`Web generada en ./sitio: ${webs.map((w) => w.idioma + " " + w.rutas.length).join(", ")} páginas; ${enSitemap.reduce((a, r) => a + enGoogle(r).length, 0)} en el sitemap.`);

  if (process.argv.includes("--vista")) {
    const CFGh = Object.assign({}, CFG, { modoHash: true });
    const Nh = ctx.window.CatalogoNucleo.crear(CFGh, ctx.window.CATALOGO_BASE);
    Nh.construir(remotos.es);
    fs.writeFileSync(path.join(DIR, "vista-previa.html"), documento(Nh, Nh.pagina(""), { enLinea: true, ruta: "" }).replace('data-prerender="1"', ""));
    console.log("Vista previa: vista-previa.html");
  }
})();
