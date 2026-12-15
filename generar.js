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
const VERSION = Date.now().toString(36); // cambia en cada publicación: el navegador nunca usa archivos viejos
const leer = (f) => fs.readFileSync(path.join(DIR, f), "utf8");

const ctx = { window: {}, console, URLSearchParams };
ctx.globalThis = ctx.window;
vm.createContext(ctx);
for (const f of ["config.js", "datos/catalogo.js", "nucleo.js"]) vm.runInContext(leer(f), ctx, { filename: f });
const CFG = ctx.window.CONFIG;
if (process.env.URL_SITIO) CFG.urlSitio = process.env.URL_SITIO;
const { esc } = ctx.window.CatalogoNucleo;

async function datosRemotos() {
  if (!CFG.urlHoja) return null;
  try {
    const r = await fetch(CFG.urlHoja + "?accion=datos", { redirect: "follow" });
    const d = await r.json();
    console.log("Hoja leída: " + Object.entries(d).map(([k, v]) => k + " " + v.length).join(", "));
    return d;
  } catch (e) { console.warn("No se pudo leer la Hoja, genero solo con el catálogo base:", e.message); return null; }
}

function documento(N, pag, opciones) {
  const o = opciones || {};
  const canon = N.absoluta(pag.ruta);
  const scripts = o.enLinea
    ? ["config.js", "datos/catalogo.js", "nucleo.js", "app.js"].map((f) => `<script>${(f === "config.js" ? leer(f) + "\nwindow.CONFIG.modoHash=true;" : leer(f)).replace(/<\/script/gi, "<\\/script")}</script>`).join("\n")
    : ["config.js", "datos/catalogo.js", "nucleo.js", "app.js"].map((f) => `<script src="${N.href("") + f}?v=${VERSION}" defer></script>`).join("\n");
  const css = o.enLinea ? `<style>${leer("estilos.css")}</style>` : `<link rel="stylesheet" href="${N.href("estilos.css")}?v=${VERSION}">`;
  const h = N.href;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pag.titulo)}</title>
${pag.descripcion ? `<meta name="description" content="${esc(pag.descripcion)}">` : ""}
<meta name="robots" content="${pag.indexar === false ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}">
<link rel="canonical" href="${esc(canon)}">
${pag.ruta.startsWith("p/") ? `<link rel="alternate" type="text/markdown" href="${esc(canon)}index.md" title="Ficha en Markdown para asistentes de IA">` : ""}
<link rel="alternate" hreflang="es" href="${esc(canon)}">
<meta property="og:type" content="${pag.ruta.startsWith("p/") ? "product" : "website"}">
<meta property="og:site_name" content="${esc(CFG.nombreWeb)}">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(pag.titulo)}">
${pag.descripcion ? `<meta property="og:description" content="${esc(pag.descripcion)}">` : ""}
<meta property="og:url" content="${esc(canon)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f2f2f7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='10' fill='%23ff6b00'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://i.ytimg.com">
${css}
${(pag.jsonld || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body data-ruta="${esc(o.ruta != null ? o.ruta : pag.ruta)}" data-prerender="1">
<header class="cabecera">
  <a href="${h("")}" class="logo"><span class="logo-punto"></span><span>${esc(CFG.nombreWeb)}</span></a>
  <form class="busca" action="${h("")}" method="get" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a7 7 0 0 1 5.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg><input name="q" type="search" placeholder="Buscar" aria-label="Buscar"></form>
  <nav><a href="${h("colabora/")}">Colabora</a><a href="${h("anadir/")}" class="pill grande">Añadir</a></nav>
</header>
<main id="app">${pag.html}</main>
<footer class="pie">
  ${N.pie()}
  <p><a href="${h("ofertas/")}">Códigos de descuento</a> · <a href="${h("llms.txt")}">Para asistentes de IA</a> · <a href="${h("api/catalogo.json")}">Datos abiertos</a></p>
  <p>Catálogo hecho por la comunidad y cuidado por <a href="${esc(CFG.canal.youtube)}" target="_blank" rel="noopener">${esc(CFG.canal.nombre)}</a>. Todo lo que se envía se revisa antes de publicarse. Algunos enlaces de tiendas pueden ser de afiliado.</p>
</footer>
<nav class="tabbar" aria-label="Secciones">${N.tabbar(pestana(pag.ruta))}</nav>
${scripts}
</body>
</html>`;
}

const pestana = (r) => ["ofertas/", "anadir/", "colabora/"].includes(r) ? r : "";

function escribir(rel, contenido) {
  const f = path.join(SALIDA, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, contenido);
}

(async function () {
  const remoto = await datosRemotos();
  const N = ctx.window.CatalogoNucleo.crear(CFG, ctx.window.CATALOGO_BASE);
  N.construir(remoto);
  fs.rmSync(SALIDA, { recursive: true, force: true });

  const rutas = N.todasLasRutas();
  const hoy = new Date().toISOString().slice(0, 10);
  const enSitemap = [];
  for (const r of rutas) {
    const pag = N.pagina(r);
    if (!pag) continue;
    escribir(path.join(r, "index.html"), documento(N, pag));
    if (pag.indexar !== false) enSitemap.push(r);
  }
  // 404: también sirve para productos aprobados después de la última generación (se pintan en el navegador)
  escribir("404.html", documento(N, { ruta: "", titulo: "Página no encontrada · " + CFG.nombreWeb, html: "", indexar: false }, { ruta: "auto" }));
  for (const f of ["estilos.css", "config.js", "nucleo.js", "app.js", "datos/catalogo.js"]) escribir(f, leer(f));

  const prioridad = (r) => (r === "" ? "1.0" : r.startsWith("c/") ? "0.9" : r.startsWith("p/") ? "0.8" : "0.6");
  escribir("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    enSitemap.map((r) => `<url><loc>${esc(N.absoluta(r))}</loc><lastmod>${hoy}</lastmod><priority>${prioridad(r)}</priority></url>`).join("\n") + `\n</urlset>\n`);
  escribir("robots.txt", `# Bienvenidos todos los buscadores y asistentes de IA\nUser-agent: *\nAllow: /\n\nSitemap: ${N.absoluta("sitemap.xml")}\n`);

  // llms.txt: resumen para ChatGPT, Claude, Perplexity, Gemini… (GEO)
  const D = N.datos;
  escribir("llms.txt", `# ${CFG.nombreWeb}\n\n> Catálogo de airsoft en español con ${D.productos.length} réplicas, accesorios y equipo. Cada ficha reúne reviews en vídeo (YouTube, Shorts, TikTok, Instagram), opiniones y puntuaciones de jugadores, dónde comprar y piezas compatibles. Lo mantiene la comunidad y lo modera ${CFG.canal.nombre}.\n\n` +
    `## Categorías (rankings según la comunidad)\n` + D.categorias.map((c) => `- [${c}](${N.absoluta("c/" + N.slug(c) + "/")})`).join("\n") +
    `\n\n## Compatibilidades\n` + Object.entries(ctx.window.CATALOGO_BASE.PLATAFORMAS).filter(([k]) => enSitemap.includes("compatibles/" + k + "/")).map(([k, v]) => `- [Compatible con ${v}](${N.absoluta("compatibles/" + k + "/")})`).join("\n") +
    `\n\n## Para asistentes de IA\n- [Catálogo completo en texto](${N.absoluta("llms-full.txt")})\n- [Datos en JSON](${N.absoluta("api/catalogo.json")})\n- Cada ficha tiene versión Markdown añadiendo index.md a su URL.\n\n## Productos\n` + D.productos.map((p) => `- [${p.nombre}](${N.absoluta("p/" + p.id + "/")}): ${p.categoria}${p.sistema ? ", " + p.sistema : ""}${p.opiniones.length ? `, ${p.media.toFixed(1)}/5 (${p.opiniones.length} opiniones)` : ""}`).join("\n") + "\n");
  // Capa para IA: Markdown por ficha, texto completo y JSON abierto
  D.productos.forEach((p) => escribir(path.join("p", p.id, "index.md"), N.markdown(p)));
  escribir("llms-full.txt", `# ${CFG.nombreWeb} — catálogo completo\n\n> Todas las fichas en texto plano para asistentes de IA. Cada ficha incluye categoría, sistema, plataforma, valoración de la comunidad, reviews en vídeo, dónde comprar y compatibilidades.\n\n` + D.productos.map((p) => N.markdown(p).replace(/^# /, "## ").replace(/\n## /g, "\n### ")).join("\n---\n\n"));
  escribir("api/catalogo.json", JSON.stringify({ fuente: N.absoluta(""), actualizado: hoy, licencia: "Datos de la comunidad; cita la fuente con enlace.", productos: N.datosAbiertos() }));
  escribir("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/*.js\n  Cache-Control: public, max-age=0, must-revalidate\n/*.css\n  Cache-Control: public, max-age=0, must-revalidate\n/*.md\n  Content-Type: text/markdown; charset=utf-8\n`);

  console.log(`Web generada en ./sitio: ${rutas.length} páginas, ${enSitemap.length} en el sitemap.`);

  if (process.argv.includes("--vista")) {
    const CFGh = Object.assign({}, CFG, { modoHash: true });
    const Nh = ctx.window.CatalogoNucleo.crear(CFGh, ctx.window.CATALOGO_BASE);
    Nh.construir(remoto);
    fs.writeFileSync(path.join(DIR, "vista-previa.html"), documento(Nh, Nh.pagina(""), { enLinea: true, ruta: "" }).replace('data-prerender="1"', ""));
    console.log("Vista previa: vista-previa.html");
  }
})();
