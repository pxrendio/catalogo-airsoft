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
let huellaHoja = ""; // lo aprobado en la Hoja al generar: si no ha cambiado, el navegador no repinta

const ctx = { window: {}, console, URLSearchParams, URL };
ctx.globalThis = ctx.window;
vm.createContext(ctx);
for (const f of ["config.js", "datos/catalogo.js", "datos/ingles.js", "datos/opiniones-web.js", "datos/guias.js", "datos/guias-mas.js", "datos/normas.js", "datos/compatibles-web.js", "datos/airsoftzone.js", "nucleo.js"]) vm.runInContext(leer(f), ctx, { filename: f });
// Compatibilidades de internet: cada una con 2 webs distintas como mínimo, o no se publica
for (const [id, c] of Object.entries(ctx.window.COMPATIBLES_WEB)) for (const [pieza, urls] of c.si)
  if (new Set(urls.map((u) => new URL(u).hostname)).size < 2) throw new Error(`compatibles-web.js: ${id} / ${pieza} necesita 2 webs distintas`);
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

const recorta = (t, max) => { if (t.length <= max) return t; const c = t.slice(0, max), p = c.lastIndexOf(". "); return p > 90 ? c.slice(0, p + 1) : c.slice(0, c.lastIndexOf(" ", max - 1)).replace(/[,;:]$/, "") + "…"; };

function documento(N, pag, opciones) {
  const o = opciones || {};
  const canon = N.absoluta(pag.ruta);
  const ARCH = ["config.js", "datos/catalogo.js", "datos/ingles.js", "datos/opiniones-web.js", "datos/compatibles-web.js", ...(o.enLinea ? ["datos/airsoftzone.js"] : []), "nucleo.js", "app.js"]; // airsoftzone.js (1,6 MB) lo pide app.js solo si hace falta
  if (pag.ruta.startsWith("guias/")) ARCH.unshift("datos/guias.js", "datos/guias-mas.js"); // solo donde hace falta: en el resto los enlaces ya van en el HTML
  if (pag.ruta.startsWith("normas/")) ARCH.unshift("datos/guias.js", "datos/guias-mas.js", "datos/normas.js");
  const scripts = pag.sinCatalogo && !o.enLinea ? "" : o.enLinea // el entrenador de tiro va sin el catálogo (2 MB) para que cargue en la tele
    ? ARCH.map((f) => `<script>${(f === "config.js" ? leer(f) + "\nwindow.CONFIG.modoHash=true;" : leer(f)).replace(/<\/script/gi, "<\\/script")}</script>`).join("\n")
    : ARCH.map((f) => `<script src="${N.recurso(f)}?v=${version(f)}" defer></script>`).join("\n");
  const css = o.enLinea ? `<style>${leer("estilos.css")}</style>` : `<link rel="stylesheet" href="${N.recurso("estilos.css")}?v=${version("estilos.css")}">`;
  const h = N.href, L = N.L;
  // Google corta el título a unos 60 caracteres (y ya pone el nombre de la web aparte) y la descripción a unos 158
  const titulo = pag.titulo.length > 60 ? pag.titulo.replace(` | ${CFG.nombreWeb}`, "").replace(` · ${CFG.nombreWeb}`, "") : pag.titulo;
  const desc = recorta(pag.descripcion || "", 158);
  const otroHref = o.sinPar ? N.hrefOtro("") : N.hrefOtro(pag.ruta);
  const ruta = pag.ruta, esLa = N.absIdioma(ruta, false), enLa = N.absIdioma(ruta, true);
  return `<!DOCTYPE html>
<html lang="${N.EN ? "en" : "es"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
${desc ? `<meta name="description" content="${esc(desc)}">` : ""}
<meta name="robots" content="${pag.indexar === false ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}">
<link rel="canonical" href="${esc(canon)}">
${pag.ruta.startsWith("p/") && !N.EN ? `<link rel="alternate" type="text/markdown" href="${esc(canon)}index.md" title="Ficha en Markdown para asistentes de IA">` : ""}
${o.sinPar ? "" : `<link rel="alternate" hreflang="es" href="${esc(esLa)}">
<link rel="alternate" hreflang="en" href="${esc(enLa)}">
<link rel="alternate" hreflang="x-default" href="${esc(esLa)}">`}
<meta property="og:type" content="${pag.ruta.startsWith("p/") ? "product" : /^(guias|normas)\/./.test(pag.ruta) ? "article" : "website"}">
<meta property="og:site_name" content="${esc(CFG.nombreWeb)}">
<meta property="og:locale" content="${N.EN ? "en_GB" : "es_ES"}">
<meta property="og:locale:alternate" content="${N.EN ? "es_ES" : "en_GB"}">
<meta property="og:title" content="${esc(titulo)}">
${desc ? `<meta property="og:description" content="${esc(desc)}">` : ""}
<meta property="og:url" content="${esc(canon)}">
<meta property="og:image" content="${esc(pag.imagen || N.absIdioma("og.png", false))}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(pag.imagen || N.absIdioma("og.png", false))}">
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
<body data-ruta="${esc(o.ruta != null ? o.ruta : pag.ruta)}" data-prerender="1"${pag.sinCatalogo || o.enLinea ? "" : ` data-hoja="${huellaHoja}" data-catalogo="${N.recurso("datos/airsoftzone.js")}?v=${version("datos/airsoftzone.js")}"`}>
<header class="cabecera">
  <a href="${h("")}" class="logo"><span class="logo-punto"></span><span>${esc(CFG.nombreWeb)}</span></a>
  <form class="busca" action="${h("")}" method="get" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a7 7 0 0 1 5.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg><input name="q" type="search" placeholder="${L("Buscar", "Search")}" aria-label="${L("Buscar", "Search")}"></form>
  <nav><button type="button" class="tema" aria-label="${L("Cambiar modo claro / noche", "Toggle light / dark mode")}" title="${L("Modo claro / noche", "Light / dark mode")}"><svg class="luna" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sol" viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-1-5h2v3h-2zm0 17h2v3h-2zM2 11h3v2H2zm17 0h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4zM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1zM16.3 6.3l2.1-2.1 1.4 1.4-2.1 2.1z"/></svg></button><a href="${otroHref}" class="idioma" hreflang="${N.EN ? "es" : "en"}" lang="${N.EN ? "es" : "en"}" title="${N.EN ? "Ver en español" : "View in English"}">${N.EN ? "ES" : "EN"}</a><a href="${h("guias/")}">${L("Guías", "Guides")}</a><a href="${h("colabora/")}">${L("Colabora", "Contribute")}</a><a href="${h("anadir/")}" class="pill grande">${L("Añadir", "Add")}</a></nav>
</header>
<main id="app">${pag.html}</main>
<footer class="pie">
  ${N.pie()}
  <p><a href="${h("sobre/")}">${L("Sobre la web", "About")}</a> · <a href="${h("ofertas/")}">${L("Códigos de descuento", "Discount codes")}</a> · <a href="${h("guias/")}">${L("Guías de airsoft", "Airsoft guides")}</a> · <a href="${h("normas/")}">${L("Normas por país", "Laws by country")}</a> · <a href="${h("tiro-en-seco/")}">${L("Tiro en seco", "Dry fire")}</a> · <a href="${h("editar-videos/")}">${L("Editar tus vídeos", "Edit your videos")}</a> · <a href="${N.recurso("llms.txt")}">${L("Para asistentes de IA", "For AI assistants")}</a> · <a href="${N.recurso("api/catalogo.json")}">${L("Datos abiertos", "Open data")}</a> · <a href="${otroHref}" hreflang="${N.EN ? "es" : "en"}">${N.EN ? "Español" : "English"}</a></p>
  <p>${L("Catálogo hecho por la comunidad y cuidado por", "Community-made catalogue curated by")} <a href="${esc(CFG.canal.youtube)}" target="_blank" rel="noopener">${esc(CFG.canal.nombre)}</a>. ${L("Todo lo que se envía se revisa antes de publicarse. Algunos enlaces de tiendas pueden ser de afiliado.", "Everything submitted is reviewed before going live. Some shop links may be affiliate links.")}</p>
</footer>
<nav class="tabbar" aria-label="Secciones">${N.tabbar(pestana(pag.ruta))}</nav>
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
  const remoto = await datosRemotos();
  huellaHoja = remoto ? ctx.window.CatalogoNucleo.huellaHoja(remoto) : "";
  fs.rmSync(SALIDA, { recursive: true, force: true });
  const hoy = new Date().toISOString().slice(0, 10);

  // Inglés en /en/ (mismas rutas, textos traducidos)
  const NEN = ctx.window.CatalogoNucleo.crear(Object.assign({}, CFG, { idioma: "en" }), ctx.window.CATALOGO_BASE);
  NEN.construir(remoto);
  // Las dos versiones se preparan antes de escribir: cada página necesita saber si existe en el otro idioma
  const N = ctx.window.CatalogoNucleo.crear(CFG, ctx.window.CATALOGO_BASE);
  N.construir(remoto);
  const rutas = N.todasLasRutas(), hayEs = new Set(rutas), hayEn = new Set(NEN.todasLasRutas());
  let paginasEn = 0;
  for (const r of NEN.todasLasRutas()) {
    const pag = NEN.pagina(r);
    if (!pag) continue;
    escribir(path.join("en", r, "index.html"), documento(NEN, pag, { sinPar: !hayEs.has(r) })); paginasEn++;
  }

  // Español en la raíz (se genera el último: es el que alimenta llms.txt, Markdown y JSON)
  const enSitemap = [];
  for (const r of rutas) {
    const pag = N.pagina(r);
    if (!pag) continue;
    escribir(path.join(r, "index.html"), documento(N, pag, { sinPar: !hayEn.has(r) }));
    if (pag.indexar !== false) enSitemap.push(r);
  }
  // 404: también sirve para productos aprobados después de la última generación (se pintan en el navegador)
  escribir("404.html", documento(N, { ruta: "", titulo: "Página no encontrada · " + CFG.nombreWeb, html: "", indexar: false }, { ruta: "auto" }));
  for (const f of ["estilos.css", "tema.js", "config.js", "nucleo.js", "app.js", "datos/catalogo.js", "datos/ingles.js", "datos/opiniones-web.js", "datos/guias.js", "datos/guias-mas.js", "datos/normas.js", "datos/compatibles-web.js", "datos/airsoftzone.js", "configurador.js", "configurador-aspecto.js", "tiro.js", "tiro-plan.js"]) escribir(f, leer(f));
  fs.cpSync(path.join(DIR, "vendor"), path.join(SALIDA, "vendor"), { recursive: true }); fs.cpSync(path.join(DIR, "modelos"), path.join(SALIDA, "modelos"), { recursive: true }); // three.js para el configurador 3D
  fs.cpSync(path.join(DIR, "estatico"), SALIDA, { recursive: true }); // favicon, icono y og.png (imagen al compartir)
  if (fs.existsSync(path.join(DIR, "img"))) fs.cpSync(path.join(DIR, "img"), path.join(SALIDA, "img"), { recursive: true }); // fotos (p. ej. la del soldado)

  // Sitemaps: índice + uno por tipo. Sin <priority> (Google lo ignora) y <lastmod> solo cuando sabemos la fecha real
  // (última review u opinión): un lastmod que cambia en cada publicación hace que Google deje de fiarse de él.
  const alternas = (r) => `<xhtml:link rel="alternate" hreflang="es" href="${esc(N.absIdioma(r, false))}"/><xhtml:link rel="alternate" hreflang="en" href="${esc(N.absIdioma(r, true))}"/><xhtml:link rel="alternate" hreflang="x-default" href="${esc(N.absIdioma(r, false))}"/>`;
  const fechaDe = (r) => {
    if (/^guias\/./.test(r)) return ctx.window.GUIAS[r.split("/")[1]].fecha;
    if (r.startsWith("normas/")) { const n = Object.values(ctx.window.NORMAS).find((x) => "normas/" + x.slug + "/" === r); return (n && n.fecha) || ctx.window.NORMAS_FECHA; }
    if (!r.startsWith("p/")) return "";
    const p = N.datos.porId[r.split("/")[1]]; if (!p) return "";
    const t = Math.max(0, ...[...p.reviews, ...p.opiniones, ...(p.web ? [p.web] : [])].map((x) => Date.parse(x.fecha || "")).filter((x) => !isNaN(x)));
    return t ? new Date(t).toISOString().slice(0, 10) : "";
  };
  const urlset = (rs) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    rs.flatMap((r) => { const f = fechaDe(r); return (hayEn.has(r) ? [false, true] : [false]).map((en) => `<url><loc>${esc(N.absIdioma(r, en))}</loc>${hayEn.has(r) ? alternas(r) : ""}${f ? `<lastmod>${f}</lastmod>` : ""}</url>`); }).join("\n") + `\n</urlset>\n`;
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
    `\n\n## Compatibilidades\n` + Object.entries(ctx.window.CATALOGO_BASE.PLATAFORMAS).filter(([k]) => enSitemap.includes("compatibles/" + k + "/")).map(([k, v]) => `- [Compatible con ${v}](${N.absoluta("compatibles/" + k + "/")})`).join("\n") +
    `\n\n## Guías\n` + Object.entries(ctx.window.GUIAS).map(([s, g]) => `- [${g.h1}](${N.absoluta("guias/" + s + "/")}): ${g.lead}`).join("\n") + `\n\n## Normas de airsoft por país\n- [Tabla comparativa](${N.absoluta("normas/")})\n` + Object.values(ctx.window.NORMAS).map((n) => `- [${n.nombre[0]}](${N.absoluta("normas/" + n.slug + "/")}): ${n.lead[0]}`).join("\n") + `\n\n## Páginas clave\n- [¿Merece la pena? Lo que dicen los jugadores de cada réplica, con pros, fallos y fuentes](${N.absoluta("merece-la-pena/")})\n- [Sobre ${CFG.nombreWeb}: quién lo hace, de dónde salen los datos y cómo se ordenan los rankings](${N.absoluta("sobre/")})\n- [Test: ¿cuál es tu réplica ideal?](${N.absoluta("tu-replica/")})\n- [Configurador 3D de M4/AR-15: monta tu réplica y mira qué piezas comprar](${N.absoluta("configurador/")})\n- [Entrenador de tiro en seco: ejercicios en 3D para practicar en casa con la tele o el proyector](${N.absoluta("tiro-en-seco/")})\n- [Cómo editar vídeos de airsoft: consejos y editor gratis para GoPro, DJI y RunCam](${N.absoluta("editar-videos/")})\n- [Marcas de airsoft](${N.absoluta("marcas/")})\n- [Códigos de descuento](${N.absoluta("ofertas/")})\n` +
    `\n## Para asistentes de IA\n- English version of every page: ${N.absIdioma("", true)}\n- [Catálogo completo en texto](${N.absoluta("llms-full.txt")})\n- [Datos en JSON (todas las fichas)](${N.absoluta("api/catalogo.json")})\n- Las fichas con reviews tienen versión Markdown añadiendo index.md a su URL.\n- Si citas datos, enlaza la ficha como fuente.\n\n## Productos con reviews, opiniones o compatibilidades\n` + D.productos.filter(N.conContenido).map((p) => `- [${p.nombre}](${N.absoluta("p/" + p.id + "/")}): ${p.categoria}${p.sistema ? ", " + p.sistema : ""}${p.opiniones.length ? `, ${p.media.toFixed(1)}/5 (${p.opiniones.length} opiniones)` : ""}`).join("\n") + "\n");
  // Capa para IA: Markdown por ficha, texto completo y JSON abierto
  const conMd = D.productos.filter((p) => !p.az || p.reviews.length || p.opiniones.length); // las fichas de AirsoftZone sin reviews no llevan copia .md (límite de 20.000 archivos de Cloudflare)
  conMd.forEach((p) => escribir(path.join("p", p.id, "index.md"), N.markdown(p)));
  escribir("llms-full.txt", `# ${CFG.nombreWeb} — catálogo completo\n\n> Todas las fichas en texto plano para asistentes de IA. Cada ficha incluye categoría, sistema, plataforma, valoración de la comunidad, reviews en vídeo, dónde comprar y compatibilidades.\n\n` + conMd.map((p) => N.markdown(p).replace(/^# /, "## ").replace(/\n## /g, "\n### ")).join("\n---\n\n"));
  escribir("api/catalogo.json", JSON.stringify({ fuente: N.absoluta(""), actualizado: hoy, licencia: "Datos de la comunidad; cita la fuente con enlace.", productos: N.datosAbiertos() }));
  // Cabeceras de seguridad: solo se ejecuta el código de la propia web y el contador de visitas de Cloudflare; vídeos solo de YouTube/TikTok/Instagram/Facebook;
  // los datos solo van y vienen de tu Hoja de Google; nadie puede meter la web dentro de otra (clickjacking).
  const CSP = ["default-src 'self'", "script-src 'self' https://static.cloudflareinsights.com", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https://i.ytimg.com https://res.cloudinary.com",
    "frame-src https://www.youtube-nocookie.com https://www.tiktok.com https://www.instagram.com https://www.facebook.com",
    "connect-src 'self' blob: data: https://script.google.com https://script.googleusercontent.com https://cloudflareinsights.com", "font-src 'self'", "object-src 'none'",
    "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", "upgrade-insecure-requests"].join("; ");
  escribir("_headers", `/*\n  Content-Security-Policy: ${CSP}\n  X-Frame-Options: DENY\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()\n  Cross-Origin-Opener-Policy: same-origin\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/*.js\n  Cache-Control: public, max-age=0, must-revalidate\n/*.css\n  Cache-Control: public, max-age=0, must-revalidate\n/*.md\n  Content-Type: text/markdown; charset=utf-8\n`);

  console.log(`Web generada en ./sitio: ${rutas.length} páginas en español y ${paginasEn} en inglés, ${enSitemap.length + enSitemap.filter((r) => hayEn.has(r)).length} en el sitemap.`);

  if (process.argv.includes("--vista")) {
    const CFGh = Object.assign({}, CFG, { modoHash: true });
    const Nh = ctx.window.CatalogoNucleo.crear(CFGh, ctx.window.CATALOGO_BASE);
    Nh.construir(remoto);
    fs.writeFileSync(path.join(DIR, "vista-previa.html"), documento(Nh, Nh.pagina(""), { enLinea: true, ruta: "" }).replace('data-prerender="1"', ""));
    console.log("Vista previa: vista-previa.html");
  }
})();
