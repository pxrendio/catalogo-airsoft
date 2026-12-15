/* Catálogo Airsoft — núcleo compartido.
 * Lo usan el navegador (app.js) y el generador de páginas (generar.js),
 * así lo que ve Google y lo que ve la gente es exactamente lo mismo. */
(function (raiz) {
  "use strict";

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const lista = (v) => Array.isArray(v) ? v : String(v || "").split(/[,;]/).map((x) => x.trim()).filter(Boolean);
  const urlSegura = (u) => /^https?:\/\/[^\s"'<>]+$/i.test(String(u || "").trim()) ? String(u).trim() : "";
  const estrellas = (n) => { const r = Math.round(n); return "★★★★★".slice(0, r) + "☆☆☆☆☆".slice(0, 5 - r); };
  const plural = (n, s, p) => n + " " + (n === 1 ? s : (p || s + "s"));

  const SISTEMAS = {
    "AEG": "eléctrico (AEG): funciona con batería y un gearbox con motor, pistón y muelle",
    "AEP": "eléctrico de pistola (AEP): batería pequeña, ideal para empezar o para jugar con frío",
    "GBB": "de gas con retroceso (GBB): usa green gas o propano y la corredera o el cerrojo se mueve al disparar",
    "Gas": "de gas: usa green gas o propano",
    "CO2": "de CO2: usa cápsulas de 12 g, rinde bien con frío",
    "Muelle": "de muelle: se arma a mano en cada disparo, muy fiable y preciso",
    "HPA": "de aire comprimido (HPA): una botella externa alimenta un motor neumático, muy regular"
  };

  function crear(CFG, BASE) {
    const PLAT = BASE.PLATAFORMAS;
    const nombreWeb = CFG.nombreWeb || "Catálogo Airsoft";
    const href = (r) => CFG.modoHash ? "#/" + r : (CFG.rutaBase || "/") + r;
    const absoluta = (r) => (CFG.urlSitio || "").replace(/\/$/, "") + "/" + r;
    let D = null;

    // ---------- datos ----------
    function construir(remoto) {
      const productos = BASE.productos.map((p) => ({ ...p, tiendas: [...(p.tiendas || [])], comunidad: false }));
      const porId = {};
      productos.forEach((p) => (porId[p.id] = p));
      const r = remoto || {};
      const revRemotas = [...(r.reviews || [])];
      const ofertasGenerales = [];

      (r.productos || []).forEach((x) => {
        if (!x.marca && !x.modelo) return;
        const id = slug(x.marca + " " + x.modelo);
        if (urlSegura(x.review)) revRemotas.push({ producto: id, url: x.review, autor: x.vendedor || "" });
        const tienda = urlSegura(x.enlace_compra) ? { nombre: x.vendedor || "Web del vendedor", url: x.enlace_compra, precio: x.precio } : null;
        if (porId[id]) { // producto ya existente: suma tienda y completa datos que falten
          const e = porId[id]; if (tienda) e.tiendas.push(tienda);
          ["material", "color", "sistema", "descripcion"].forEach((k) => { if (!e[k] && x[k]) e[k] = String(x[k]); });
          lista(x.plataformas).forEach((k) => { if (PLAT[k] && !e.plataformas.includes(k)) e.plataformas.push(k); });
          return;
        }
        const p = { id, categoria: x.categoria || "Otros accesorios", marca: String(x.marca || ""), modelo: String(x.modelo || ""), sistema: String(x.sistema || ""), material: String(x.material || ""), color: String(x.color || ""),
          plataformas: lista(x.plataformas).filter((k) => PLAT[k]), descripcion: String(x.descripcion || ""), tiendas: tienda ? [tienda] : [], comunidad: true };
        productos.push(p); porId[id] = p;
      });
      (r.tiendas || []).forEach((t) => {
        const p = t.producto ? porId[t.producto] : null;
        if (t.caduca && new Date(t.caduca) < new Date()) return; // oferta caducada
        const x = { nombre: t.nombre, url: urlSegura(t.url), precio: t.precio, codigo: t.codigo, nota: t.oferta, caduca: t.caduca };
        if (p && x.url) p.tiendas.push(x);
        else if (!t.producto && (x.url || x.codigo)) ofertasGenerales.push(x);
      });

      productos.forEach((p) => { p.reviews = []; p.opiniones = []; p.compat = []; p.catSlug = slug(p.categoria); });
      [...BASE.reviews, ...revRemotas].forEach((v) => { if (porId[v.producto] && urlSegura(v.url)) porId[v.producto].reviews.push(v); });
      [...BASE.opiniones, ...(r.opiniones || [])].forEach((o) => { if (porId[o.producto] && +o.estrellas >= 1 && +o.estrellas <= 5) porId[o.producto].opiniones.push(o); });
      [...BASE.compatibilidades, ...(r.compatibilidades || [])].forEach((c) => {
        if (!porId[c.producto_a] || !porId[c.producto_b] || c.producto_a === c.producto_b) return;
        porId[c.producto_a].compat.push({ id: c.producto_b, nota: c.nota });
        porId[c.producto_b].compat.push({ id: c.producto_a, nota: c.nota });
      });
      productos.forEach((p) => {
        const n = p.opiniones.length, suma = p.opiniones.reduce((a, o) => a + +o.estrellas, 0);
        p.media = n ? suma / n : 0;
        p.puntuacion = (3 * 3.5 + suma) / (3 + n); // media bayesiana: dos opiniones de 5 no ganan a cincuenta de 4,8
        p.nombre = (p.marca + " " + p.modelo).trim();
        p.texto = norm([p.marca, p.modelo, p.categoria, p.sistema, p.material, p.color, p.descripcion, ...p.plataformas.map((x) => PLAT[x] || x)].join(" "));
      });
      const categorias = [...new Set(productos.map((p) => p.categoria))];
      const marcas = {};
      productos.forEach((p) => { const s = slug(p.marca); if (s && p.marca !== "Varios") (marcas[s] = marcas[s] || { nombre: p.marca, n: 0 }).n++; });
      D = { productos, porId, categorias, marcas, ofertasGenerales };
      return D;
    }

    const ordenar = (arr, orden) => arr.slice().sort({
      valorados: (a, b) => b.puntuacion - a.puntuacion || b.reviews.length - a.reviews.length || a.nombre.localeCompare(b.nombre),
      reviews: (a, b) => b.reviews.length - a.reviews.length || b.puntuacion - a.puntuacion || a.nombre.localeCompare(b.nombre),
      az: (a, b) => a.nombre.localeCompare(b.nombre)
    }[orden || "valorados"]);

    const buscar = (q) => { const w = norm(q).split(/\s+/).filter(Boolean); return D.productos.filter((p) => w.every((x) => p.texto.includes(x))); };
    const porCategoria = (catSlug, sisSlug) => D.productos.filter((p) => p.catSlug === catSlug && (!sisSlug || slug(p.sistema) === sisSlug));
    const nombreCat = (catSlug) => D.categorias.find((c) => slug(c) === catSlug);
    const sistemasDe = (arr) => [...new Set(arr.map((p) => p.sistema).filter(Boolean))].sort();

    const CATS_REPLICA = ["Fusiles de asalto", "Subfusiles", "DMR y francotirador", "Pistolas", "Escopetas"];
    const esReplica = (p) => CATS_REPLICA.includes(p.categoria);
    function compatibles(p) {
      const mias = new Set(p.plataformas.filter((x) => x !== "jugador" && x !== "cabeza"));
      const grupos = {};
      const añadir = (o, nota) => { (grupos[o.categoria] = grupos[o.categoria] || new Map()).set(o.id, { o, nota }); };
      p.compat.forEach((c) => añadir(D.porId[c.id], c.nota || "Indicado por la comunidad"));
      if (mias.size) ordenar(D.productos).forEach((o) => {
        // automático solo entre réplica ↔ pieza/accesorio (dos réplicas no son "compatibles", son alternativas)
        if (o.id === p.id || o.categoria === p.categoria || esReplica(o) === esReplica(p)) return;
        const comun = o.plataformas.filter((x) => mias.has(x));
        if (comun.length && !(grupos[o.categoria] && grupos[o.categoria].has(o.id))) añadir(o, PLAT[comun[0]] || comun[0]);
      });
      return grupos;
    }
    const parecidos = (p) => ordenar(D.productos.filter((o) => o.id !== p.id && o.categoria === p.categoria &&
      (o.sistema === p.sistema || o.plataformas.some((x) => p.plataformas.includes(x) && x !== "jugador")))).slice(0, 6);

    // ---------- vídeos ----------
    function video(url) {
      const u = String(url); let m;
      if ((m = u.match(/youtube\.com\/shorts\/([\w-]{6,})/))) return { red: "YouTube Shorts", vertical: true, yt: m[1] };
      if ((m = u.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:embed|live)\/)([\w-]{6,})/))) return { red: "YouTube", vertical: false, yt: m[1] };
      if ((m = u.match(/tiktok\.com\/.*video\/(\d+)/))) return { red: "TikTok", vertical: true, src: "https://www.tiktok.com/embed/v2/" + m[1] };
      if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/))) return { red: "Instagram", vertical: true, src: "https://www.instagram.com/" + (m[1] === "p" ? "p" : "reel") + "/" + m[2] + "/embed" };
      if (/facebook\.com|fb\.watch/.test(u)) return { red: "Facebook", vertical: false, src: "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(u) };
      return { red: "Vídeo", enlace: true };
    }
    function htmlVideo(v, p) {
      const i = video(v.url);
      const pie = `<p class="video-pie">${esc(i.red)}${v.autor ? " · " + esc(v.autor) : ""}</p>`;
      const alt = "Review de " + p.nombre + (v.autor ? " por " + v.autor : "");
      if (i.enlace) return `<div><a class="enlace-video" href="${esc(v.url)}" target="_blank" rel="noopener nofollow">▶ ${esc(alt)}</a></div>`;
      const caja = i.vertical ? "vertical" : "horizontal";
      const dentro = i.yt
        ? `<button class="yt" data-src="https://www.youtube-nocookie.com/embed/${esc(i.yt)}?autoplay=1" aria-label="Reproducir ${esc(alt)}"><img src="https://i.ytimg.com/vi/${esc(i.yt)}/hqdefault.jpg" alt="${esc(alt)}" loading="lazy" width="480" height="360"><span class="play">▶</span></button>`
        : `<iframe src="${esc(i.src)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${esc(alt)}"></iframe>`;
      return `<div style="${i.vertical ? "" : "grid-column:1/-1"}"><div class="video ${caja}">${dentro}</div>${pie}</div>`;
    }

    // ---------- piezas ----------
    // ---------- iconos por categoría (estilo iOS: glifo blanco sobre cuadrado de color) ----------
    const G = {
      rifle: "M1 8h14l1.5-2H23v4h-3.5l-1 1.2H16V13l-2.2 5h-2.8l1.2-5H8.5l-1 3.5H4.6l1-3.5H1z",
      smg: "M2 7.5h13l1.3-1.5H22V10h-3.5v2h-3.2L13.5 18h-3l1-6H9l-.6 2.6H5.7l.6-2.6H2z",
      dmr: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zm0 2a6.5 6.5 0 0 1 6.4 5.5H15v2h3.4A6.5 6.5 0 0 1 13 18.4V15h-2v3.4A6.5 6.5 0 0 1 5.6 13H9v-2H5.6A6.5 6.5 0 0 1 11 5.6V9h2V5.6z",
      pistola: "M3 6h18v4.5h-7.5l-.8 1.8h-2.2L8.8 19H5l2-7.2H3z",
      escopeta: "M6 5h4v14H6zM14 5h4v14h-4zM6 15h4v1.2H6zm8 0h4v1.2h-4z",
      granada: "M12 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm-1-4h4l1.5 2.2-2 1.3L13.4 5H11z",
      cargador: "M8 3h7l1 4-1.2 13H8.8L9.7 7z",
      bateria: "M3 8h15v8H3zm15 2.5h2.5v3H18zM5 10v4h4v-4z",
      hopup: "M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm0 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
      engranaje: "M10.5 2h3l.5 2.6 1.8.8 2.2-1.5 2.1 2.1-1.5 2.2.8 1.8 2.6.5v3l-2.6.5-.8 1.8 1.5 2.2-2.1 2.1-2.2-1.5-1.8.8-.5 2.6h-3l-.5-2.6-1.8-.8-2.2 1.5-2.1-2.1 1.5-2.2-.8-1.8L2 13.5v-3l2.6-.5.8-1.8-1.5-2.2 2.1-2.1 2.2 1.5 1.8-.8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
      mira: "M11 2h2v4.1A6 6 0 0 1 17.9 11H22v2h-4.1A6 6 0 0 1 13 17.9V22h-2v-4.1A6 6 0 0 1 6.1 13H2v-2h4.1A6 6 0 0 1 11 6.1zm1 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z",
      linterna: "M3 9h10l4-3h4v12h-4l-4-3H3z",
      escudo: "M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z",
      chaleco: "M7 3h3l2 3 2-3h3l3 4v13H4V7zm1 8v2h8v-2z",
      ropa: "M8 3l4 2 4-2 6 4-2.5 4L17 9.5V21H7V9.5L4.5 11 2 7z",
      radio: "M9 2h2v5h5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1zm0 9v2h6v-2zm0 4v2h6v-2z",
      bolas: "M7 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm10 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-5 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
      botella: "M10 2h4v3c2.4.8 4 3 4 5.5V22H6V10.5C6 8 7.6 5.8 10 5z",
      llave: "M21 6.5a5 5 0 0 1-6.6 4.7L6 19.6a2 2 0 0 1-2.8-2.8l8.4-8.4A5 5 0 0 1 17.5 2l-3 3 .5 3 3 .5z",
      bocacha: "M3 9h4v6H3zm5-1h9v8H8zm10 2h3v4h-3zM10 10v4h1v-4zm3 0v4h1v-4z",
      mas: "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"
    };
    const CAT_ICONO = {
      "Fusiles de asalto": ["rifle", "#FF6B00"], "Subfusiles": ["smg", "#FF9500"], "DMR y francotirador": ["dmr", "#A2845E"],
      "Pistolas": ["pistola", "#FF3B30"], "Escopetas": ["escopeta", "#AF52DE"], "Lanzagranadas y granadas": ["granada", "#5E7D3A"],
      "Cargadores": ["cargador", "#5856D6"], "Baterías y cargadores de batería": ["bateria", "#34C759"], "Hop-up y cañones internos": ["hopup", "#007AFF"],
      "Piezas internas": ["engranaje", "#8E8E93"], "Miras y ópticas": ["mira", "#FF2D55"], "Linternas, láser y visión nocturna": ["linterna", "#FFB800"],
      "Protección": ["escudo", "#30B0C7"], "Chalecos, cinturones y portacargadores": ["chaleco", "#6B7B3A"], "Ropa y calzado": ["ropa", "#8C6E4A"],
      "Comunicaciones": ["radio", "#32ADE6"], "Bolas, gas y consumibles": ["bolas", "#00C7BE"], "HPA y adaptadores": ["botella", "#0A84FF"],
      "Herramientas y mantenimiento": ["llave", "#636366"], "Bocachas, silenciadores y trazadoras": ["bocacha", "#3A3A3C"], "Otros accesorios": ["mas", "#AC8E68"]
    };
    const icono = (cat, clase) => { const [g, c] = CAT_ICONO[cat] || ["mas", "#8E8E93"];
      return `<span class="ico ${clase || ""}" style="--c:${c}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${G[g]}"/></svg></span>`; };
    const nota = (p) => p.opiniones.length ? `<span class="val"><b>★ ${p.media.toFixed(1)}</b> · ${p.opiniones.length}</span>` : `<span class="val">Sin valoraciones</span>`;

    // ---------- piezas ----------
    function fila(p) {
      return `<a class="fila" href="${href("p/" + p.id + "/")}">${icono(p.categoria)}
        <span class="fila-txt"><span class="t">${esc(p.modelo)}</span><span class="s">${esc(p.marca)}${p.sistema ? " · " + esc(p.sistema) : ""}</span>${nota(p)}</span>
        ${p.reviews.length ? `<span class="chip-video" title="Tiene review en vídeo">▶</span>` : ""}<span class="pill">Ver</span></a>`;
    }
    function ficha(p) { // tarjeta grande para carruseles
      const v = p.reviews.map((r) => video(r.url)).find((i) => i.yt);
      return `<a class="tarjeta" href="${href("p/" + p.id + "/")}">
        <span class="portada-t" style="--c:${(CAT_ICONO[p.categoria] || [, "#8E8E93"])[1]}">${v ? `<img src="https://i.ytimg.com/vi/${esc(v.yt)}/mqdefault.jpg" alt="Review de ${esc(p.nombre)}" loading="lazy" width="320" height="180">` : icono(p.categoria, "xl")}</span>
        <span class="t">${esc(p.modelo)}</span><span class="s">${esc(p.marca)}</span>${nota(p)}</a>`;
    }
    const rejilla = (arr, max) => arr.length ? `<div class="lista" id="rejilla">${arr.slice(0, max || 1e9).map(fila).join("")}</div>`
      : `<div class="vacio">Aquí no hay nada todavía.<br><br><a class="boton" href="${href("anadir/")}">Añádelo tú</a></div>`;
    const carrusel = (arr) => `<div class="carrusel">${arr.map(ficha).join("")}</div>`;
    const migas = (items) => `<nav class="migas" aria-label="Migas"><a href="${href("")}">Explorar</a>${items.map(([t, r]) => ` <span>›</span> ${r != null ? `<a href="${href(r)}">${esc(t)}</a>` : `<span>${esc(t)}</span>`}`).join("")}</nav>`;
    const ordenSelect = (orden) => `<label class="orden">Ordenar <select id="orden">
        <option value="valorados" ${orden === "valorados" ? "selected" : ""}>Mejor valorados</option>
        <option value="reviews" ${orden === "reviews" ? "selected" : ""}>Más reviews</option>
        <option value="az" ${orden === "az" ? "selected" : ""}>A–Z</option></select></label>`;
    const top3 = (arr) => ordenar(arr).slice(0, 3).map((p) => p.nombre).join(", ");
    const destacan = (arr) => (arr.some((p) => p.opiniones.length) ? "Ahora mismo destacan " : "Incluye modelos como ") + top3(arr) + ".";
    const seccion = (titulo, cuerpo, enlace) => `<section class="sec"><div class="sec-cab"><h2>${titulo}</h2>${enlace ? `<a href="${href(enlace[1])}">${esc(enlace[0])}</a>` : ""}</div>${cuerpo}</section>`;
    const faq = (pares) => seccion("Preguntas frecuentes", `<div class="lista">${pares.map(([q, a]) => `<details class="pregunta"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`);
    const lupa = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a7 7 0 0 1 5.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>`;
    const buscador = (q) => `<form class="busca" action="${href("")}" method="get" role="search">${lupa}<input name="q" type="search" value="${esc(q || "")}" placeholder="Réplicas, piezas, equipo…" aria-label="Buscar en el catálogo"></form>`;

    // ---------- páginas ----------
    // Cada página devuelve { titulo, descripcion, html, jsonld[], ruta, indexar }
    // ---------- búsqueda con filtros (marca, tipo, sistema, material, color) ----------
    const FACETAS = [["marca", "Marca", (p) => p.marca], ["tipo", "Tipo de producto", (p) => p.categoria], ["sistema", "Sistema", (p) => p.sistema],
      ["material", "Material", (p) => p.material], ["color", "Color", (p) => p.color]];
    const valores = (txt) => String(txt || "").split(/\s*[\/,]\s*/).map((x) => x.trim()).filter(Boolean);
    function filtrar(f) {
      let r = f.q ? buscar(f.q) : D.productos;
      FACETAS.forEach(([k, , get]) => { if (f[k]) r = r.filter((p) => valores(get(p)).some((v) => slug(v) === f[k])); });
      return r;
    }
    function pagBuscar(f, orden) {
      const res = ordenar(filtrar(f), orden);
      const activos = FACETAS.filter(([k]) => f[k]);
      const opciones = (k, get) => { // valores posibles con el resto de filtros aplicados
        const otros = { ...f, [k]: "" }; const cuenta = {};
        filtrar(otros).forEach((p) => valores(get(p)).forEach((v) => { const s = slug(v); (cuenta[s] = cuenta[s] || [v, 0])[1]++; }));
        return Object.entries(cuenta).sort((a, b) => a[1][0].localeCompare(b[1][0]));
      };
      const titulo = f.q ? `«${f.q}»` : activos.length ? activos.map(([k, , get]) => (opciones(k, get).find(([s]) => s === f[k]) || [, [f[k]]])[1][0]).join(" · ") : "Todo el catálogo";
      return { ruta: "", titulo: `${titulo} · Buscar en ${nombreWeb}`, descripcion: "", indexar: false,
        html: `<header class="titular"><p class="sobre">Buscar</p><h1>${esc(titulo)}</h1></header>
          <form class="filtros-form" action="${href("")}" method="get" role="search">
            <div class="busca">${lupa}<input name="q" type="search" value="${esc(f.q || "")}" placeholder="Réplicas, piezas, equipo…" aria-label="Buscar"></div>
            <div class="facetas">${FACETAS.map(([k, nombre, get]) => { const ops = opciones(k, get); return ops.length ? `<label class="faceta ${f[k] ? "on" : ""}"><span>${nombre}</span>
              <select name="${k}"><option value="">${f[k] ? "Quitar filtro" : "Todos"}</option>${ops.map(([s, [v, n]]) => `<option value="${esc(s)}" ${f[k] === s ? "selected" : ""}>${esc(v)} (${n})</option>`).join("")}</select></label>` : ""; }).join("")}</div>
            <noscript><button class="pill">Aplicar</button></noscript>
          </form>
          ${activos.length || f.q ? `<a class="limpiar" href="${href("")}?buscar=1">Quitar todos los filtros</a>` : ""}
          <div class="barra-filtros"><span>${plural(res.length, "resultado")}</span>${ordenSelect(orden)}</div>${rejilla(res, 150)}
          ${res.length > 150 ? `<p class="nota">Mostrando 150. Afina con los filtros.</p>` : ""}` };
    }

    function pagInicio(q, orden) {
      const mejores = ordenar(D.productos).slice(0, 9);
      const conReview = ordenar(D.productos.filter((p) => p.reviews.length), "reviews").slice(0, 12);
      const replicas = ordenar(D.productos.filter(esReplica)).slice(0, 12);
      return {
        ruta: "", indexar: true,
        titulo: `${nombreWeb}: reviews, opiniones y compatibilidades de réplicas de airsoft`,
        descripcion: `Catálogo de airsoft en español con ${D.productos.length} réplicas, accesorios y equipo: reviews en vídeo, opiniones de jugadores, dónde comprar y qué piezas son compatibles.`,
        html: `<header class="titular"><p class="sobre">Reviews · opiniones · compatibles</p><h1>Explorar</h1></header>
          ${buscador()}
          <p class="lead">Todo el airsoft en un sitio: mira la review en vídeo, lo que opinan otros jugadores, qué piezas le valen y dónde sale más barato.</p>
          ${seccion("Categorías", `<div class="tiles">${D.categorias.map((c) => `<a class="tile" href="${href("c/" + slug(c) + "/")}">${icono(c, "l")}<span class="t">${esc(c)}</span><span class="s">${porCategoria(slug(c)).length}</span></a>`).join("")}</div>`)}
          ${conReview.length ? seccion("Con review en vídeo", carrusel(conReview)) : ""}
          ${seccion("Réplicas", carrusel(replicas), ["Ver fusiles", "c/fusiles-de-asalto/"])}
          ${seccion("Lo mejor valorado", rejilla(mejores))}
          <a class="promo" href="${href("colabora/")}"><span class="promo-t">¿Haces reviews, fabricas o tienes tienda?</span><span>Sube lo tuyo gratis y sin registro. Lo verán jugadores a punto de comprar.</span><span class="pill blanco">Colabora</span></a>
          ${seccion("Marcas", `<div class="nube">${Object.entries(D.marcas).sort((a, b) => b[1].n - a[1].n).slice(0, 40).map(([s, m]) => `<a href="${href("marca/" + s + "/")}">${esc(m.nombre)}</a>`).join("")}</div>`)}`,
        jsonld: [{ "@context": "https://schema.org", "@type": "WebSite", name: nombreWeb, url: absoluta(""), inLanguage: "es-ES",
          potentialAction: { "@type": "SearchAction", target: absoluta("?q={q}"), "query-input": "required name=q" } }]
      };
    }

    function pagLista({ ruta, h1, titulo, descripcion, intro, arr, orden, filtrosHtml, mig, extra, cat, filtro }) {
      const res = ordenar(arr, orden);
      return { ruta, titulo, descripcion, indexar: arr.length > 0,
        html: `${migas(mig)}<header class="titular con-ico">${cat ? icono(cat, "l") : ""}<h1>${esc(h1)}</h1></header><p class="lead">${esc(intro)}</p>
          ${filtrosHtml || ""}<div class="barra-filtros"><span>${plural(res.length, "producto")}</span><span>${filtro ? `<a href="${href("")}?${filtro}">Filtrar por marca, material, color…</a> · ` : ""}${ordenSelect(orden)}</span></div>
          ${rejilla(res)}${extra || ""}`,
        jsonld: [{ "@context": "https://schema.org", "@type": "ItemList", name: h1, numberOfItems: res.length,
          itemListElement: res.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluta("p/" + p.id + "/"), name: p.nombre })) },
          migasLd(mig)] };
    }
    const migasLd = (mig) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [["Catálogo", ""], ...mig].map(([t, r], i) => ({ "@type": "ListItem", position: i + 1, name: t, ...(r != null ? { item: absoluta(r) } : {}) })) });

    function pagCategoria(catSlug, sisSlug, orden) {
      const cat = nombreCat(catSlug); if (!cat) return null;
      const todos = porCategoria(catSlug);
      const arr = sisSlug ? todos.filter((p) => slug(p.sistema) === sisSlug) : todos;
      const sis = sisSlug ? (arr[0] || {}).sistema : "";
      if (sisSlug && !arr.length) return null;
      const catMin = cat.toLowerCase();
      const h1 = sis ? `Mejores ${catMin} ${sis} de airsoft` : `Mejores ${catMin} de airsoft`;
      const anyo = new Date().getFullYear();
      const sisLinks = sistemasDe(todos);
      return pagLista({
        ruta: "c/" + catSlug + "/" + (sisSlug ? sisSlug + "/" : ""), orden, arr, cat, filtro: "tipo=" + catSlug + (sisSlug ? "&sistema=" + sisSlug : ""),
        h1: h1 + " según la comunidad",
        titulo: `${h1} (${anyo}): opiniones y reviews | ${nombreWeb}`,
        descripcion: `Ranking de ${arr.length} ${catMin}${sis ? " " + sis : ""} de airsoft según las opiniones de los jugadores. Reviews en vídeo, puntos fuertes y flojos, dónde comprar y compatibilidades. ${destacan(arr)}`,
        intro: `Lista de ${arr.length} ${catMin}${sis ? " " + sis : ""} ordenada por la valoración de la comunidad, con reviews en vídeo, puntos fuertes y flojos y piezas compatibles. ${destacan(arr)}${sis && SISTEMAS[sis] ? " Sistema " + SISTEMAS[sis] + "." : ""}`,
        mig: sis ? [[cat, "c/" + catSlug + "/"], [sis, null]] : [[cat, null]],
        filtrosHtml: sisLinks.length > 1 ? `<div class="segmento"><a class="${sis ? "" : "activo"}" href="${href("c/" + catSlug + "/")}">Todos</a>${sisLinks.map((s) => `<a class="${s === sis ? "activo" : ""}" href="${href("c/" + catSlug + "/" + slug(s) + "/")}">${esc(s)}</a>`).join("")}</div>` : ""
      });
    }

    function pagMarca(s, orden) {
      const m = D.marcas[s]; if (!m) return null;
      const arr = D.productos.filter((p) => slug(p.marca) === s);
      return pagLista({ ruta: "marca/" + s + "/", orden, arr, filtro: "marca=" + s, mig: [["Marcas", null], [m.nombre, null]],
        h1: `${m.nombre}: réplicas y accesorios de airsoft`,
        titulo: `${m.nombre} airsoft: opiniones, reviews y catálogo | ${nombreWeb}`,
        descripcion: `Todos los productos de ${m.nombre} para airsoft con opiniones de jugadores, reviews en vídeo y compatibilidades. ${destacan(arr)}`,
        intro: `${plural(arr.length, "producto")} de ${m.nombre} en el catálogo, ordenados por la valoración de la comunidad.` });
    }

    function pagPlataforma(k, orden) {
      const nombre = PLAT[k]; if (!nombre) return null;
      const arr = D.productos.filter((p) => p.plataformas.includes(k));
      return pagLista({ ruta: "compatibles/" + k + "/", orden, arr, mig: [["Compatibilidades", null], [nombre, null]],
        h1: `Compatible con ${nombre}`,
        titulo: `Piezas y accesorios compatibles con ${nombre} | ${nombreWeb}`,
        descripcion: `Lista de réplicas, cargadores, piezas internas y accesorios de airsoft compatibles con ${nombre}, con opiniones y reviews de la comunidad.`,
        intro: `Réplicas y piezas que comparten plataforma «${nombre}». Es una guía orientativa: comprueba siempre medidas y versiones antes de comprar, y si algo no encaja, avísanos desde la ficha.` });
    }

    function pagProducto(id) {
      const p = D.porId[id]; if (!p) return null;
      const n = p.opiniones.length;
      const dist = [5, 4, 3, 2, 1].map((s) => [s, p.opiniones.filter((o) => Math.round(+o.estrellas) === s).length]);
      const utiles = p.opiniones.filter((o) => +o.utilidad);
      const utilidad = utiles.length ? utiles.reduce((a, o) => a + +o.utilidad, 0) / utiles.length : 0;
      const grupos = compatibles(p);
      const num = (t) => parseFloat(String(t.precio || "").replace(/[^\d,.]/g, "").replace(",", ".")) || 1e9;
      const tiendas = [...(CFG.tiendasGlobales || []), ...p.tiendas.slice().sort((a, b) => num(a) - num(b))];
      const listaCompat = Object.values(grupos).flatMap((m) => [...m.values()].map((x) => x.o.nombre)).slice(0, 6);
      const prosTop = p.opiniones.map((o) => o.pros).filter(Boolean).slice(-2);
      const mig = [[p.categoria, "c/" + p.catSlug + "/"], ...(p.sistema ? [[p.sistema, "c/" + p.catSlug + "/" + slug(p.sistema) + "/"]] : []), [p.nombre, null]];
      const preguntas = [
        [`¿Qué opinan los jugadores de ${p.nombre}?`, n ? `Tiene una media de ${p.media.toFixed(1)} sobre 5 con ${plural(n, "opinión", "opiniones")}.${prosTop.length ? " Lo más valorado: " + prosTop.join("; ") + "." : ""}` : `Todavía no tiene opiniones. Si la has usado, puedes dejar la tuya sin registrarte.`],
        [`¿Con qué es compatible ${p.nombre}?`, listaCompat.length ? `Según su plataforma (${p.plataformas.map((x) => PLAT[x]).join(", ")}), es compatible con ${listaCompat.join(", ")}, entre otros. Comprueba siempre medidas y versiones.` : `Aún no hay compatibilidades registradas. Puedes proponer una desde esta ficha.`],
        [`¿Dónde comprar ${p.nombre}?`, `Puedes buscarla en ${tiendas.map((t) => t.nombre + (t.codigo ? " (código " + t.codigo + ")" : "")).join(", ")}.`],
        ...(p.sistema && SISTEMAS[p.sistema] ? [[`¿Qué sistema usa ${p.nombre}?`, `Es ${SISTEMAS[p.sistema]}.`]] : [])
      ];
      const desc = `${p.nombre}: ${n ? `${p.media.toFixed(1)}★ con ${plural(n, "opinión", "opiniones")}, ` : ""}${p.reviews.length ? plural(p.reviews.length, "review") + " en vídeo, " : "review, "}opiniones, dónde comprar y piezas compatibles. ${p.descripcion}`.slice(0, 158);

      const ld = { "@context": "https://schema.org", "@type": "Product", name: p.nombre, brand: { "@type": "Brand", name: p.marca },
        category: "Airsoft > " + p.categoria, description: p.descripcion || p.nombre, url: absoluta("p/" + p.id + "/") };
      if (n) {
        ld.aggregateRating = { "@type": "AggregateRating", ratingValue: +p.media.toFixed(2), reviewCount: n, bestRating: 5, worstRating: 1 };
        ld.review = p.opiniones.slice(-5).map((o) => ({ "@type": "Review", author: { "@type": "Person", name: o.nombre || "Anónimo" },
          reviewRating: { "@type": "Rating", ratingValue: +o.estrellas, bestRating: 5 }, reviewBody: [o.pros && "A favor: " + o.pros, o.contras && "En contra: " + o.contras, o.texto].filter(Boolean).join(". ") || undefined,
          ...(o.fecha ? { datePublished: String(o.fecha).slice(0, 10) } : {}) }));
      }
      const precios = p.tiendas.filter((t) => t.precio && /\d/.test(t.precio));
      if (precios.length) ld.offers = precios.map((t) => ({ "@type": "Offer", url: t.url, priceCurrency: "EUR", price: String(t.precio).replace(/[^\d.,]/g, "").replace(",", "."), seller: { "@type": "Organization", name: t.nombre } }));
      const videosLd = p.reviews.map((v) => ({ v, i: video(v.url) })).filter((x) => x.i.yt && x.v.fecha).map(({ v, i }) => ({ "@context": "https://schema.org", "@type": "VideoObject",
        name: "Review " + p.nombre + (v.autor ? " · " + v.autor : ""), description: "Review en vídeo de " + p.nombre, thumbnailUrl: "https://i.ytimg.com/vi/" + i.yt + "/hqdefault.jpg",
        uploadDate: String(v.fecha).slice(0, 10), embedUrl: "https://www.youtube.com/embed/" + i.yt, contentUrl: "https://www.youtube.com/watch?v=" + i.yt }));

      return {
        ruta: "p/" + p.id + "/", indexar: true,
        titulo: `${p.nombre}: review, opiniones y compatibles | ${nombreWeb}`,
        descripcion: desc,
        jsonld: [ld, migasLd(mig), { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: preguntas.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }, ...videosLd],
        html: `${migas(mig)}
          <header class="app-cab">${icono(p.categoria, "xxl")}
            <div class="app-info"><h1>${esc(p.nombre)}</h1><p class="s">Review, opiniones y compatibles · ${esc(p.categoria)}</p>
              <div class="acciones">${tiendas[0] && urlSegura(tiendas[0].url) ? `<a class="pill grande" href="${esc(tiendas[0].url)}" target="_blank" rel="noopener sponsored">Comprar</a>` : ""}
              <a class="pill grande gris" href="#opinar">Opinar</a>${p.comunidad ? `<span class="s">Añadido por la comunidad</span>` : ""}</div></div></header>
          <div class="tira">
            <div><span class="k">${n ? plural(n, "valoración", "valoraciones") : "Valoraciones"}</span><b>${n ? p.media.toFixed(1) : "–"}</b><span class="estrellas">${estrellas(p.media)}</span></div>
            ${p.sistema ? `<a href="${href("c/" + p.catSlug + "/" + slug(p.sistema) + "/")}"><span class="k">Sistema</span><b>${esc(p.sistema)}</b><span>Ver ranking</span></a>` : ""}
            <a href="${href("marca/" + slug(p.marca) + "/")}"><span class="k">Marca</span><b class="peq">${esc(p.marca)}</b><span>Ver más</span></a>
            <div><span class="k">Reviews</span><b>${p.reviews.length}</b><span>en vídeo</span></div>
            ${utilidad ? `<div><span class="k">Utilidad</span><b>${utilidad.toFixed(1)}</b><span>de 5</span></div>` : ""}
          </div>
          ${p.descripcion ? `<p class="lead">${esc(p.descripcion)}</p>` : ""}

          ${seccion("Reviews en vídeo", `${p.reviews.length ? `<div class="videos">${p.reviews.map((v) => htmlVideo(v, p)).join("")}</div>` : `<p class="vacio-peq">Todavía no hay reviews de este producto. ¿Has hecho una?</p>`}
            <details class="hoja"><summary>Añadir una review</summary>${formReview(p)}</details>`)}

          ${seccion("Valoraciones y reseñas", `<div class="valoracion"><div class="gordo"><b>${n ? p.media.toFixed(1) : "–"}</b><span>de 5</span></div>
              <div class="barras">${dist.map(([s, c]) => `<div class="barra"><span>${"★".repeat(s)}</span><div><i style="width:${n ? (c / n) * 100 : 0}%"></i></div></div>`).join("")}<span class="s">${n ? plural(n, "valoración", "valoraciones") : "Sin valoraciones todavía"}</span></div></div>
            ${n ? `<div class="carrusel resenas">${p.opiniones.slice().reverse().map(htmlOpinion).join("")}</div>` : ""}
            <details class="hoja" id="opinar" ${n ? "" : "open"}><summary>Escribir una reseña</summary>${formOpinion(p)}</details>`)}

          ${seccion("Dónde comprar", `<div class="lista">${tiendas.map((t) => `<div class="fila tienda"><span class="fila-txt"><span class="t">${esc(t.nombre)}${t.precio ? ` · ${esc(t.precio)}` : ""}</span>${htmlCodigo(t)}</span>
              ${urlSegura(t.url) ? `<a class="pill" href="${esc(t.url)}" target="_blank" rel="noopener sponsored">Ir</a>` : ""}</div>`).join("")}</div>
            <details class="hoja"><summary>Añadir tienda, oferta o código de descuento</summary>${formTienda(p)}</details>`)}

          ${seccion("Compatible con " + esc(p.nombre), `${Object.keys(grupos).length ? Object.entries(grupos).map(([cat, m]) => `<h3 class="sub">${icono(cat, "s")} ${esc(cat)}</h3>${carrusel([...m.values()].slice(0, 12).map((x) => x.o))}`).join("") : `<p class="vacio-peq">Aún no hay piezas compatibles registradas.</p>`}
            <details class="hoja"><summary>Proponer una pieza compatible</summary>${formCompat(p)}</details>`)}

          ${parecidos(p).length ? seccion("Alternativas", carrusel(parecidos(p))) : ""}

          ${seccion("Información", `<dl class="lista info">
            <div><dt>Marca</dt><dd><a href="${href("marca/" + slug(p.marca) + "/")}">${esc(p.marca)}</a></dd></div>
            <div><dt>Modelo</dt><dd>${esc(p.modelo)}</dd></div>
            <div><dt>Categoría</dt><dd><a href="${href("c/" + p.catSlug + "/")}">${esc(p.categoria)}</a></dd></div>
            ${p.sistema ? `<div><dt>Sistema</dt><dd>${esc(p.sistema)}</dd></div>` : ""}
            <div><dt>Material</dt><dd>${p.material ? `<a href="${href("")}?material=${slug(valores(p.material)[0])}">${esc(p.material)}</a>` : `<a href="${href("anadir/")}?completar=${esc(p.id)}" class="s">Añadir dato</a>`}</dd></div>
            <div><dt>Color</dt><dd>${p.color ? valores(p.color).map((c) => `<a href="${href("")}?color=${slug(c)}">${esc(c)}</a>`).join(", ") : `<a href="${href("anadir/")}?completar=${esc(p.id)}" class="s">Añadir dato</a>`}</dd></div>
            ${p.plataformas.length ? `<div><dt>Plataforma</dt><dd>${p.plataformas.map((x) => `<a href="${href("compatibles/" + x + "/")}">${esc(PLAT[x] || x)}</a>`).join("<br>")}</dd></div>` : ""}
          </dl><p class="nota">Compatibilidades orientativas: comprueba medidas y versiones antes de comprar.</p>`)}
          ${faq(preguntas)}`
      };
    }

    function pagAnadir() {
      const sis = sistemasDe(D.productos);
      return { ruta: "anadir/", indexar: true, titulo: `Añadir un producto al catálogo · ${nombreWeb}`,
        descripcion: "Añade una réplica, pieza, adaptador o equipo de airsoft al catálogo sin registrarte. Fabricantes y vendedores pequeños también pueden subir sus productos.",
        html: `<header class="titular"><p class="sobre">Sin registro</p><h1>Añadir un producto</h1></header>
        <p class="lead">Réplicas, piezas, adaptadores, ropa… lo que sea. Si eres fabricante o vendedor pequeño, pon el enlace a tu web y saldrá en «Dónde comprar». No hace falta registrarse.</p>
        <form class="formulario hoja abierta" data-tipo="productos">
          <div class="dos"><label>Marca <input name="marca" required maxlength="60"></label><label>Modelo <input name="modelo" required maxlength="100"></label></div>
          <div class="dos"><label>Categoría <select name="categoria">${D.categorias.map((c) => `<option>${esc(c)}</option>`).join("")}</select></label>
          <label>Sistema <input name="sistema" list="lista-sistemas" maxlength="30" placeholder="AEG, GBB, HPA, Muelle…"><datalist id="lista-sistemas">${sis.map((s) => `<option value="${esc(s)}">`).join("")}</datalist></label></div>
          <fieldset class="plats"><legend>¿Con qué es compatible?</legend>
            ${Object.entries(PLAT).map(([k, v]) => `<label><input type="checkbox" name="plataformas" value="${esc(k)}"> ${esc(v)}</label>`).join("")}</fieldset>
          <div class="dos"><label>Material <input name="material" list="lista-materiales" maxlength="60" placeholder="Metal, polímero, acero, madera…"><datalist id="lista-materiales">${[...new Set(D.productos.flatMap((p) => valores(p.material)))].concat(["Metal", "Aluminio", "Polímero", "Nylon", "Madera", "Cordura"]).filter((v, i, a) => a.indexOf(v) === i).map((v) => `<option value="${esc(v)}">`).join("")}</datalist></label>
          <label>Color <input name="color" list="lista-colores" maxlength="60" placeholder="Negro, tan, OD, Multicam…"><datalist id="lista-colores">${["Negro", "Tan", "Coyote", "Verde OD", "Gris", "Multicam", "Multicam Black", "Madera", "Rojo"].map((v) => `<option value="${esc(v)}">`).join("")}</datalist></label></div>
          <label>Descripción <textarea name="descripcion" maxlength="1000"></textarea></label>
          <div class="dos"><label>Tienda o vendedor <input name="vendedor" maxlength="80" placeholder="Opcional"></label>
          <label>Enlace de compra <input name="enlace_compra" type="url" placeholder="https://"></label></div>
          <div class="dos"><label>Precio aproximado <input name="precio" maxlength="20" placeholder="Ej.: 49,90 €"></label>
          <label>Enlace a una review <input name="review" type="url" placeholder="YouTube, TikTok, Instagram…"></label></div>
          ${antiBots()}${pieForm}</form>` };
    }

    function pagOfertas() {
      const filas = [];
      (CFG.tiendasGlobales || []).concat(D.ofertasGenerales).forEach((t) => filas.push({ t }));
      D.productos.forEach((p) => p.tiendas.filter((t) => t.codigo || t.nota).forEach((t) => filas.push({ t, p })));
      const anyo = new Date().getFullYear();
      return { ruta: "ofertas/", indexar: true,
        titulo: `Códigos de descuento y ofertas de airsoft (${anyo}) | ${nombreWeb}`,
        descripcion: `Códigos de descuento de tiendas de airsoft, promociones y precios más baratos encontrados por la comunidad. Actualizado ${anyo}.`,
        html: `<header class="titular"><p class="sobre">Ofertas</p><h1>Códigos de descuento de airsoft</h1></header>
          <p class="lead">Códigos y promociones que comparten tiendas y jugadores. Las ofertas caducadas desaparecen solas.</p>
          <div class="lista">${filas.map(({ t, p }) => `<div class="fila tienda">${p ? icono(p.categoria) : `<span class="ico" style="--c:#FF6B00"><svg viewBox="0 0 24 24"><path d="M3 4h8l10 10-7 7L4 11zm4 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg></span>`}<span class="fila-txt"><span class="t">${esc(t.nombre)}${t.precio ? ` · ${esc(t.precio)}` : ""}</span>${p ? `<a class="s" href="${href("p/" + p.id + "/")}">${esc(p.nombre)}</a>` : ""}${htmlCodigo(t)}</span>
            ${urlSegura(t.url) ? `<a class="pill" href="${esc(t.url)}" target="_blank" rel="noopener sponsored">Ir</a>` : ""}</div>`).join("")}</div>
          ${seccion("¿Conoces un código o una oferta?", `<div class="hoja abierta">${formTienda(null)}</div>`)}` };
    }

    function pagColabora() {
      const bloque = (t, txt, cta, r) => `<a class="bloque" href="${href(r)}"><b>${t}</b><span>${txt}</span><span class="pill">${cta}</span></a>`;
      return { ruta: "colabora/", indexar: true, titulo: `Sube tu review, tu producto o tu tienda · ${nombreWeb}`,
        descripcion: "Creadores, marcas, tiendas y jugadores: sube tus reviews de airsoft, tus productos o los enlaces de tu tienda gratis y sin registrarte para ganar visitas.",
        html: `<header class="titular"><p class="sobre">Colabora</p><h1>Gana visitas subiendo lo tuyo</h1></header>
        <p class="lead">Este catálogo lo consultan jugadores que están a punto de comprar. Todo es gratis y sin registro: rellenas un formulario y, tras una revisión rápida, sale publicado.</p>
        <div class="bloques">
          ${bloque("Creadores de contenido", "Enlaza tus reviews de YouTube, Shorts, TikTok o Instagram en la ficha del producto. Tu vídeo sale incrustado con tu nombre o canal, delante de gente que busca justo eso.", "Buscar un producto", "")}
          ${bloque("Marcas y fabricantes", "Da de alta tus réplicas, piezas o adaptadores (también los de nicho: adaptadores HPA, hop-ups, piezas impresas…), indica con qué son compatibles y enlaza tus vídeos oficiales.", "Añadir producto", "anadir/")}
          ${bloque("Tiendas", "Añade el enlace de tu tienda en «Dónde comprar» de cada ficha, con tu precio, tus promociones y tus códigos de descuento. También salen en la página de ofertas.", "Ver ofertas y códigos", "ofertas/")}
          ${bloque("Jugadores", "Puntúa lo que usas, di sus puntos fuertes y flojos y avisa de qué piezas encajan. Así el ranking «según la comunidad» es de verdad.", "Ver lo mejor valorado", "")}
        </div>` };
    }

    function htmlOpinion(o) {
      return `<article class="resena"><div class="resena-cab"><span class="estrellas">${estrellas(+o.estrellas)}</span><span class="s">${o.fecha ? esc(String(o.fecha).slice(0, 10)) : ""}</span></div>
        <b>${esc(o.nombre || "Anónimo")}</b>${o.nivel ? ` <span class="s">· ${esc(o.nivel)}</span>` : ""}
        ${o.pros ? `<p class="pros"><span>+</span> ${esc(o.pros)}</p>` : ""}${o.contras ? `<p class="contras"><span>−</span> ${esc(o.contras)}</p>` : ""}
        ${o.texto ? `<p>${esc(o.texto)}</p>` : ""}${+o.utilidad ? `<p class="s">Utilidad en partida: ${esc(o.utilidad)}/5</p>` : ""}</article>`;
    }

    // ---------- formularios (sin registro) ----------
    const antiBots = () => `<input class="trampa" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="suma"></div>`; // la suma anti-bots la pone app.js al abrir la página
    const pieForm = `<div class="msg" role="status"></div><div><button class="boton" type="submit">Enviar</button>
      <span class="s">Se publica cuando lo revisemos. Sin registro.</span></div>`;
    const selEstrellas = (campo) => `<div class="selector-estrellas" data-campo="${campo}">${[1, 2, 3, 4, 5].map((i) => `<button type="button" data-v="${i}" aria-label="${i} estrellas">★</button>`).join("")}</div><input type="hidden" name="${campo}">`;
    const formReview = (p) => `<form class="formulario" data-tipo="reviews"><input type="hidden" name="producto" value="${esc(p.id)}">
        <label>Enlace al vídeo <span class="ayuda">YouTube (normal o Shorts), TikTok, Instagram, Facebook… horizontal o vertical</span><input name="url" type="url" required placeholder="https://"></label>
        <label>Autor o canal <input name="autor" maxlength="80"></label>${antiBots()}${pieForm}</form>`;
    const formOpinion = (p) => `<form class="formulario" data-tipo="opiniones"><input type="hidden" name="producto" value="${esc(p.id)}">
        <div class="campo">Puntuación ${selEstrellas("estrellas")}</div>
        <label>Puntos fuertes <input name="pros" maxlength="300" placeholder="Lo mejor que tiene"></label>
        <label>Puntos flojos <input name="contras" maxlength="300" placeholder="Lo que mejorarías"></label>
        <div class="campo">Utilidad en partida ${selEstrellas("utilidad")}</div>
        <label>Tu opinión <textarea name="texto" maxlength="1500"></textarea></label>
        <div class="dos"><label>Nombre o alias <input name="nombre" maxlength="40" placeholder="Opcional"></label>
        <label>Tu nivel <select name="nivel"><option value="">—</option><option>Empezando</option><option>Jugador habitual</option><option>Veterano</option><option>Técnico / tienda</option></select></label></div>
        ${antiBots()}${pieForm}</form>`;
    const formTienda = (p) => `<form class="formulario" data-tipo="tiendas"><input type="hidden" name="producto" value="${p ? esc(p.id) : ""}">
        <label>Nombre de la tienda <input name="nombre" required maxlength="80"></label>
        <label>Enlace${p ? " al producto" : ""} <input name="url" type="url" ${p ? "required" : ""} placeholder="https://"></label>
        <div class="dos"><label>Precio <input name="precio" maxlength="20" placeholder="Ej.: 199,90 €"></label>
        <label>Código de descuento <input name="codigo" maxlength="30" placeholder="Opcional"></label></div>
        <div class="dos"><label>Oferta o promoción <input name="oferta" maxlength="120" placeholder="Ej.: -15 % hasta fin de mes"></label>
        <label>Válido hasta <input name="caduca" type="date"></label></div>${antiBots()}${pieForm}</form>`;
    const htmlCodigo = (t) => `${t.codigo ? `<span class="s">Código <span class="codigo">${esc(t.codigo)}</span></span>` : ""}${t.nota ? `<span class="s">${esc(t.nota)}</span>` : ""}${t.caduca ? `<span class="s">Hasta el ${esc(String(t.caduca).slice(0, 10))}</span>` : ""}`;
    const formCompat = (p) => `<form class="formulario" data-tipo="compatibilidades"><input type="hidden" name="producto_a" value="${esc(p.id)}">
        <label>Producto compatible <span class="ayuda">Escribe y elige de la lista. Si no está, añádelo primero.</span>
        <input name="buscar_b" list="lista-productos" required placeholder="Ej.: Maple Leaf goma" autocomplete="off"></label>
        <label>Nota <input name="nota" maxlength="200" placeholder="Ej.: entra sin modificar / hay que lijar"></label>${antiBots()}${pieForm}</form>`;

    // ---------- enrutado ----------
    function pagina(ruta, orden) {
      const [camino, query] = String(ruta || "").split("?");
      const par = new URLSearchParams(query || "");
      const f = { q: par.get("q") || "" }; FACETAS.forEach(([k]) => (f[k] = slug(par.get(k) || "")));
      const t = camino.split("/").filter(Boolean);
      if (!t.length) return (par.has("buscar") || FACETAS.some(([k]) => f[k]) || f.q) ? pagBuscar(f, orden) : pagInicio(null, orden);
      if (t[0] === "p") return pagProducto(t[1]);
      if (t[0] === "c") return pagCategoria(t[1], t[2], orden);
      if (t[0] === "marca") return pagMarca(t[1], orden);
      if (t[0] === "compatibles") return pagPlataforma(t[1], orden);
      if (t[0] === "anadir") return pagAnadir();
      if (t[0] === "colabora") return pagColabora();
      if (t[0] === "ofertas") return pagOfertas();
      return null;
    }
    function todasLasRutas() {
      const r = [""];
      D.productos.forEach((p) => r.push("p/" + p.id + "/"));
      D.categorias.forEach((c) => { const s = slug(c); r.push("c/" + s + "/"); sistemasDe(porCategoria(s)).forEach((x) => r.push("c/" + s + "/" + slug(x) + "/")); });
      Object.keys(D.marcas).forEach((m) => r.push("marca/" + m + "/"));
      Object.keys(PLAT).forEach((k) => { if (D.productos.some((p) => p.plataformas.includes(k))) r.push("compatibles/" + k + "/"); });
      r.push("anadir/", "colabora/", "ofertas/");
      return r;
    }
    const pie = () => `<div class="pie-cats">${D.categorias.map((c) => `<a href="${href("c/" + slug(c) + "/")}">${esc(c)}</a>`).join("")}</div>`;
    const tabbar = (actual) => [["", "Explorar", "M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"], ["?buscar", "Buscar", "M10 3a7 7 0 0 1 5.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"],
      ["ofertas/", "Ofertas", "M3 4h8l10 10-7 7L4 11zm4 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"], ["anadir/", "Añadir", "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"], ["colabora/", "Colabora", "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-7 16c0-3.9 3.1-6 7-6s7 2.1 7 6z"]]
      .map(([r, t, d]) => `<a href="${r === "?buscar" ? href("") + "?buscar=1" : href(r)}" class="${actual === r ? "activo" : ""}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg><span>${t}</span></a>`).join("");

    // ---------- capa para IA: cada ficha en Markdown limpio ----------
    function markdown(p) {
      const g = compatibles(p);
      const tiendas = [...(CFG.tiendasGlobales || []), ...p.tiendas];
      const L = [`# ${p.nombre}`, "", `> ${p.descripcion || p.nombre} Ficha del catálogo de airsoft en español ${nombreWeb}.`, "",
        `- Marca: ${p.marca}`, `- Categoría: ${p.categoria}`, ...(p.sistema ? [`- Sistema: ${p.sistema}${SISTEMAS[p.sistema] ? " (" + SISTEMAS[p.sistema] + ")" : ""}`] : []),
        ...(p.material ? [`- Material: ${p.material}`] : []), ...(p.color ? [`- Color: ${p.color}`] : []),
        ...(p.plataformas.length ? [`- Plataforma: ${p.plataformas.map((x) => PLAT[x]).join("; ")}`] : []),
        `- Valoración de la comunidad: ${p.opiniones.length ? `${p.media.toFixed(1)}/5 (${plural(p.opiniones.length, "opinión", "opiniones")})` : "sin opiniones todavía"}`,
        `- URL: ${absoluta("p/" + p.id + "/")}`, ""];
      if (p.reviews.length) L.push("## Reviews en vídeo", ...p.reviews.map((v) => `- ${video(v.url).red}${v.autor ? " · " + v.autor : ""}: ${v.url}`), "");
      if (p.opiniones.length) L.push("## Opiniones de jugadores", ...p.opiniones.slice(-20).map((o) => `- ${o.estrellas}/5${o.nivel ? " (" + o.nivel + ")" : ""}${o.pros ? ". A favor: " + o.pros : ""}${o.contras ? ". En contra: " + o.contras : ""}${o.texto ? ". " + o.texto : ""}`), "");
      L.push("## Dónde comprar", ...tiendas.map((t) => `- ${t.nombre}${t.precio ? " · " + t.precio : ""}${t.codigo ? " · código " + t.codigo : ""}${t.nota ? " · " + t.nota : ""}${urlSegura(t.url) ? ": " + t.url : ""}`), "");
      const comp = Object.entries(g);
      if (comp.length) L.push("## Compatible con", ...comp.map(([cat, m]) => `- ${cat}: ${[...m.values()].slice(0, 12).map(({ o, nota }) => `${o.nombre} (${nota})`).join("; ")}`), "");
      const alt = parecidos(p); if (alt.length) L.push("## Alternativas", ...alt.map((o) => `- ${o.nombre}: ${absoluta("p/" + o.id + "/")}`), "");
      L.push("Compatibilidades orientativas, propuestas y moderadas por la comunidad: comprobar medidas y versiones antes de comprar.");
      return L.join("\n") + "\n";
    }
    const datosAbiertos = () => D.productos.map((p) => ({ id: p.id, nombre: p.nombre, marca: p.marca, modelo: p.modelo, categoria: p.categoria, sistema: p.sistema, material: p.material, color: p.color,
      plataformas: p.plataformas.map((x) => PLAT[x]), descripcion: p.descripcion, valoracion: p.opiniones.length ? +p.media.toFixed(2) : null, opiniones: p.opiniones.length,
      reviews: p.reviews.map((v) => v.url), url: absoluta("p/" + p.id + "/"), markdown: absoluta("p/" + p.id + "/index.md") }));

    return { construir, pagina, markdown, datosAbiertos, SISTEMAS, todasLasRutas, pie, tabbar, href, absoluta, slug, norm, esc, get datos() { return D; } };
  }

  const api = { crear, esc, slug, norm };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.CatalogoNucleo = api;
})(typeof window !== "undefined" ? window : globalThis);
