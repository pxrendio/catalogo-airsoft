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
  // ---------- limpieza de todo lo que escribe la gente (errores humanos y cosas maliciosas) ----------
  // Quita etiquetas HTML, caracteres invisibles/de control y espacios repetidos. Lo que queda se muestra SIEMPRE como texto (esc).
  const texto = (s, max) => String(s == null ? "" : s).replace(/<[^>]*>?/g, " ").replace(/[\u0000-\u0008\u000B-\u001F\u007F\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFEFF]/g, "")
    .replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim().slice(0, max || 300);
  // Enlace: añade https:// si falta, solo http(s), sin espacios ni comillas, y sin usuario:contraseña
  function enlace(u) {
    let s = String(u || "").trim(); if (!s) return "";
    if (!/^[a-z]+:/i.test(s)) s = "https://" + s.replace(/^\/+/, "");
    try { const x = new URL(s); if (!/^https?:$/.test(x.protocol) || x.username || x.password || !/\./.test(x.hostname)) return ""; return x.href.slice(0, 500); } catch (e) { return ""; }
  }
  // Clave para detectar duplicados aunque cambien guiones, espacios, mayúsculas o acentos: «SSP-28» = «ssp 28» = «SSP28»
  const clave = (s) => norm(s).replace(/[^a-z0-9]+/g, "");
  const SIS_ALIAS = { aeg: "AEG", electrica: "AEG", electrico: "AEG", aep: "AEP", gbb: "GBB", gbbr: "GBB", gas: "Gas", "green gas": "Gas", co2: "CO2",
    muelle: "Muelle", spring: "Muelle", resorte: "Muelle", hpa: "HPA", aire: "HPA" };
  const sistemaNorm = (s) => { const t = texto(s, 30); return SIS_ALIAS[norm(t)] || t; };
  const entre = (n, a, b) => { const x = Math.round(+n); return x >= a && x <= b ? x : 0; };
  // Marcas siempre en MAYÚSCULAS y sin acentos: «Tokyo marui», «TOKYO MARUI» y «Tokyo Marúi» son la misma
  const marcaNorm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/\s+/g, " ").trim();
  const plural = (n, s, p) => n + " " + (n === 1 ? s : (p || s + "s"));
  // Huella corta (FNV-1a) para dar id a una build metida a mano en la Hoja sin id
  const huella = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return "h" + (h >>> 0).toString(36).padStart(9, "0"); };
  const TIPOS_VIDEO = ["review", "prueba", "despiece", "modificacion", "partida"];
  const TIPOS_GUIA = ["fallo", "modificacion", "mantenimiento"];
  const ROLES = ["CQB", "Asalto", "DMR", "Francotirador", "Apoyo", "Milsim", "Speedsoft", "Todo terreno"];
  const ROLES_EN = { Asalto: "Assault", Francotirador: "Sniper", Apoyo: "Support", "Todo terreno": "All-round" };
  const GUSTA = "me-gusta-vs-no-me-gusta-vs-"; // clave de los votos Sí / No de una ficha: GUSTA + id

  const SISTEMAS = {
    "AEG": "eléctrico (AEG): funciona con batería y un gearbox con motor, pistón y muelle",
    "AEP": "eléctrico de pistola (AEP): batería pequeña, ideal para empezar o para jugar con frío",
    "GBB": "de gas con retroceso (GBB): usa green gas y la corredera o el cerrojo se mueve al disparar",
    "Gas": "de gas: usa green gas",
    "CO2": "de CO2: usa cápsulas de 12 g, rinde bien con frío",
    "Muelle": "de muelle: se arma a mano en cada disparo, muy fiable y preciso",
    "HPA": "de aire comprimido (HPA): una botella externa alimenta un motor neumático, muy regular"
  };

  // Cómo busca la gente cada tipo de réplica en Google («pistola airsoft de gas», no «pistolas GBB de airsoft»). Sale del autocompletado
  // de Google en cada idioma. t = [plantilla del título], n = nombre por categoría, s = sistema (con | va masculino|femenino), f = categorías femeninas.
  const BUSCA = {
    es: { t: "Mejores {n} airsoft {s}", n: ["fusiles", "subfusiles", "francotiradores y DMR", "pistolas", "escopetas"], f: [3, 4],
      s: { AEG: "eléctricos (AEG)|eléctricas (AEG)", AEP: "eléctricos (AEP)|eléctricas (AEP)", GBB: "de gas blowback (GBB)", Gas: "de gas", CO2: "de CO2", Muelle: "de muelle", HPA: "HPA" } },
    en: { t: "Best {s} airsoft {n}", n: ["rifles", "SMGs", "sniper rifles and DMRs", "pistols", "shotguns"],
      s: { AEG: "electric (AEG)", AEP: "electric (AEP)", GBB: "gas blowback (GBB)", Gas: "gas", CO2: "CO2", Muelle: "spring", HPA: "HPA" } },
    fr: { t: "Meilleurs {n} airsoft {s}", n: ["fusils d'assaut", "pistolets-mitrailleurs", "snipers et DMR", "pistolets", "fusils à pompe"],
      s: { AEG: "électriques (AEG)", AEP: "électriques (AEP)", GBB: "à gaz blowback (GBB)", Gas: "à gaz", CO2: "au CO2", Muelle: "à ressort", HPA: "HPA" } },
    de: { t: "Die besten Airsoft-{n} {s}", n: ["Sturmgewehre", "Maschinenpistolen", "Sniper und DMR", "Pistolen", "Shotguns"],
      s: { AEG: "mit Elektroantrieb (AEG)", AEP: "mit Elektroantrieb (AEP)", GBB: "mit Gas-Blowback (GBB)", Gas: "mit Gas", CO2: "mit CO2", Muelle: "mit Federdruck", HPA: "mit HPA" } },
    it: { t: "Migliori {n} softair {s}", n: ["fucili d'assalto", "mitragliette", "fucili da sniper e DMR", "pistole", "fucili a pompa"], f: [1, 3],
      s: { AEG: "elettrici (AEG)|elettriche (AEG)", AEP: "elettrici (AEP)|elettriche (AEP)", GBB: "a gas blowback (GBB)", Gas: "a gas", CO2: "a CO2", Muelle: "a molla", HPA: "HPA" } },
    pt: { t: "Melhores {n} airsoft {s}", n: ["rifles de assalto", "submetralhadoras", "snipers e DMR", "pistolas", "shotguns"], f: [1, 3, 4],
      s: { AEG: "elétricos (AEG)|elétricas (AEG)", AEP: "elétricos (AEP)|elétricas (AEP)", GBB: "a gás blowback (GBB)", Gas: "a gás", CO2: "a CO2", Muelle: "de mola", HPA: "HPA" } },
    pl: { t: "Najlepsze {n} ASG {s}", n: ["karabiny szturmowe", "pistolety maszynowe", "snajperki i DMR", "pistolety", "strzelby"],
      s: { AEG: "elektryczne (AEG)", AEP: "elektryczne (AEP)", GBB: "gazowe blowback (GBB)", Gas: "gazowe", CO2: "na CO2", Muelle: "sprężynowe", HPA: "HPA" } }
  };
  const BUSCA_CATS = ["Fusiles de asalto", "Subfusiles", "DMR y francotirador", "Pistolas", "Escopetas"];
  const BUSCA_OTRAS = { // las demás categorías: el título entero en cada idioma [es, en, fr, de, it, pt, pl]; el tipo va detrás de dos puntos
    "Accesorios impresos en 3D": ["Mejores accesorios de airsoft impresos en 3D", "Best 3D printed airsoft accessories", "Meilleurs accessoires airsoft imprimés en 3D", "Das beste Airsoft-Zubehör aus dem 3D-Drucker", "Migliori accessori softair stampati in 3D", "Melhores acessórios de airsoft impressos em 3D", "Najlepsze akcesoria ASG drukowane w 3D"],
    "Baterías y cargadores de batería": ["Mejores baterías y cargadores de batería de airsoft", "Best airsoft batteries and chargers", "Meilleures batteries airsoft et chargeurs", "Die besten Airsoft-Akkus und Ladegeräte", "Migliori batterie softair e caricabatterie", "Melhores baterias de airsoft e carregadores", "Najlepsze baterie ASG i ładowarki"],
    "Bocachas, silenciadores y trazadoras": ["Mejores silenciadores, bocachas y trazadoras de airsoft", "Best airsoft suppressors, tracers and muzzle devices", "Meilleurs silencieux, traceurs et cache-flammes airsoft", "Die besten Airsoft-Schalldämpfer, Tracer und Mündungsaufsätze", "Migliori silenziatori, traccianti e spegnifiamma softair", "Melhores silenciadores, tracers e tapa-chamas de airsoft", "Najlepsze tłumiki, tracery i urządzenia wylotowe ASG"],
    "Bolas, gas y consumibles": ["Mejores bolas de airsoft, gas y consumibles", "Best airsoft BBs, gas and consumables", "Meilleures billes airsoft, gaz et consommables", "Die besten Airsoft-BBs, Gas und Verbrauchsmaterial", "Migliori pallini softair, gas e consumabili", "Melhores BBs de airsoft, gás e consumíveis", "Najlepsze kulki ASG, gaz i materiały eksploatacyjne"],
    "Cargadores": ["Mejores cargadores de airsoft", "Best airsoft magazines", "Meilleurs chargeurs airsoft", "Die besten Airsoft-Magazine", "Migliori caricatori softair", "Melhores carregadores de airsoft", "Najlepsze magazynki ASG"],
    "Cascos": ["Mejores cascos de airsoft", "Best airsoft helmets", "Meilleurs casques airsoft", "Die besten Airsoft-Helme", "Migliori elmetti softair", "Melhores capacetes de airsoft", "Najlepsze hełmy ASG"],
    "Chalecos, cinturones y portacargadores": ["Mejores chalecos de airsoft, cinturones y portacargadores", "Best airsoft vests, belts and mag pouches", "Meilleurs gilets airsoft, ceintures et porte-chargeurs", "Die besten Airsoft-Westen, Gürtel und Magazintaschen", "Migliori gilet softair, cinturoni e portacaricatori", "Melhores coletes de airsoft, cintos e porta-carregadores", "Najlepsze kamizelki ASG, pasy i ładownice"],
    "Comunicaciones": ["Mejores walkies, auriculares y PTT de airsoft", "Best airsoft radios, headsets and PTTs", "Meilleurs talkies-walkies, casques radio et PTT airsoft", "Die besten Funkgeräte, Headsets und PTT für Airsoft", "Migliori radio, cuffie e PTT softair", "Melhores rádios, auscultadores e PTT de airsoft", "Najlepsze radia, słuchawki i PTT do ASG"],
    "Gafas y máscaras": ["Mejores gafas y máscaras de airsoft", "Best airsoft goggles and masks", "Meilleurs masques et lunettes airsoft", "Die besten Airsoft-Brillen und -Masken", "Migliori maschere e occhiali softair", "Melhores máscaras e óculos de airsoft", "Najlepsze gogle i maski ASG"],
    "Guantes y protecciones": ["Mejores guantes y protecciones de airsoft", "Best airsoft gloves and protection", "Meilleurs gants et protections airsoft", "Die besten Airsoft-Handschuhe und Schützer", "Migliori guanti e protezioni softair", "Melhores luvas e proteções de airsoft", "Najlepsze rękawice i ochraniacze ASG"],
    "Herramientas y mantenimiento": ["Mejores herramientas de airsoft y mantenimiento", "Best airsoft tools and maintenance gear", "Meilleurs outils airsoft et produits d'entretien", "Die besten Airsoft-Werkzeuge und Pflegemittel", "Migliori attrezzi softair e prodotti per la manutenzione", "Melhores ferramentas de airsoft e produtos de manutenção", "Najlepsze narzędzia ASG i środki do konserwacji"],
    "Hop-up y cañones internos": ["Mejores hop-up y cañones internos de airsoft", "Best airsoft hop-ups and inner barrels", "Meilleurs canons internes et hop-up airsoft", "Die besten Airsoft-Innenläufe und Hop-ups", "Migliori canne interne e hop-up softair", "Melhores canos internos e hop-up de airsoft", "Najlepsze lufy wewnętrzne i hop-upy ASG"],
    "HPA y adaptadores": ["Mejores sistemas HPA de airsoft y adaptadores", "Best airsoft HPA systems and adapters", "Meilleurs systèmes HPA airsoft et adaptateurs", "Die besten HPA-Systeme und Adapter für Airsoft", "Migliori sistemi HPA softair e adattatori", "Melhores sistemas HPA de airsoft e adaptadores", "Najlepsze systemy HPA do ASG i adaptery"],
    "Lanzagranadas y granadas": ["Mejores granadas y lanzagranadas de airsoft", "Best airsoft grenades and grenade launchers", "Meilleures grenades et lance-grenades airsoft", "Die besten Airsoft-Granaten und Granatwerfer", "Migliori granate e lanciagranate softair", "Melhores granadas e lança-granadas de airsoft", "Najlepsze granaty i granatniki ASG"],
    "Linternas, láser y visión nocturna": ["Mejores linternas, láser y visión nocturna de airsoft", "Best airsoft lights, lasers and night vision", "Meilleures lampes, lasers et visions nocturnes airsoft", "Die besten Airsoft-Lampen, Laser und Nachtsichtgeräte", "Migliori torce, laser e visori notturni softair", "Melhores lanternas, lasers e visão noturna de airsoft", "Najlepsze latarki, lasery i noktowizory ASG"],
    "Miras y ópticas": ["Mejores miras y ópticas de airsoft", "Best airsoft sights, red dots and optics", "Meilleures optiques et viseurs airsoft", "Die besten Airsoft-Visiere und Optiken", "Migliori ottiche e mire softair", "Melhores miras e óticas de airsoft", "Najlepsze celowniki i kolimatory ASG"],
    "Mochilas, fundas y maletines": ["Mejores fundas, mochilas y maletines de airsoft", "Best airsoft gun bags, cases and backpacks", "Meilleures housses, sacs et mallettes airsoft", "Die besten Airsoft-Taschen, Koffer und Rucksäcke", "Migliori borse, zaini e valigette softair", "Melhores sacos, mochilas e malas de airsoft", "Najlepsze pokrowce, plecaki i walizki ASG"],
    "Otros accesorios": ["Mejores accesorios de airsoft", "Best airsoft accessories", "Meilleurs accessoires airsoft", "Das beste Airsoft-Zubehör", "Migliori accessori softair", "Melhores acessórios de airsoft", "Najlepsze akcesoria ASG"],
    "Piezas internas": ["Mejores piezas internas de airsoft", "Best airsoft internal parts", "Meilleures pièces internes airsoft", "Die besten Airsoft-Innenteile", "Migliori pezzi interni softair", "Melhores peças internas de airsoft", "Najlepsze części wewnętrzne ASG"],
    "Pistoleras": ["Mejores pistoleras de airsoft", "Best airsoft holsters", "Meilleurs holsters airsoft", "Die besten Airsoft-Holster", "Migliori fondine softair", "Melhores coldres de airsoft", "Najlepsze kabury ASG"],
    "Ropa y calzado": ["Mejor ropa de airsoft y calzado", "Best airsoft clothing and boots", "Meilleures tenues airsoft et chaussures", "Die beste Airsoft-Kleidung und Schuhe", "Migliori divise softair e calzature", "Melhor roupa de airsoft e calçado", "Najlepsza odzież ASG i obuwie"]
  };
  const DEPORTE = { it: "softair", pl: "ASG" }; // cómo se llama el airsoft en cada idioma (los demás, «airsoft»)

  function crear(CFG, BASE) {
    const PLAT = BASE.PLATAFORMAS;
    const nombreWeb = CFG.nombreWeb || "Catálogo Airsoft";
    // ---------- idioma: español en "/", los demás en "/en/", "/fr/"… (lista en datos/idiomas/lista.js) ----------
    // EN = «no es español». Los textos se escriben L("español", "inglés"); el resto de idiomas se busca por el texto inglés
    // en datos/idiomas/<idioma>.js y, si falta, sale en inglés. Si el texto lleva variables, el inglés va con F`…${x}…`
    // (así la clave es «…{0}…»). «node herramientas/idiomas.js» lista lo que falta por traducir.
    const IDI = CFG.idioma || "es", EN = IDI !== "es", TR = (raiz.IDIOMAS || {})[IDI] || {}, LOC = ((raiz.IDIOMAS_LISTA || []).find((x) => x[0] === IDI) || [0, 0, IDI === "en" ? "en-GB" : "es-ES"])[2];
    const XE = raiz.CATALOGO_EN || {}, X = IDI === "es" || IDI === "en" ? XE : Object.fromEntries(["CAT", "PLAT", "SISTEMAS", "VAL", "P"].map((k) => [k, { ...XE[k], ...TR[k] }]));
    const OPW = raiz.OPINIONES_WEB || {}, CPW = raiz.COMPATIBLES_WEB || {};
    const urlCorta = (u) => { if (/^https:/.test(u)) return u; const w = raiz.COMPAT_WEBS[u[0]]; return w[0] + u.slice(2) + w[1]; }; // «r:…» → dirección completa
    const { F, L } = raiz.Traductor(IDI, TR);
    // Cantidad + palabra con su plural (en polaco hay tres formas): datos/idiomas/<idioma>.js → n: { "rating": [una por forma] }
    const PLU = EN && TR.n ? new Intl.PluralRules(LOC) : null, FORMAS = PLU ? ["one", "few", "many", "other"].filter((x) => PLU.resolvedOptions().pluralCategories.includes(x)) : [];
    const cuantos = (n, es, en, esP) => { if (!EN) return plural(n, es, esP); const t = PLU && TR.n[en];
      if (PLU && !t && raiz.FALTAN) raiz.FALTAN.add("n: " + en);
      return t ? n + " " + (t[FORMAS.indexOf(PLU.select(n))] || t[t.length - 1]) : plural(n, en); };
    const V = (v) => (EN && X.VAL && X.VAL[v]) || v; // valor suelto (sistema, material, color, marca)
    const CAT = (c) => (EN && X.CAT && X.CAT[c]) || c;
    const PLATN = (k) => (EN && X.PLAT && X.PLAT[k]) || PLAT[k] || k;
    const SIS = EN && X.SISTEMAS ? X.SISTEMAS : SISTEMAS;
    const PRE = EN ? IDI + "/" : "";
    const base = CFG.rutaBase || "/", sitio = (CFG.urlSitio || "").replace(/\/$/, "") + "/";
    const href = (r) => CFG.modoHash ? "#/" + r : base + PRE + r;
    const absoluta = (r) => sitio + PRE + r;
    const pre = (i) => (!i || i === "es" ? "" : i + "/"); // carpeta de un idioma
    const hrefIdioma = (r, i) => base + pre(i) + r, absIdioma = (r, i) => sitio + pre(i) + r;
    const recurso = (f) => base + f; // css/js, siempre en la raíz
    let D = null;
    const CAT_FIJAS = ["Accesorios impresos en 3D"]; // existen aunque aún no tengan productos
    const CATEGORIAS = [...new Set([...BASE.productos.map((p) => p.categoria), ...CAT_FIJAS])]; // la gente solo puede elegir una de estas

    // Descripción escrita a partir de la ficha (productos de AirsoftZone): solo datos, nada copiado
    // ¿La ficha tiene contenido propio? (review, opinión, compatibilidad, guía o build de la comunidad, o la creamos nosotros).
    // Las fichas que solo traen datos de tienda (AirsoftZone) no se indexan hasta que lo tengan: evita miles de páginas
    // casi iguales a la de la tienda, que en un dominio nuevo restan calidad a todo el sitio. CONFIG.indexarFichasVacias = true lo desactiva.
    const conContenido = (p) => CFG.indexarFichasVacias === true || !p.az || !!(p.reviews.length || p.opiniones.length || p.web || p.compat.length || (p.conf || []).length || (p.refs || []).length || (p.guias || []).length || (p.builds || []).length);
    // Una ficha traducida solo sale en Google si tiene texto propio que traducir. Con solo vídeos o compatibilidades es casi igual en
    // los 7 idiomas y Google la descarta: en ese caso solo se le enseñan la española y la inglesa.
    const conTexto = (p) => !!(p.opiniones.length || p.web || (p.guias || []).length || (p.builds || []).length);
    // Desde el 31-dic-2026 vale también para español e inglés: sin texto propio (o 3 compatibilidades con fuente, o 3 vídeos) la ficha se ve en la
    // web pero va con noindex. Vuelve sola a Google en cuanto tenga su resumen en datos/opiniones-web.js o la primera opinión.
    const indexarFicha = (p, idioma) => conContenido(p) && (conTexto(p) || (["es", "en"].includes(idioma || IDI) && ((p.conf || []).length >= 3 || p.reviews.length >= 3)));
    function descAuto(p) {
      const f = p.ficha || {}, d = [];
      if (f.arma) d.push(L("plataforma ", "platform ") + f.arma);
      if (f.fps) d.push(f.fps + " FPS"); else if (f.julios) d.push(String(f.julios).replace(".", IDI === "en" ? "." : ",") + " J");
      if (f.cargador) d.push(L(`cargador de ${f.cargador} bolas`, F`${f.cargador}-round magazine`));
      if (f.gearbox) d.push("gearbox " + f.gearbox);
      if (f.rail) d.push(L("raíl ", "") + f.rail);
      if (f.rosca) d.push(L("rosca ", "thread ") + f.rosca);
      if (f.peso) d.push(f.peso >= 1000 ? String(+(f.peso / 1000).toFixed(2)).replace(".", IDI === "en" ? "." : ",") + " kg" : f.peso + " g");
      const tipo = p.sistema ? L(`${CAT(p.categoria)} · sistema ${p.sistema}`, F`${CAT(p.categoria)} · ${V(p.sistema)} system`) : (p.hojaAz && EN ? CAT(p.categoria) + " · " + p.hojaAz : CAT(p.categoria));
      return `${tipo}${d.length ? ". " + d.join(", ").replace(/^./, (x) => x.toUpperCase()) : ""}.`;
    }

    // ---------- datos ----------
    function construir(remoto) {
      const productos = BASE.productos.map((p) => ({ ...p, marca: marcaNorm(p.marca), tiendas: [...(p.tiendas || [])], comunidad: false }));
      const porId = {}, porClave = {};
      productos.forEach((p) => { porId[p.id] = p; porClave[clave(p.marca + p.modelo)] = p; });
      // Catálogo de AirsoftZone (datos/airsoftzone.js, colaboración con código AIRSOFTSP): suma la tienda a lo que ya existe y crea el resto
      const AZ = raiz.AIRSOFTZONE;
      if (AZ && Array.isArray(AZ.filas)) AZ.filas.forEach(([c, marcaAz, modelo, sistema, plats, ruta, precio, foto, fichaAz, hoja, disponible, igual]) => {
        const marca = marcaNorm(marcaAz), k = clave(marca + modelo), url = "https://www.airsoftzone.com/en/p/" + ruta + "/";
        const tienda = { nombre: "AirsoftZone", url, precio: precio ? (IDI === "en" ? "€" + (+precio).toFixed(2) : (+precio).toFixed(2).replace(".", ",") + " €") : "", codigo: "AIRSOFTSP", az: true, agotado: !disponible };
        const fichaP = fichaAz ? { ...fichaAz, fuente: url } : null, fotoP = foto ? "https://res.cloudinary.com/tmh-trading-gmbh/image/private/" + foto : "";
        const ya = (igual && porId[igual]) || porClave[k];
        if (ya) { if (!ya.tiendas.some((t) => t.az)) ya.tiendas.push(tienda); if (!ya.ficha && fichaP) ya.ficha = fichaP; if (!ya.foto) ya.foto = fotoP; return; }
        let id = slug(marca + " " + modelo); if (porId[id]) id += "-" + ruta.split("-").pop();
        const p = { id, categoria: AZ.cats[c], marca, modelo, sistema, material: "", color: "", plataformas: (plats || []).filter((x) => PLAT[x]), descripcion: "",
          tiendas: [tienda], ficha: fichaP, foto: fotoP, hojaAz: hoja, az: true, comunidad: false };
        productos.push(p); porId[id] = p; porClave[k] = p;
      });
      const r = remoto || {};
      // Textos traducidos por la Hoja («tr»): se enseña la traducción y el original se guarda en «orig» para el botón «Ver original»
      // Si la Hoja aún no la trae, vale la de datos/traducciones.js
      const TRAD = raiz.TRADUCCIONES || {};
      const traduce = (x, o, largos) => { const t = o.tr && typeof o.tr === "object" ? o.tr : {}, orig = {};
        Object.keys(largos).forEach((c) => { const s = typeof t[c] === "string" && t[c] ? t[c] : (TRAD[x[c]] || {})[IDI], v = x[c] && typeof s === "string" ? texto(s, largos[c] * 2) : ""; if (v && clave(v) !== clave(x[c])) { orig[c] = x[c]; x[c] = v; } });
        if (Object.keys(orig).length) x.orig = orig; return x; };
      const filas = (k) => Array.isArray(r[k]) ? r[k].filter((x) => x && typeof x === "object") : [];
      // Un producto citado por id: vale el id exacto o uno escrito con otros guiones/mayúsculas
      const prod = (id) => porId[id] || porClave[clave(id)] || null;
      const revRemotas = filas("reviews").map((v) => ({ producto: texto(v.producto, 120), url: v.url, autor: texto(v.autor, 80), fecha: v.fecha, tipo: TIPOS_VIDEO.includes(v.tipo) ? v.tipo : "" }));
      const ofertasGenerales = [];

      filas("productos").forEach((x) => {
        const marca = marcaNorm(texto(x.marca, 60)), modelo = texto(x.modelo, 100);
        if (!marca || !modelo) return;
        const existente = porClave[clave(marca + modelo)];
        const id = existente ? existente.id : slug(marca + " " + modelo);
        if (!id) return;
        if (enlace(x.review)) revRemotas.push({ producto: id, url: enlace(x.review), autor: texto(x.vendedor, 80), fecha: x.fecha });
        const tienda = enlace(x.enlace_compra) ? { nombre: texto(x.vendedor, 80) || L("Web del vendedor", "Seller's site"), url: enlace(x.enlace_compra), precio: texto(x.precio, 20) } : null;
        const limpio = { material: texto(x.material, 60), color: texto(x.color, 60), sistema: sistemaNorm(x.sistema), descripcion: texto(x.descripcion, 1000) };
        const des = traduce({ descripcion: limpio.descripcion }, x, { descripcion: 1000 });
        if (existente) { // producto ya existente: suma tienda y completa datos que falten
          if (tienda && !existente.tiendas.some((t) => t.url === tienda.url)) existente.tiendas.push(tienda);
          Object.keys(limpio).forEach((k) => { if (!existente[k] && limpio[k]) { existente[k] = limpio[k]; if (k === "descripcion") Object.assign(existente, des); } });
          lista(x.plataformas).forEach((k) => { if (PLAT[k] && !existente.plataformas.includes(k)) existente.plataformas.push(k); });
          return;
        }
        const cat = ({ "Protección": "Guantes y protecciones" })[texto(x.categoria, 60)] || texto(x.categoria, 60);
        const p = { id, categoria: CATEGORIAS.includes(cat) ? cat : "Otros accesorios", marca, modelo, ...limpio, ...des,
          plataformas: lista(x.plataformas).filter((k) => PLAT[k]), tiendas: tienda ? [tienda] : [], comunidad: true };
        productos.push(p); porId[id] = p; porClave[clave(marca + modelo)] = p;
      });
      filas("tiendas").forEach((t) => {
        const p = t.producto ? prod(t.producto) : null;
        const caduca = t.caduca && !isNaN(new Date(t.caduca)) ? String(t.caduca).slice(0, 10) : "";
        if (caduca && new Date(caduca) < new Date(new Date().toISOString().slice(0, 10))) return; // oferta caducada
        const x = { nombre: texto(t.nombre, 80), url: enlace(t.url), precio: texto(t.precio, 20), codigo: texto(t.codigo, 30).replace(/\s/g, ""), nota: texto(t.oferta, 120), caduca };
        if (!x.nombre) return;
        if (p && p.tiendas.some((y) => y.url && y.url === x.url && y.codigo === x.codigo)) return; // repetida
        if (p && x.url) p.tiendas.push(x);
        else if (!t.producto && (x.url || x.codigo)) ofertasGenerales.push(x);
      });

      productos.forEach((p) => { p.ultimaReview = 0; p.reviews = []; p.opiniones = []; p.compat = []; p.refs = []; p.builds = []; p.piezasTop = []; p.catSlug = slug(p.categoria); });
      // Reviews: solo vídeos de redes conocidas y sin repetir el mismo vídeo en la misma ficha
      let nRev = 0;
      [...BASE.reviews, ...revRemotas].forEach((v) => {
        const p = prod(v.producto), url = enlace(v.url); if (!p || !url) return;
        const i = video(url); if (i.enlace) return;
        const k = i.yt || i.src; if (p.reviews.some((w) => { const j = video(w.url); return (j.yt || j.src) === k; })) return;
        // _t: cuándo se subió (fecha de la Hoja); las del catálogo base sin fecha van detrás, en su orden
        const t = Date.parse(v.fecha || ""); nRev++;
        p.reviews.push({ ...v, producto: p.id, url, _t: isNaN(t) ? nRev : t });
        p.ultimaReview = Math.max(p.ultimaReview || 0, isNaN(t) ? nRev : t);
      });
      // Opiniones: estrellas 1–5 obligatorias, utilidad 0–5, textos limpios y sin la misma opinión repetida
      [...BASE.opiniones, ...filas("opiniones")].forEach((o) => {
        const p = prod(o.producto), estrellas = entre(o.estrellas, 1, 5); if (!p || !estrellas) return;
        const x = { producto: p.id, estrellas, utilidad: entre(o.utilidad, 1, 5), pros: texto(o.pros, 300), contras: texto(o.contras, 300), texto: texto(o.texto, 1500),
          nombre: texto(o.nombre, 40), nivel: texto(o.nivel, 30), fecha: o.fecha };
        x.k = clave(x.nombre + x.pros + x.contras + x.texto);
        if (p.opiniones.some((y) => y.k === x.k && y.estrellas === x.estrellas)) return;
        p.opiniones.push(traduce(x, o, { pros: 300, contras: 300, texto: 1500 }));
      });
      // Compatibilidades: con una pieza del catálogo (enlace entre fichas) o con una pieza que aún no está (nombre + marca),
      // y en los dos casos con su REFERENCIA del fabricante y cómo encaja. «verificado» = comprobado por Review Airsoft (lo marca Saul en la Hoja).
      const ENCAJES = ["directo", "ajustes", "adaptador"];
      [...BASE.compatibilidades.map((c) => ({ ...c, verificado: c.verificado !== false })), ...filas("compatibilidades")].forEach((c) => {
        const a = prod(c.producto_a), b = c.producto_b ? prod(c.producto_b) : null;
        if (!a || a === b) return;
        const { nota, orig } = traduce({ nota: texto(c.nota, 200) }, c, { nota: 200 }), referencia = texto(c.referencia, 60), encaje = ENCAJES.includes(c.encaje) ? c.encaje : "";
        const verificado = c.verificado === true || /^(true|si|sí|x|1|ok)$/i.test(String(c.verificado || "").trim());
        const nombre = b ? "" : texto(c.pieza_nombre, 100), marca = b ? "" : marcaNorm(texto(c.pieza_marca, 60));
        if (!b && !nombre) return;
        const k = b ? b.id : clave(marca + nombre);
        const ya = a.refs.find((r) => r.k === k && clave(r.referencia) === clave(referencia));
        if (ya) { ya.verificado = ya.verificado || verificado; return; } // repetida: solo puede ganar el sello
        if (referencia || !b || verificado) a.refs.push({ k, id: b ? b.id : "", nombre, marca, referencia, encaje, nota, orig, verificado });
        if (b && !a.compat.some((y) => y.id === b.id)) { a.compat.push({ id: b.id, nota }); b.compat.push({ id: a.id, nota }); }
      });
      // Confirmadas en 2 webs o más (datos/compatibles-web.js): salen en la réplica y también en la ficha de la pieza
      productos.forEach((p) => { p.conf = []; p.noVale = (CPW[p.id] || {}).no || []; });
      Object.keys(CPW).forEach((id) => { const a = prod(id); if (!a) return;
        CPW[id].si.forEach(([pieza, f, notaEs, notaEn]) => {
          const b = typeof pieza === "string" ? prod(pieza) : null, nota = L(notaEs || "", notaEn || "");
          if (typeof pieza === "string" && !b) return;
          a.conf.push({ id: b ? b.id : "", nombre: b ? "" : L(pieza[0], pieza[1]), f, nota });
          if (!b) return;
          b.conf.push({ id: a.id, f, nota });
          const n2 = L("Confirmado en 2 webs", "Confirmed by 2 sites");
          if (!a.compat.some((y) => y.id === b.id)) { a.compat.push({ id: b.id, nota: n2 }); b.compat.push({ id: a.id, nota: n2 }); }
        }); });
      // Páginas «Piezas compatibles con…» donde sale cada pieza (COMPATIBLES_FICHAS). Si ninguna réplica confirmada es de ese tema, el tema va como una fila más
      Object.entries(raiz.COMPATIBLES_FICHAS || {}).forEach(([id, [, temas, webs]]) => { const p = prod(id); if (!p) return;
        p.temas = temas;
        temas.forEach((s) => { const t = temaCompat(s); if (t && !p.conf.some((c) => c.id && t[2](prod(c.id)))) p.conf.push({ tema: s, nombre: t[1], f: webs.map(urlCorta) }); }); });
      // Builds de la comunidad: piezas sacadas del catálogo (ids que existen), FPS/julios con sentido y votos «me sirvió»
      const utiles = {};
      if (r.utiles && typeof r.utiles === "object") Object.keys(r.utiles).slice(0, 20000).forEach((k) => {
        const n = Math.floor(+r.utiles[k]); if (/^[a-z0-9]{8,12}$/.test(k) && n > 0 && n < 1e7) utiles[k] = n; });
      const numero = (v, max) => { const x = parseFloat(String(v == null ? "" : v).replace(",", ".")); return x > 0 && x <= max ? Math.round(x * 100) / 100 : 0; };
      [...(BASE.builds || []), ...filas("builds")].forEach((b) => {
        const p = prod(b.producto); if (!p) return;
        const piezas = [...new Set(lista(b.piezas).map(prod).filter((o) => o && o !== p).map((o) => o.id))].slice(0, 20);
        const nombre = texto(b.nombre, 80); if (!nombre || !piezas.length) return;
        const autor = texto(b.autor, 40), rol = texto(b.rol, 30);
        const id = /^[a-z0-9]{8,12}$/.test(String(b.id || "")) ? String(b.id) : huella(p.id + nombre + autor + piezas.join());
        const firma = clave(nombre + autor) + piezas.join();
        if (p.builds.some((x) => x.id === id || x.firma === firma)) return; // repetida
        p.builds.push(traduce({ id, firma, nombre, rol: ROLES.includes(rol) ? rol : "", piezas, fps: numero(b.fps, 800), julios: numero(b.julios, 10),
          media: enlace(b.media), nota: texto(b.nota, 600), autor, fecha: b.fecha, utiles: utiles[id] || 0 }, b, { nota: 600 }));
      });
      // Arreglos y modificaciones (tipo foro): fallo + solución, o modificación, con vídeo y las piezas usadas con su referencia
      productos.forEach((p) => { p.guias = []; });
      filas("guias").forEach((g) => {
        const p = prod(g.producto); if (!p) return;
        const titulo = texto(g.titulo, 120); if (!titulo) return;
        const id = /^[a-z0-9]{8,12}$/.test(String(g.id || "")) ? String(g.id) : huella(p.id + titulo + texto(g.autor, 40));
        if (p.guias.some((x) => x.id === id)) return;
        const piezas = [...new Set(lista(g.piezas).map(prod).filter((o) => o && o !== p).map((o) => o.id))].slice(0, 20);
        const otras = String(g.piezas_ref || "").split(/\n|;/).map((x) => texto(x, 140)).filter(Boolean).slice(0, 20);
        const v = enlace(g.video);
        p.guias.push(traduce({ id, tipo: TIPOS_GUIA.includes(g.tipo) ? g.tipo : "modificacion", titulo, problema: texto(g.problema, 800), solucion: texto(g.solucion, 1500),
          video: v && !video(v).enlace ? v : "", piezas, otras, autor: texto(g.autor, 40), fecha: g.fecha, utiles: utiles[id] || 0 }, g, { titulo: 120, problema: 800, solucion: 1500 }));
      });
      productos.forEach((p) => p.guias.sort((a, b) => b.utiles - a.utiles || String(b.fecha || "").localeCompare(String(a.fecha || ""))));
      // «Piezas que más funcionan»: cuántas builds usan cada pieza (y cuántos «me sirvió» suman). Refuerza las compatibilidades.
      productos.forEach((p) => {
        if (!p.builds.length) return;
        p.builds.sort((a, b) => b.utiles - a.utiles || String(b.fecha || "").localeCompare(String(a.fecha || "")));
        const cuenta = {};
        p.builds.forEach((b) => b.piezas.forEach((id) => { const c = cuenta[id] = cuenta[id] || { id, n: 0, u: 0 }; c.n++; c.u += b.utiles; }));
        p.piezasTop = Object.values(cuenta).sort((a, b) => b.n - a.n || b.u - a.u);
        p.piezasTop.forEach(({ id, n }) => {
          const o = porId[id], ya = p.compat.find((c) => c.id === id);
          if (ya) ya.builds = n; else { p.compat.push({ id, nota: "", builds: n }); o.compat.push({ id: p.id, nota: "", builds: n }); }
        });
      });
      productos.forEach((p) => {
        const n = p.opiniones.length, suma = p.opiniones.reduce((a, o) => a + +o.estrellas, 0);
        p.media = n ? suma / n : 0;
        p.puntuacion = (3 * 3.5 + suma) / (3 + n); // media bayesiana: dos opiniones de 5 no ganan a cincuenta de 4,8
        if (p.az && !p.descripcion) p.descripcion = descAuto(p);
        const t = X.P && X.P[p.id];
        const enTxt = t ? [t[0], t[1]] : [];
        const extraEn = X.CAT ? [X.CAT[p.categoria], V(p.sistema), ...p.plataformas.map((x) => X.PLAT && X.PLAT[x])] : [];
        p.refsK = p.refs.map((x) => clave(x.referencia)).filter(Boolean).join("|");
        p.texto = norm([...p.refs.map((x) => x.referencia + " " + x.nombre + " " + x.marca), p.marca, p.modelo, p.categoria, p.sistema, p.material, p.color, p.descripcion, ...p.plataformas.map((x) => PLAT[x] || x), ...enTxt, ...extraEn,
          ...(X.VAL ? valores(p.material + "/" + p.color).map((v) => X.VAL[v]) : [])].filter(Boolean).join(" "));
        p.modeloOrig = p.modelo;
        p.web = OPW[p.id] || null; // resumen con fuentes de datos/opiniones-web.js
        if (EN && t) { if (t[0] || (XE.P[p.id] || [])[0]) p.modelo = t[0] || XE.P[p.id][0]; if (t[1]) { p.descripcion = t[1]; delete p.orig; } }
        p.nombre = (p.marca === "VARIOS" ? p.modelo : V(p.marca) + " " + p.modelo).trim(); // «Varios» no es una marca: no se pone delante
      });
      const categorias = [...new Set([...productos.map((p) => p.categoria), ...CAT_FIJAS])];
      const marcas = {};
      productos.forEach((p) => { const s = slug(p.marca); if (s && p.marca !== "VARIOS") (marcas[s] = marcas[s] || { nombre: V(p.marca), n: 0 }).n++; });
      // Votos «¿Cuál elegirías?»: { "a-vs-b": { a: 3, b: 5 } } (la Hoja los cuenta; aquí solo se validan)
      const votos = {};
      if (r.votos && typeof r.votos === "object") Object.keys(r.votos).slice(0, 20000).forEach((k) => {
        // «me-gusta-vs-no-me-gusta-vs-ID» = Sí / No de una ficha: mismo formato que una comparación, así la Hoja lo cuenta sin cambios
        const gusta = k.startsWith(GUSTA), ids = gusta ? ["me-gusta", "no-me-gusta"] : k.split("-vs-");
        if (gusta ? !porId[k.slice(GUSTA.length)] : !ids.every((id) => porId[id])) return;
        votos[k] = {}; ids.forEach((id) => { const n = Math.floor(+r.votos[k][id]); if (n > 0 && n < 1e7) votos[k][id] = n; });
      });
      D = { productos, porId, categorias, marcas, ofertasGenerales, votos };
      return D;
    }

    // Caché por catálogo (con miles de productos, ordenar y buscar parecidos en cada ficha es lo que más tarda)
    let cache = { D: null };
    const enCache = (k, fn) => { if (cache.D !== D) cache = { D }; return k in cache ? cache[k] : (cache[k] = fn()); };
    const ordenados = () => enCache("ordenados", () => ordenar(D.productos));
    const ordenar = (arr, orden) => arr.slice().sort({
      valorados: (a, b) => b.puntuacion - a.puntuacion || b.reviews.length - a.reviews.length || a.nombre.localeCompare(b.nombre),
      reviews: (a, b) => b.reviews.length - a.reviews.length || b.puntuacion - a.puntuacion || a.nombre.localeCompare(b.nombre),
      az: (a, b) => a.nombre.localeCompare(b.nombre)
    }[orden] || ((a, b) => b.puntuacion - a.puntuacion || b.reviews.length - a.reviews.length || a.nombre.localeCompare(b.nombre)));

    // Búsqueda por parecido: primero lo que EMPIEZA por lo escrito, luego lo que lo CONTIENE en el nombre o la marca,
    // luego el resto del texto (descripción, categoría, inglés) y por último errores de una letra («tokio» → Tokyo).
    const casiIgual = (a, b) => { // distancia de edición ≤ 1
      if (Math.abs(a.length - b.length) > 1) return false;
      let i = 0, j = 0, e = 0;
      while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false;
        if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
      return e + (a.length - i) + (b.length - j) <= 1;
    };
    function puntos(p, q) {
      const qn = norm(q).trim(), w = qn.split(/[^a-z0-9]+/).filter(Boolean); if (!w.length) return 0;
      const qk = clave(q); if (qk.length >= 4 && p.refsK && p.refsK.includes(qk)) return 70; // referencia de una pieza compatible («ML-MR70» = «mlmr70»)
      const nom = norm(p.nombre + " " + p.marca + " " + (p.modeloOrig || "")), trozos = nom.split(/[^a-z0-9]+/).filter(Boolean);
      const compacto = nom.replace(/[^a-z0-9]/g, "");
      let total = nom.startsWith(qn) || norm(p.modelo).startsWith(qn) ? 60 : 0;
      for (const x of w) {
        let v = 0;
        if (trozos.some((t) => t.startsWith(x))) v = 40;
        else if (nom.includes(x) || compacto.includes(x)) v = 25;
        else if (x.length >= 3 && p.texto.includes(x)) v = 8;
        else if (x.length >= 4 && trozos.some((t) => casiIgual(t.slice(0, x.length + 1), x) || casiIgual(t, x))) v = 5;
        if (!v) return 0;
        total += v;
      }
      return total + Math.min(p.opiniones.length, 10) * .1 + Math.min(p.reviews.length, 5) * .2;
    }
    const buscar = (q) => D.productos.map((p) => [p, puntos(p, q)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1] || a[0].nombre.localeCompare(b[0].nombre)).map((x) => x[0]);
    const sugerir = (q, n) => norm(q).trim() ? buscar(q).slice(0, n || 8) : [];
    const porCategoria = (catSlug, sisSlug) => D.productos.filter((p) => p.catSlug === catSlug && (!sisSlug || slug(p.sistema) === sisSlug));
    const nombreCat = (catSlug) => D.categorias.find((c) => slug(c) === catSlug);
    const sistemasDe = (arr) => [...new Set(arr.map((p) => p.sistema).filter(Boolean))].sort();

    const CATS_REPLICA = ["Fusiles de asalto", "Subfusiles", "DMR y francotirador", "Pistolas", "Escopetas"];
    const esReplica = (p) => CATS_REPLICA.includes(p.categoria);
    function compatibles(p) {
      const mias = new Set(p.plataformas.filter((x) => x !== "jugador" && x !== "cabeza"));
      const grupos = {};
      const añadir = (o, nota) => { (grupos[o.categoria] = grupos[o.categoria] || new Map()).set(o.id, { o, nota }); };
      p.compat.slice().sort((a, b) => (b.builds || 0) - (a.builds || 0)).forEach((c) => añadir(D.porId[c.id], c.nota ||
        (c.builds ? L("Usada en ", "Used in ") + cuantos(c.builds, "build", "build") : L("Indicado por la comunidad", "Suggested by the community"))));
      if (mias.size) ordenados().forEach((o) => {
        // automático solo entre réplica ↔ pieza/accesorio (dos réplicas no son "compatibles", son alternativas)
        if (o.id === p.id || o.categoria === p.categoria || esReplica(o) === esReplica(p)) return;
        const comun = o.plataformas.filter((x) => mias.has(x));
        if (comun.length && !(grupos[o.categoria] && grupos[o.categoria].has(o.id))) añadir(o, PLATN(comun[0]));
      });
      return grupos;
    }
    const parecidos = (p) => enCache("par:" + p.id, () => ordenados().filter((o) => o.id !== p.id && o.categoria === p.categoria &&
      (o.sistema === p.sistema || o.plataformas.some((x) => p.plataformas.includes(x) && x !== "jugador"))).slice(0, 6));

    // ---------- vídeos ----------
    function video(url) {
      const u = String(url); let m;
      if ((m = u.match(/youtube\.com\/shorts\/([\w-]{6,})/))) return { red: "YouTube Shorts", vertical: true, yt: m[1] };
      if ((m = u.match(/(?:youtu\.be\/|[?&]v=|youtube\.com\/(?:embed|live)\/)([\w-]{6,})/))) return { red: "YouTube", vertical: false, yt: m[1] };
      if ((m = u.match(/tiktok\.com\/.*video\/(\d+)/))) return { red: "TikTok", vertical: true, src: "https://www.tiktok.com/embed/v2/" + m[1] };
      if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/))) return { red: "Instagram", vertical: true, src: "https://www.instagram.com/" + (m[1] === "p" ? "p" : "reel") + "/" + m[2] + "/embed" };
      if (/facebook\.com|fb\.watch/.test(u)) return { red: "Facebook", vertical: false, src: "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(u) };
      return { red: L("Vídeo", "Video"), enlace: true };
    }
    // Orden en la ficha: primero las reviews largas (horizontales), luego Shorts, luego TikTok/Instagram
    const pesoVideo = (v) => { const i = video(v.url); return i.enlace ? 4 : !i.vertical ? 0 : i.yt ? 1 : 2; };
    // Las reviews largas primero; entre iguales, la última que se ha subido
    // Creadores que solo dejan el vídeo en la ficha de su producto (soloFicha en CREADORES): ni el vídeo ni su miniatura salen en otras páginas
    const videosFuera = (p) => p.reviews.filter((v) => !v.soloFicha);
    const ordenVideos = (a, b) => pesoVideo(a) - pesoVideo(b) || b._t - a._t;
    // Los creadores que nos dejan enseñar sus vídeos (CREADORES en datos/catalogo.js) llevan enlace a su canal
    const CANALES = BASE.canales || {}, canalDe = (a) => (Object.prototype.hasOwnProperty.call(CANALES, a) ? CANALES[a] : "");
    const autorVideo = (a) => canalDe(a) ? `<a href="${esc(canalDe(a))}" target="_blank" rel="noopener">${esc(a)}</a>` : esc(a);
    function htmlVideo(v, p) {
      const i = video(v.url);
      const pie = `<p class="video-pie">${v.tipo && TIPO_VIDEO_TXT[v.tipo] ? `<b>${esc(TIPO_VIDEO_TXT[v.tipo])}</b> · ` : ""}${esc(i.red)}${v.autor ? " · " + autorVideo(v.autor) : ""}${i.yt && canalDe(v.autor) ? ` · <a href="https://www.youtube.com/watch?v=${esc(i.yt)}" target="_blank" rel="noopener">${L("Ver el vídeo original", "Watch the original video")}</a>` : ""}</p>`;
      const alt = L("Review de ", "Review of ") + p.nombre + (v.autor ? L(" por ", " by ") + v.autor : "");
      if (i.enlace) return `<div><a class="enlace-video" href="${esc(v.url)}" target="_blank" rel="noopener nofollow">▶ ${esc(alt)}</a></div>`;
      const red = slug(i.red);
      const caja = (i.vertical ? "vertical" : "horizontal") + " " + red;
      // Todo se carga al pulsar: la página va rápida y las fichas quedan limpias (sin barras ni recortes de Instagram/TikTok)
      // Instagram: el reel va incrustado directamente, recortando la cabecera («Ver perfil»), las bandas negras y el pie del embed
      if (i.red === "Instagram") return `<div><div class="video vertical instagram recorte"><iframe src="${esc(i.src)}" loading="lazy" scrolling="no" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${esc(alt)}"></iframe></div>${pie}</div>`;
      const dentro = i.yt
        ? `<button class="yt" data-src="https://www.youtube-nocookie.com/embed/${esc(i.yt)}?autoplay=1" aria-label="${L("Reproducir", "Play")} ${esc(alt)}"><img src="https://i.ytimg.com/vi/${esc(i.yt)}/hqdefault.jpg" alt="${esc(alt)}" loading="lazy" width="480" height="360"><span class="play">▶</span></button>`
        : `<button class="yt emb" data-src="${esc(i.src)}" aria-label="${L("Reproducir", "Play")} ${esc(alt)}"><span class="emb-red">${esc(i.red)}</span><span class="play">▶</span><span class="emb-txt">${esc(p.nombre)}</span></button>`;
      return `<div data-t="${esc(v.tipo || "review")}" style="${i.vertical ? "" : "grid-column:1/-1"}"><div class="video ${caja}">${dentro}</div>${pie}</div>`;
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
      mas: "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z",
      cubo: "M12 2 3 7v10l9 5 9-5V7zm0 2.3 6.6 3.7L12 11.7 5.4 8zM5 9.7l6 3.4v6.6l-6-3.4zm8 10v-6.6l6-3.4v6.6z",
      gafas: "M2 8h20v4a4 4 0 0 1-4 4h-2.6l-2-2.6h-2.8l-2 2.6H6a4 4 0 0 1-4-4zm3 2v2a1.6 1.6 0 0 0 1.6 1.6H9l1-1.6H5zm9 0 1 1.6v.4h2.4A1.6 1.6 0 0 0 19 12v-2z",
      casco: "M12 4a9 9 0 0 1 9 9v3h-4.5v-3h-2v5H3v-5a9 9 0 0 1 9-9z",
      mochila: "M9 3h6v2h.5A3.5 3.5 0 0 1 19 8.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8.5A3.5 3.5 0 0 1 8.5 5H9zm-1 9v2h8v-2z",
      pistolera: "M6 3h12v3.5l-3 2.5v12H9V9L6 6.5zm3 3v1h6V6z"
    };
    const CAT_ICONO = {
      "Fusiles de asalto": ["rifle", "#FF6B00"], "Subfusiles": ["smg", "#FF9500"], "DMR y francotirador": ["dmr", "#A2845E"],
      "Pistolas": ["pistola", "#FF3B30"], "Escopetas": ["escopeta", "#AF52DE"], "Lanzagranadas y granadas": ["granada", "#5E7D3A"],
      "Cargadores": ["cargador", "#5856D6"], "Baterías y cargadores de batería": ["bateria", "#34C759"], "Hop-up y cañones internos": ["hopup", "#007AFF"],
      "Piezas internas": ["engranaje", "#8E8E93"], "Miras y ópticas": ["mira", "#FF2D55"], "Linternas, láser y visión nocturna": ["linterna", "#FFB800"],
      "Guantes y protecciones": ["escudo", "#30B0C7"], "Gafas y máscaras": ["gafas", "#5AC8FA"], "Cascos": ["casco", "#4F5B3A"],
      "Mochilas, fundas y maletines": ["mochila", "#7D6B57"], "Pistoleras": ["pistolera", "#C0392B"], "Chalecos, cinturones y portacargadores": ["chaleco", "#6B7B3A"], "Ropa y calzado": ["ropa", "#8C6E4A"],
      "Comunicaciones": ["radio", "#32ADE6"], "Bolas, gas y consumibles": ["bolas", "#00C7BE"], "HPA y adaptadores": ["botella", "#0A84FF"],
      "Herramientas y mantenimiento": ["llave", "#636366"], "Bocachas, silenciadores y trazadoras": ["bocacha", "#3A3A3C"], "Otros accesorios": ["mas", "#AC8E68"], "Accesorios impresos en 3D": ["cubo", "#00B3A4"]
    };
    const icono = (cat, clase) => { const [g, c] = CAT_ICONO[cat] || ["mas", "#8E8E93"];
      return `<span class="ico ${clase || ""}" style="--c:${c}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${G[g]}"/></svg></span>`; };
    const nota = (p) => p.opiniones.length ? `<span class="val"><b>★ ${p.media.toFixed(1)}</b> · ${p.opiniones.length}</span>` : `<span class="val">${L("Sin valoraciones", "No ratings")}</span>`;

    // ---------- piezas ----------
    function fila(p) {
      return `<a class="fila" href="${href("p/" + p.id + "/")}">${p.foto && urlSegura(p.foto) ? `<img class="foto-fila" src="${esc(p.foto)}" alt="" width="40" height="40" loading="lazy" referrerpolicy="no-referrer">` : icono(p.categoria)}
        <span class="fila-txt"><span class="t">${esc(p.modelo)}</span><span class="s">${esc(V(p.marca))}${p.sistema ? " · " + esc(V(p.sistema)) : ""}</span>${nota(p)}</span>
        ${p.reviews.length ? `<span class="chip-video" title="${L("Tiene review en vídeo", "Has a video review")}">▶</span>` : ""}<span class="pill">${L("Ver", "View")}</span></a>`;
    }
    function ficha(p) { // tarjeta grande para carruseles
      const v = videosFuera(p).sort(ordenVideos).map((r) => video(r.url)).find((i) => i.yt); // portada: la review larga si la hay
      return `<a class="tarjeta" href="${href("p/" + p.id + "/")}">
        <span class="portada-t" style="--c:${(CAT_ICONO[p.categoria] || [, "#8E8E93"])[1]}">${v ? `<img src="https://i.ytimg.com/vi/${esc(v.yt)}/mqdefault.jpg" alt="${L("Review de", "Review of")} ${esc(p.nombre)}" loading="lazy" width="320" height="180">` : p.foto && urlSegura(p.foto) ? `<img class="foto-t" src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy" width="320" height="180" referrerpolicy="no-referrer">` : icono(p.categoria, "xl")}</span>
        <span class="t">${esc(p.modelo)}</span><span class="s">${esc(V(p.marca))}</span>${nota(p)}</a>`;
    }
    const rejilla = (arr, max) => arr.length ? `<div class="lista" id="rejilla">${arr.slice(0, max || 1e9).map(fila).join("")}</div>`
      : `<div class="vacio">${L("Aquí no hay nada todavía.", "Nothing here yet.")}<br><br><a class="boton" href="${href("anadir/")}">${L("Añádelo tú", "Add it yourself")}</a></div>`;
    // Rankings de categoría: una sección por marca. Las marcas con un solo producto van juntas al final en «Otras marcas».
    const marcaGrupo = (m) => (valores(m)[0] || "").replace(/\s*\([^)]*\)/g, ""); // «BEGADI / CYMA» → BEGADI, «JING GONG (JG)» → JING GONG
    const MAX_MARCA = 6, MAX_OTRAS = 60;
    function gruposMarca(res, orden) { // res ya viene ordenado: dentro de cada marca se respeta
      const m = new Map(), suma = (g) => g.ps.reduce((n, p) => n + p.reviews.length, 0);
      res.forEach((p) => { const nombre = marcaGrupo(p.marca), s = slug(nombre); if (!m.has(s)) m.set(s, { s, nombre: V(nombre), ps: [] }); m.get(s).ps.push(p); });
      const todas = [...m.values()].sort((a, b) => (orden === "az" ? 0 : orden === "reviews" ? suma(b) - suma(a) : b.ps.length - a.ps.length) || a.nombre.localeCompare(b.nombre));
      const sueltas = todas.filter((g) => g.ps.length === 1);
      if (sueltas.length < 3 || sueltas.length === todas.length) return todas;
      const suyas = new Set(sueltas.map((g) => g.ps[0]));
      return [...todas.filter((g) => g.ps.length > 1), { s: "", nombre: L("Otras marcas", "Other brands"), ps: res.filter((p) => suyas.has(p)) }];
    }
    const visibles = (g) => g.ps.slice(0, g.s ? MAX_MARCA : MAX_OTRAS);
    function porMarcas(grupos, filtro) {
      const ancla = (g) => "marca-" + (g.s || "otras");
      return `${CFG.modoHash ? "" : `<nav class="chips-tipo" aria-label="${L("Marcas", "Brands")}">${grupos.map((g) => `<a href="#${ancla(g)}">${esc(g.nombre)} <span>${g.ps.length}</span></a>`).join("")}</nav>`}
        <div id="rejilla">${grupos.map((g) => `<section class="marca-g" id="${ancla(g)}"><h2>${esc(g.nombre)} <span>${g.ps.length}</span></h2><div class="lista">${visibles(g).map(fila).join("")}${g.ps.length > visibles(g).length
          ? `<a class="fila ver-mas" href="${href("")}?${filtro}${g.s ? "&marca=" + g.s : ""}"><span class="fila-txt">${L("Ver todos", "See all")}${g.s ? " · " + esc(g.nombre) : ""}</span><span class="cuenta">${g.s ? g.ps.length : ""}</span><span class="chev">›</span></a>` : ""}</div></section>`).join("")}</div>`;
    }
    const carrusel = (arr) => `<div class="carrusel">${arr.map(ficha).join("")}</div>`;
    const migas = (items) => `<nav class="migas" aria-label="${L("Migas", "Breadcrumbs")}"><a href="${href("")}">${L("Explorar", "Explore")}</a>${items.map(([t, r]) => ` <span>›</span> ${r != null ? `<a href="${href(r)}">${esc(t)}</a>` : `<span>${esc(t)}</span>`}`).join("")}</nav>`;
    const ordenSelect = (orden, conRelevancia) => `<label class="orden">${L("Ordenar", "Sort")} <select id="orden">
        ${conRelevancia ? `<option value="relevancia" ${!orden || orden === "relevancia" ? "selected" : ""}>${L("Más parecido", "Best match")}</option>` : ""}
        <option value="valorados" ${orden === "valorados" ? "selected" : ""}>${L("Mejor valorados", "Top rated")}</option>
        <option value="reviews" ${orden === "reviews" ? "selected" : ""}>${L("Más reviews", "Most reviews")}</option>
        <option value="az" ${orden === "az" ? "selected" : ""}>A–Z</option></select></label>`;
    const top3 = (arr) => ordenar(arr).slice(0, 3).map((p) => p.nombre).join(", ");
    const destacan = (arr) => !arr.length ? "" : (arr.some((p) => p.opiniones.length) ? L("Ahora mismo destacan ", "Current standouts: ") : L("Incluye modelos como ", "Includes models such as ")) + top3(arr) + ".";
    const seccion = (titulo, cuerpo, enlace) => `<section class="sec"><div class="sec-cab"><h2>${titulo}</h2>${enlace ? `<a href="${href(enlace[1])}">${esc(enlace[0])}</a>` : ""}</div>${cuerpo}</section>`;
    const faq = (todas) => { const pares = todas.filter(([, a]) => a); return pares.length ? seccion(L("Preguntas frecuentes", "FAQ"), `<div class="lista">${pares.map(([q, a]) => `<details class="pregunta"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`) : ""; };
    const lupa = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a7 7 0 0 1 5.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>`;
    const buscador = (q) => `<form class="busca" action="${href("")}" method="get" role="search">${lupa}<input name="q" type="search" value="${esc(q || "")}" placeholder="${L("Réplicas, piezas, equipo…", "Replicas, parts, gear…")}" aria-label="${L("Buscar en el catálogo", "Search the catalogue")}"></form>`;

    // ---------- páginas ----------
    // Cada página devuelve { titulo, descripcion, html, jsonld[], ruta, indexar }
    // ---------- búsqueda con filtros (marca, tipo, sistema, material, color) ----------
    const FACETAS = [["marca", L("Marca", "Brand"), (p) => p.marca], ["tipo", L("Tipo de producto", "Product type"), (p) => p.categoria], ["sistema", L("Sistema", "System"), (p) => p.sistema],
      ["material", "Material", (p) => p.material], ["color", "Color", (p) => p.color]];
    const VF = (k, v) => k === "tipo" ? CAT(v) : V(v); // valor de faceta en el idioma de la página
    const valores = (txt) => String(txt || "").split(/\s*[\/,]\s*/).map((x) => x.trim()).filter(Boolean);
    function filtrar(f) {
      let r = f.q ? buscar(f.q) : D.productos;
      FACETAS.forEach(([k, , get]) => { if (f[k]) r = r.filter((p) => valores(get(p)).some((v) => slug(v) === f[k] || (k === "marca" && slug(marcaGrupo(v)) === f[k]))); });
      return r;
    }
    function pagBuscar(f, orden) {
      const res = f.q && (!orden || orden === "relevancia") ? filtrar(f) : ordenar(filtrar(f), orden === "relevancia" ? "valorados" : orden);
      const activos = FACETAS.filter(([k]) => f[k]);
      const opciones = (k, get) => { // valores posibles con el resto de filtros aplicados
        const otros = { ...f, [k]: "" }; const cuenta = {};
        filtrar(otros).forEach((p) => valores(get(p)).forEach((v) => { const s = slug(v); (cuenta[s] = cuenta[s] || [VF(k, v), 0])[1]++; }));
        return Object.entries(cuenta).sort((a, b) => a[1][0].localeCompare(b[1][0]));
      };
      const titulo = f.q ? `«${f.q}»` : activos.length ? activos.map(([k, , get]) => (opciones(k, get).find(([s]) => s === f[k]) || [, [f[k]]])[1][0]).join(" · ") : L("Todo el catálogo", "Whole catalogue");
      return { ruta: "", titulo: `${titulo} · ${L("Buscar en", "Search")} ${nombreWeb}`, descripcion: "", indexar: false,
        html: `<header class="titular"><p class="sobre">${L("Buscar", "Search")}</p><h1>${esc(titulo)}</h1></header>
          <form class="filtros-form" action="${href("")}" method="get" role="search">
            <div class="busca">${lupa}<input name="q" type="search" value="${esc(f.q || "")}" placeholder="${L("Réplicas, piezas, equipo…", "Replicas, parts, gear…")}" aria-label="${L("Buscar", "Search")}"></div>
            <div class="facetas">${FACETAS.map(([k, nombre, get]) => { const ops = opciones(k, get); return ops.length ? `<label class="faceta ${f[k] ? "on" : ""}"><span>${nombre}</span>
              <select name="${k}"><option value="">${f[k] ? L("Quitar filtro", "Clear filter") : L("Todos", "All")}</option>${ops.map(([s, [v, n]]) => `<option value="${esc(s)}" ${f[k] === s ? "selected" : ""}>${esc(v)} (${n})</option>`).join("")}</select></label>` : ""; }).join("")}</div>
            <noscript><button class="pill">${L("Aplicar", "Apply")}</button></noscript>
          </form>
          ${activos.length || f.q ? `<a class="limpiar" href="${href("")}?buscar=1">${L("Quitar todos los filtros", "Clear all filters")}</a>` : ""}
          <div class="barra-filtros"><span>${cuantos(res.length, "resultado", "result")}</span>${ordenSelect(f.q ? orden : orden === "relevancia" ? "valorados" : orden, !!f.q)}</div>${rejilla(res, 300)}
          ${res.length > 300 ? `<p class="nota">${L("Mostrando 300. Afina con los filtros.", "Showing 300. Narrow it down with the filters.")}</p>` : ""}` };
    }

    // ---------- menú del soldado (solo en la portada): cada pieza del equipo abre sus categorías en abanico ----------
    const ZONAS = [
      ["casco", L("Casco", "Helmet"), 205, 64, ["Cascos"]],
      ["gafas", L("Gafas", "Goggles"), 196, 92, ["Gafas y máscaras"]],
      ["radio", L("Radio", "Radio"), 214, 122, ["Comunicaciones"]],
      ["chaleco", L("Chaleco", "Vest"), 208, 196, ["Chalecos, cinturones y portacargadores"]],
      ["pistola", L("Pistola", "Sidearm"), 226, 266, ["Pistolas", "Pistoleras"]],
      ["ropa", L("Ropa", "Clothing"), 206, 420, ["Ropa y calzado"]],
      ["guantes", L("Protecciones", "Protection"), 202, 362, ["Guantes y protecciones"]],
      ["replica", L("Réplica principal", "Primary replica"), 262, 228, ["Fusiles de asalto", "Subfusiles", "DMR y francotirador", "Escopetas", "Lanzagranadas y granadas"]],
      ["mira", L("Mira", "Optic"), 198, 172, ["Miras y ópticas"]],
      ["linterna", L("Linterna", "Light"), 250, 214, ["Linternas, láser y visión nocturna"]],
      ["bocacha", L("Bocacha", "Muzzle"), 312, 166, ["Bocachas, silenciadores y trazadoras"]],
      ["mochila", L("Mochila", "Backpack"), 388, 410, ["Bolas, gas y consumibles", "Baterías y cargadores de batería", "Cargadores", "HPA y adaptadores", "Hop-up y cañones internos", "Piezas internas", "Herramientas y mantenimiento", "Mochilas, fundas y maletines", "Otros accesorios"]]
    ];
    // Va sobre una FOTO real (CFG.soldado.foto) con puntos en % de la imagen: CFG.soldado.puntos = { casco: [x, y], … }.
    // Sin foto configurada no se muestra nada (la portada sigue con la cuadrícula de categorías).
    function soldado() {
      const S = CFG.soldado; if (!S || !S.foto || !S.puntos) return "";
      const zonas = ZONAS.map(([k, t, , , cats]) => [k, t, S.puntos[k], cats.filter((c) => D.categorias.includes(c))]).filter((z) => z[2] && z[3].length);
      const puntos = zonas.map(([k, t, [x, y], cats]) => `<a class="zona punto" data-zona="${k}" href="${href("c/" + slug(cats[0]) + "/")}" style="left:${+x}%;top:${+y}%" aria-label="${esc(t)}"><span></span></a>`).join("");
      const fans = zonas.map(([k, t, [x, y], cats]) => {
        // Arco con separación vertical constante (40 px): con más categorías el abanico es más grande, sin que se pisen
        const n = cats.length, radio = Math.max(90, ((n - 1) / 2) * 40 / Math.sin(65 * Math.PI / 180));
        const ang = (i) => n === 1 ? 0 : Math.asin(((i - (n - 1) / 2) * 40) / radio) * 180 / Math.PI;
        const izq = false; // a la derecha de la foto hay sitio libre: el abanico siempre se abre hacia ahí
        return `<div class="abanico${izq ? " izq" : ""}" data-zona="${k}" style="--x:${+x}%;--y:${+y}%;--r:${Math.round(radio)}px;--n:${n}"><span class="fan-t">${esc(t)}</span>${cats.map((c, i) =>
          `<a href="${href("c/" + slug(c) + "/")}" style="--i:${i};--ang:${(izq ? 180 - ang(i) : ang(i)).toFixed(1)}deg">${icono(c, "s")}<span>${esc(CAT(c))}</span><span class="n">${porCategoria(slug(c)).length}</span></a>`).join("")}</div>`;
      }).join("");
      return `<div class="equipo"><div class="equipo-txt"><h3>${L("Equípate pieza a pieza", "Gear up piece by piece")}</h3><p class="s">${L("Deja el ratón sobre el casco, la réplica, la mochila… y se abren sus categorías. En el móvil, tócalas.", "Rest your mouse on the helmet, the replica, the backpack… and its categories fan out. On mobile, tap them.")}</p></div>
        <div class="soldado foto"><img src="${esc(recurso(S.foto))}" alt="${L("Jugador de airsoft equipado", "Fully kitted airsoft player")}" width="${+S.ancho || 800}" height="${+S.alto || 1080}" loading="eager">${puntos}${fans}</div></div>`;
    }

    // ---------- test «¿Cuál es tu réplica ideal?» ----------
    // Gama aproximada (1 económica <150 €, 2 media 150–300 €, 3 alta 300–500 €, 4 premium >500 €). Si alguna tienda da precio, manda el precio.
    const GAMA_MARCA = { "CYMA": 1, "JING GONG (JG)": 1, "DOUBLE BELL": 1, "WELL": 1, "GOLDEN EAGLE": 1, "KJW": 1, "KJ WORKS": 1, "SPECNA ARMS": 2, "G&G": 2, "POSEIDON": 2,
      "SAIGO DEFENSE": 2, "E&L": 2, "ARCTURUS": 2, "ICS": 2, "LONEX": 2, "EVOLUTION AIRSOFT": 2, "ASG": 2, "ACTION ARMY": 2, "SECUTOR": 2, "ELITE FORCE / UMAREX": 2, "SIG AIR / VFC": 2,
      "UMAREX": 2, "TOKYO MARUI": 2, "ARES": 3, "AKRIVA": 3, "WE": 3, "KRYTAC": 3, "VFC": 3, "LCT": 3, "UMAREX / VFC": 3, "VFC / UMAREX": 3, "CYBERGUN / VFC": 3, "NOVRITSCH": 3,
      "MODIFY": 3, "MARUSHIN": 3, "SILVERBACK / ARES": 3, "SILVERBACK": 4, "GHK": 4 };
    function gama(p) {
      const precio = p.tiendas.map((t) => parseFloat(String(t.precio || "").replace(/[^\d,.]/g, "").replace(",", "."))).filter((x) => x > 20)[0];
      if (precio) return precio < 150 ? 1 : precio < 300 ? 2 : precio < 500 ? 3 : 4;
      let g = GAMA_MARCA[p.marca] || 2;
      if (/\bCORE\b/i.test(p.modeloOrig || p.modelo)) g = 1;
      if (/Next Gen|NGRS|MWS|GBBR|PRIME/i.test(p.modeloOrig || p.modelo)) g = Math.max(g, 3);
      if (p.categoria === "Pistolas") g = Math.max(1, g - 1);
      return g;
    }
    const GAMA_TXT = { 1: L("Económica (menos de 150 €)", "Budget (under €150)"), 2: L("Media (150–300 €)", "Mid-range (€150–300)"), 3: L("Alta (300–500 €)", "High-end (€300–500)"), 4: L("Premium (más de 500 €)", "Premium (over €500)") };
    const PREGUNTAS = [
      ["presupuesto", L("¿Cuánto quieres gastarte?", "What's your budget?"), [["1", L("Menos de 150 €", "Under €150")], ["2", "150 – 300 €"], ["3", "300 – 500 €"], ["4", L("Más de 500 €", "Over €500")]]],
      ["estilo", L("¿Cómo te gusta jugar?", "How do you like to play?"), [["delante", L("Delante, moviéndome y entrando", "Up front, moving and pushing")], ["apoyo", L("Apoyo: cubrir y mucho fuego", "Support: covering fire")], ["lejos", L("Atrás, esperando y tirando lejos", "At the back, patient, long shots")], ["todo", L("Un poco de todo", "A bit of everything")]]],
      ["campo", L("¿Dónde juegas sobre todo?", "Where do you mostly play?"), [["cqb", L("Interior / CQB", "Indoor / CQB")], ["bosque", L("Bosque", "Woodland")], ["mixto", L("Mixto", "Mixed")], ["abierto", L("Campo abierto", "Open field")]]],
      ["sistema", L("¿Qué sistema prefieres?", "Which system do you prefer?"), [["aeg", L("Eléctrica: fácil y fiable", "Electric: easy and reliable")], ["gas", L("Gas: realismo y retroceso", "Gas: realism and recoil")], ["muelle", L("Muelle: silenciosa y precisa", "Spring: quiet and accurate")], ["hpa", L("HPA: aire comprimido", "HPA: compressed air")], ["igual", L("Me da igual", "No preference")]]],
      ["tipo", L("¿Qué tipo de réplica buscas?", "What kind of replica?"), [["F", L("Fusil", "Rifle")], ["S", L("Subfusil", "SMG")], ["D", L("DMR o francotirador", "DMR or sniper")], ["E", L("Escopeta", "Shotgun")], ["P", L("Pistola", "Pistol")], ["igual", L("Recomiéndame tú", "You choose")]]],
      ["modificar", L("¿La vas a modificar?", "Will you upgrade it?"), [["no", L("No, la quiero tal cual", "No, as it comes")], ["algo", L("Algún cambio", "A few upgrades")], ["fondo", L("Sí, a fondo", "Yes, a full build")]]],
      ["color", L("¿Color?", "Colour?"), [["negro", L("Negro", "Black")], ["tan", L("Tan / FDE", "Tan / FDE")], ["igual", L("Me da igual", "Doesn't matter")]]]
    ];
    const CAT_TIPO = { F: "Fusiles de asalto", S: "Subfusiles", D: "DMR y francotirador", E: "Escopetas", P: "Pistolas" };
    function recomendar(r) {
      const cands = D.productos.filter((p) => Object.values(CAT_TIPO).includes(p.categoria));
      const puntua = (p) => {
        let s = 0; const m = []; const cat = p.categoria, nom = p.modeloOrig || p.modelo, g = gama(p), sis = p.sistema;
        if (r.tipo && r.tipo !== "igual") { if (cat === CAT_TIPO[r.tipo]) s += 6; else s -= 8; }
        else if (cat === "Pistolas") s -= 4; // si no pide pistola, como primaria mejor una larga
        const est = { delante: { "Fusiles de asalto": 3, "Subfusiles": 3, "Escopetas": 1 }, apoyo: { "Fusiles de asalto": 2 }, lejos: { "DMR y francotirador": 5, "Fusiles de asalto": 1 }, todo: { "Fusiles de asalto": 3, "Subfusiles": 1, "DMR y francotirador": 1 } }[r.estilo] || {};
        s += est[cat] || 0; if (est[cat] >= 3) m.push(L("Encaja con tu forma de jugar", "Fits your play style"));
        if (r.estilo === "apoyo" && /LMG|249|MG42|SSR249|M60|PKM/i.test(nom)) { s += 5; m.push(L("Réplica de apoyo", "Support weapon")); }
        const cam = { cqb: { "Subfusiles": 3, "Escopetas": 2, "Pistolas": 1, "DMR y francotirador": -4 }, bosque: { "DMR y francotirador": 2, "Fusiles de asalto": 1 }, mixto: { "Fusiles de asalto": 2 }, abierto: { "DMR y francotirador": 3, "Fusiles de asalto": 1 } }[r.campo] || {};
        s += cam[cat] || 0;
        if (r.campo === "cqb" && /CQB|PDW|SBR|MK18|ARP|Vector|K\b|Raider|Calibur|SSR9|SSR90|P90/i.test(nom)) { s += 2; m.push(L("Compacta, ideal para CQB", "Compact, great for CQB")); }
        if ((r.campo === "abierto" || r.campo === "bosque") && cat === "DMR y francotirador") m.push(L("Para tirar lejos en campo abierto", "Made for long shots outdoors"));
        const grupo = { aeg: ["AEG", "AEP"], gas: ["GBB", "Gas", "CO2"], muelle: ["Muelle"], hpa: ["HPA"] }[r.sistema];
        if (grupo) { if (grupo.includes(sis) || (r.sistema === "hpa" && p.plataformas.includes("hpa"))) { s += 3; m.push(L("Sistema ", "System: ") + V(sis)); } else s -= 4; }
        const b = +r.presupuesto || 4;
        if (g <= b) { s += 2 - (b - g) * 0.8; if (g === b) m.push(L("Dentro de tu presupuesto", "Within your budget")); else m.push(L("Por debajo de tu presupuesto", "Below your budget")); } else s -= 7 * (g - b);
        if (r.modificar !== "no") {
          const mod = ["gearbox-v2", "gearbox-v3", "m4-aeg", "hopup-aeg", "vsr10", "hopup-vsr", "glock-tm", "hicapa-tm", "hpa", "hpa-pistola"].filter((x) => p.plataformas.includes(x)).length;
          const k = r.modificar === "fondo" ? 1.2 : 0.6; s += Math.min(mod, 3) * k + Math.min(p.compat.length, 10) * 0.1 * k;
          if (/Next Gen|NGRS/i.test(nom)) s -= r.modificar === "fondo" ? 3 : 1;
          if (mod >= 2) m.push(L("Plataforma estándar: muchas piezas compatibles", "Standard platform: lots of compatible parts"));
          if (p.builds.length) m.push(cuantos(p.builds.length, "build de la comunidad", "community build", "builds de la comunidad"));
        }
        if (r.color === "tan" && /tan|fde|coyote|arena|desert/i.test(p.color + " " + nom)) { s += 1; m.push("Tan / FDE"); }
        s += (p.puntuacion - 3.5) * 2 + Math.min(p.reviews.length, 3) * 1.2 + Math.min(p.guias.length, 3) * 0.3;
        if (p.opiniones.length) m.push(`★ ${p.media.toFixed(1)} ${L("según la comunidad", "from the community")}`);
        if (p.reviews.length) m.push(cuantos(p.reviews.length, "review en vídeo", "video review", "reviews en vídeo"));
        return { p, s, m: [...new Set(m)].slice(0, 4), g };
      };
      return cands.map(puntua).sort((a, b) => b.s - a.s || a.p.nombre.localeCompare(b.p.nombre)).slice(0, 3);
    }
    function htmlRecomendacion(lista, r) {
      const ids = lista.map((x) => x.p.id);
      return `<div class="recos">${lista.map(({ p, m, g }, i) => { const v = videosFuera(p).sort(ordenVideos)[0];
        return `<article class="reco"><div class="reco-cab"><span class="reco-n">${i + 1}</span>${icono(p.categoria, "l")}<div><a class="t" href="${href("p/" + p.id + "/")}">${esc(p.nombre)}</a>
          <span class="s">${esc(CAT(p.categoria))}${p.sistema ? " · " + esc(V(p.sistema)) : ""} · ${esc(GAMA_TXT[g])}</span></div></div>
          ${v ? `<div class="videos">${htmlVideo(v, p)}</div>` : `<p class="vacio-peq">${L("Aún no tiene vídeo. ¿Tienes uno?", "No video yet. Got one?")} <a href="${href("p/" + p.id + "/")}#reviews">${L("Añádelo", "Add it")}</a></p>`}
          <ul class="motivos">${m.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <a class="pill grande" href="${href("p/" + p.id + "/")}">${L("Ver ficha", "View")}</a></article>`; }).join("")}</div>
        <div class="reco-pie">${ids.length > 1 ? `<a class="pill grande" href="${href("comparar/")}?ids=${ids.map(encodeURIComponent).join(",")}">${L("Comparar las 3", "Compare all 3")}</a>` : ""}
        <a class="pill grande gris" href="${href("tu-replica/")}">${L("Repetir el test", "Retake the quiz")}</a></div>
        <p class="nota">${L("La gama de precio es aproximada (según marca y modelo, o el precio de las tiendas cuando lo hay). El ranking usa las valoraciones de la comunidad y las reviews.", "Price range is approximate (by brand and model, or shop prices when available). The ranking uses community ratings and reviews.")}</p>`;
    }
    function pagTest(par) {
      const r = {}; PREGUNTAS.forEach(([k]) => { const v = par.get(k); if (v) r[k] = v; });
      const completo = PREGUNTAS.every(([k, , ops]) => ops.some(([v]) => v === r[k]));
      const html = completo ? `<header class="titular"><p class="sobre">${L("Tu resultado", "Your result")}</p><h1>${L("Tus 3 réplicas ideales", "Your 3 ideal replicas")}</h1></header>
          <p class="lead">${PREGUNTAS.map(([k, , ops]) => esc(ops.find(([v]) => v === r[k])[1])).join(" · ")}</p>${htmlRecomendacion(recomendar(r), r)}`
        : `<header class="titular"><p class="sobre">Test</p><h1>${L("¿Cuál es tu réplica ideal?", "Which replica is right for you?")}</h1></header>
          <p class="lead">${L("Siete preguntas rápidas y te recomendamos 3 réplicas según lo que valora la comunidad, con sus vídeos para que las veas.", "Seven quick questions and we'll recommend 3 replicas based on community ratings, with their videos.")}</p>
          <form class="test" action="${href("tu-replica/")}" method="get"><div class="test-barra"><i></i></div>
          ${PREGUNTAS.map(([k, t, ops], i) => `<fieldset class="test-p" data-i="${i}"><legend>${esc(t)}</legend><div class="lista">${ops.map(([v, txt]) => `<label class="fila test-op"><input type="radio" name="${k}" value="${esc(v)}" required><span class="t">${esc(txt)}</span><span class="chev">›</span></label>`).join("")}</div></fieldset>`).join("")}
          <div class="test-nav"><button type="button" class="pill grande gris test-atras">${L("Atrás", "Back")}</button><span class="s test-paso"></span><noscript><button class="pill grande">${L("Ver resultado", "See result")}</button></noscript></div></form>`;
      return { ruta: "tu-replica/", indexar: !completo,
        titulo: L(`¿Qué réplica de airsoft comprar? Test para elegir la tuya | ${nombreWeb}`, F`Which airsoft replica should I buy? Find yours | ${nombreWeb}`),
        descripcion: L("Responde 7 preguntas (presupuesto, estilo de juego, campo, sistema…) y te recomendamos 3 réplicas de airsoft según la comunidad, con sus reviews en vídeo.", "Answer 7 questions (budget, play style, field, system…) and get 3 airsoft replica picks based on community ratings, with video reviews."),
        html };
    }

    // ---------- portada sencilla: 5 grandes grupos y luego vas entrando ----------
    const GRUPOS = [
      ["replicas", ["Réplicas", "Replicas"], ["Fusiles, subfusiles, pistolas, francotirador…", "Rifles, SMGs, pistols, snipers…"], "Fusiles de asalto", ["Fusiles de asalto", "Subfusiles", "DMR y francotirador", "Pistolas", "Escopetas", "Lanzagranadas y granadas"]],
      ["equipo", ["Equipo y protección", "Gear and protection"], ["Gafas, cascos, chalecos, ropa…", "Goggles, helmets, vests, clothing…"], "Gafas y máscaras", ["Gafas y máscaras", "Cascos", "Guantes y protecciones", "Chalecos, cinturones y portacargadores", "Ropa y calzado", "Pistoleras", "Mochilas, fundas y maletines", "Comunicaciones"]],
      ["mejoras", ["Piezas y mejoras", "Parts and upgrades"], ["Hop-up, cañones, internas, HPA, 3D…", "Hop-up, barrels, internals, HPA, 3D…"], "Piezas internas", ["Hop-up y cañones internos", "Piezas internas", "HPA y adaptadores", "Accesorios impresos en 3D", "Herramientas y mantenimiento"]],
      ["accesorios", ["Accesorios", "Accessories"], ["Miras, linternas, cargadores, bocachas…", "Optics, lights, magazines, muzzles…"], "Miras y ópticas", ["Miras y ópticas", "Linternas, láser y visión nocturna", "Cargadores", "Bocachas, silenciadores y trazadoras", "Otros accesorios"]],
      ["consumibles", ["Bolas, gas y baterías", "BBs, gas and batteries"], ["Lo que gastas cada partida", "What you use up every game"], "Bolas, gas y consumibles", ["Bolas, gas y consumibles", "Baterías y cargadores de batería"]]
    ];
    const catsGrupo = (g) => { const otras = D.categorias.filter((c) => !GRUPOS.some((x) => x[4].includes(c)));
      return [...g[4].filter((c) => D.categorias.includes(c)), ...(g[0] === "accesorios" ? otras : [])]; };
    const grupoDe = (c) => GRUPOS.find((g) => catsGrupo(g).includes(c));
    const prodGrupo = (g) => { const cs = catsGrupo(g); return D.productos.filter((p) => cs.includes(p.categoria)); };

    // «Con review en vídeo»: la última que se ha subido, la primera
    const recientes = (arr) => arr.filter((p) => p.reviews.length).sort((a, b) => b.ultimaReview - a.ultimaReview);

    function pagGrupo(k, orden) {
      const g = GRUPOS.find((x) => x[0] === k); if (!g) return null;
      const cs = catsGrupo(g), arr = prodGrupo(g), nombre = L(...g[1]), nomMin = IDI === "de" ? nombre : nombre.toLowerCase();
      const conVideo = recientes(arr).slice(0, 12);
      return { ruta: "g/" + k + "/", indexar: true,
        titulo: L(`${nombre} de airsoft: opiniones y reviews | ${nombreWeb}`, F`Airsoft ${nomMin}: ratings and reviews | ${nombreWeb}`),
        descripcion: L(`${nombre} de airsoft: ${cs.map(CAT).join(", ")}. Opiniones de jugadores, reviews en vídeo y compatibilidades.`, F`Airsoft ${nomMin}: ${cs.map(CAT).join(", ")}. Player ratings, video reviews and compatible parts.`),
        html: `${migas([[nombre, null]])}<header class="titular con-ico">${icono(g[3], "l")}<h1>${esc(nombre)}</h1></header>
          <div class="lista grupo-cats">${cs.map((c) => `<a class="fila" href="${href("c/" + slug(c) + "/")}">${icono(c, "s")}<span class="fila-txt"><span class="t">${esc(CAT(c))}</span></span><span class="cuenta">${porCategoria(slug(c)).length}</span><span class="chev">›</span></a>`).join("")}</div>
          ${conVideo.length ? seccion(L("Con review en vídeo", "With video review"), carrusel(conVideo)) : ""}
          ${seccion(L("Lo mejor valorado", "Top rated"), rejilla(ordenar(arr).slice(0, 9)))}`,
        jsonld: [migasLd([[nombre, null]], "g/" + k + "/")] };
    }

    // Quién está detrás de la web (Google y los asistentes de IA lo usan para saber de quién es y si fiarse)
    const organizacion = () => ({ "@context": "https://schema.org", "@type": "Organization", "@id": absIdioma("", "es") + "#organizacion", name: nombreWeb, url: absoluta(""),
      logo: absIdioma("icono-512.png", "es"), description: L("Catálogo de airsoft hecho por la comunidad y cuidado por " + ((CFG.canal || {}).nombre || nombreWeb) + ".", F`Community-made airsoft catalogue curated by ${(CFG.canal || {}).nombre || nombreWeb}.`),
      sameAs: [(CFG.canal || {}).youtube, ...(((CFG.canal || {}).redes) || [])].filter(Boolean) });

    function pagSobre() {
      const canal = (CFG.canal || {}).nombre || nombreWeb, yt = (CFG.canal || {}).youtube || "";
      const nRev = D.productos.reduce((a, p) => a + p.reviews.length, 0);
      const preguntas = [
        [L(`¿Qué es ${nombreWeb}?`, F`What is ${nombreWeb}?`), L(`Un catálogo de airsoft en varios idiomas con ${D.productos.length} réplicas, accesorios y equipo. Cada ficha reúne reviews en vídeo, opiniones de jugadores, ficha técnica, piezas compatibles y dónde encontrarlo.`, F`An airsoft catalogue in several languages with ${D.productos.length} replicas, accessories and gear. Each page gathers video reviews, player ratings, specs, compatible parts and where to find it.`)],
        [L("¿Quién lo hace?", "Who runs it?"), L(`Lo cuida ${canal}, un canal de YouTube de airsoft en español. Las opiniones, compatibilidades, guías y builds las envían los jugadores sin registrarse, y todo se revisa antes de publicarse.`, F`It's curated by ${canal}, a Spanish airsoft YouTube channel. Ratings, compatible parts, guides and builds are sent in by players without signing up, and everything is reviewed before going live.`)],
        [L("¿De dónde salen los datos técnicos?", "Where do the specs come from?"), L("De las webs de los fabricantes y del catálogo de la tienda AirsoftZone, con la que colaboramos. Cada ficha técnica enlaza su fuente. Los FPS son datos de referencia: cambian según la versión y el país.", "From manufacturers' websites and from the AirsoftZone shop catalogue, which we collaborate with. Each spec sheet links its source. FPS figures are reference values: they vary by version and country.")],
        [L("¿Cómo se ordenan los rankings?", "How are the rankings sorted?"), L("Por la valoración media de los jugadores y, a igualdad, por número de reviews en vídeo. Ninguna marca ni tienda paga por salir más arriba.", "By average player rating and then by number of video reviews. No brand or shop pays to rank higher.")],
        [L("¿Qué significa «Comprobado» en una compatibilidad?", "What does “Verified” mean on a compatible part?"), L(`Que ${canal} ha comprobado que esa pieza encaja. «2 webs» o más quiere decir que lo dicen al menos dos webs distintas, enlazadas, pero no lo hemos probado. El resto son compatibilidades que aportan los jugadores: compruébalas siempre con medidas y versiones.`, F`That ${canal} has checked the part fits. “2 sites” or more means at least two different linked sites say so, but we haven't tested it. The rest are submitted by players: always check sizes and versions.`)],
        [L("¿Vendéis algo?", "Do you sell anything?"), L("No. La web es para informarse. Algunos enlaces de tienda pueden ser de afiliado y hay códigos de descuento de tiendas colaboradoras (por ejemplo AIRSOFTSP en AirsoftZone).", "No. The site is for research. Some shop links may be affiliate links and there are discount codes from partner shops (e.g. AIRSOFTSP at AirsoftZone).")],
        [L("¿Puedo citar o usar los datos?", "Can I quote or reuse the data?"), L("Sí, citando la fuente con un enlace. Hay una versión en texto para asistentes de IA (llms.txt), las fichas con opiniones o compatibilidades en Markdown (index.md) y los datos abiertos en JSON.", "Yes, linking back as the source. There's a plain-text version for AI assistants (llms.txt), product pages with opinions or compatibility data in Markdown (index.md) and open data in JSON.")]
      ];
      return { ruta: "sobre/", indexar: true,
        titulo: L(`Sobre ${nombreWeb}: quién lo hace y de dónde salen los datos`, F`About ${nombreWeb}: who runs it and where the data comes from`),
        descripcion: L(`${nombreWeb} es un catálogo de airsoft hecho por la comunidad y cuidado por ${canal}: ${D.productos.length} productos, ${nRev} reviews en vídeo, opiniones revisadas y compatibilidades.`, F`${nombreWeb} is a community-made airsoft catalogue curated by ${canal}: ${D.productos.length} products, ${nRev} video reviews, moderated ratings and compatible parts.`),
        html: `${migas([[L("Sobre la web", "About"), null]])}<header class="titular"><h1>${L(`Sobre ${nombreWeb}`, F`About ${nombreWeb}`)}</h1></header>
          <p class="lead">${esc(preguntas[0][1])}</p>
          <div class="lista">${preguntas.slice(1).map(([q, a]) => `<div class="fila"><span class="fila-txt"><span class="t">${esc(q)}</span><span class="s">${esc(a)}</span></span></div>`).join("")}</div>
          <p class="mas-enlaces">${yt ? `<a href="${esc(yt)}" target="_blank" rel="noopener">${esc(canal)} ${L("en YouTube", "on YouTube")}</a> · ` : ""}<a href="${href("colabora/")}">${L("Colabora", "Contribute")}</a> · <a href="${recurso("llms.txt")}">llms.txt</a> · <a href="${recurso("api/catalogo.json")}">JSON</a></p>`,
        jsonld: [organizacion(), { "@context": "https://schema.org", "@type": "AboutPage", name: L(`Sobre ${nombreWeb}`, F`About ${nombreWeb}`), url: absoluta("sobre/"), about: { "@id": absIdioma("", "es") + "#organizacion" } },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: preguntas.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] };
    }

    // Privacidad: qué se guarda. Los plazos los cumple apps-script/Codigo.gs (DIAS_TRAS_AVISAR y DIAS_SIN_PUBLICAR)
    function pagPrivacidad() {
      const ig = ((CFG.canal || {}).redes || []).find((u) => /instagram/.test(u)), canal = (CFG.canal || {}).nombre || nombreWeb;
      const filas = [
        [L("Quién se encarga de tus datos", "Who looks after your data"), L(`${canal}, el canal que cuida ${nombreWeb}.`, F`${canal}, the channel behind ${nombreWeb}.`)],
        [L("Tu correo", "Your email"), L("Es opcional. Si lo dejas al enviar una review o una opinión, lo usamos para avisarte una vez, cuando se publique. No sale en la web, no se lo damos a otras empresas para publicidad y no te apuntamos a ninguna lista.", "It's optional. If you leave it when sending a review or rating, we use it to email you once, when it goes live. It isn't shown on the site, we don't give it to other companies for advertising and we don't add you to any list.")],
        [L("Cuánto tiempo lo guardamos", "How long we keep it"), L("Se borra solo a los 30 días de mandarte el aviso. Si tu review no se publica, a los 180 días como mucho.", "It's deleted automatically 30 days after we email you. If your review isn't published, after 180 days at most.")],
        [L("Por qué podemos usarlo", "Why we can use it"), L("Porque tú nos lo das para recibir el aviso. Puedes cambiar de idea cuando quieras.", "Because you give it to us to get that email. You can change your mind at any time.")],
        [L("Lo que publicas", "What you publish"), L("El texto, las estrellas, el enlace y el nombre o alias que escribas salen en la web cuando los revisamos. Puedes dejar el nombre vacío.", "The text, stars, link and name or nickname you enter appear on the site once we've reviewed them. You can leave the name blank.")],
        [L("Dónde se guarda", "Where it's stored"), L("Los envíos y los correos se guardan en una hoja privada de Google, y el aviso sale desde Gmail. La web está alojada en Cloudflare.", "Submissions and emails are kept in a private Google Sheet, and the message is sent from Gmail. The site is hosted on Cloudflare.")],
        [L("Traducciones", "Translations"), L("Los textos que publicamos se traducen con el traductor de Google para que los lean jugadores de otros países. Tu nombre y tu correo no se envían al traductor, y el original se puede ver siempre.", "We translate published texts with Google's translator so players in other countries can read them. Your name and email are not sent to the translator, and the original can always be viewed.")],
        [L("En tu navegador", "In your browser"), L("Se guardan tus ajustes (idioma, país, modo claro o noche), el comparador y lo que has votado. Los vídeos de YouTube, TikTok o Instagram y las fotos de tiendas se cargan desde sus webs, que tienen sus propias normas.", "It stores your settings (language, country, light or dark mode), your comparison list and what you've voted on. YouTube, TikTok and Instagram videos and shop photos load from their own sites, which have their own policies.")],
        [L("Ver, corregir o borrar tus datos", "See, correct or delete your data"), L("Responde al correo del aviso o escríbenos por Instagram y lo hacemos. Si crees que no lo hemos hecho bien, puedes reclamar ante la autoridad de protección de datos de tu país (en España, la AEPD).", "Reply to the email we sent you or message us on Instagram and we'll sort it out. If you think we got it wrong, you can complain to your country's data protection authority (in Spain, the AEPD).")]
      ];
      return { ruta: "privacidad/", indexar: false, titulo: L(`Privacidad | ${nombreWeb}`, F`Privacy | ${nombreWeb}`),
        descripcion: L("Qué datos guarda la web, para qué se usa tu correo y cómo borrarlo.", "What data the site keeps, what your email is used for and how to delete it."),
        html: `${migas([[L("Privacidad", "Privacy"), null]])}<header class="titular"><h1>${L("Privacidad", "Privacy")}</h1></header>
          <div class="lista">${filas.map(([q, a]) => `<div class="fila"><span class="fila-txt"><span class="t">${esc(q)}</span><span class="s">${esc(a)}</span></span></div>`).join("")}</div>
          ${ig ? `<p class="mas-enlaces"><a href="${esc(ig)}" target="_blank" rel="noopener">${L("Escríbenos por Instagram", "Message us on Instagram")}</a></p>` : ""}` };
    }

    function pagMarcas() {
      return { ruta: "marcas/", indexar: true, titulo: L(`Marcas de airsoft: réplicas, reviews y opiniones | ${nombreWeb}`, F`Airsoft brands: guns, reviews and ratings | ${nombreWeb}`),
        descripcion: L("Todas las marcas de airsoft del catálogo, con sus réplicas, accesorios y opiniones.", "Every airsoft brand in the catalogue, with their replicas, accessories and ratings."),
        html: `${migas([[L("Marcas", "Brands"), null]])}<header class="titular"><h1>${L("Marcas de airsoft", "Airsoft brands")}</h1></header>
          <div class="nube">${Object.entries(D.marcas).sort((a, b) => b[1].n - a[1].n).map(([s, m]) => `<a href="${href("marca/" + s + "/")}">${esc(m.nombre)}</a>`).join("")}</div>${((g) => g ? seccion(L("Guías útiles", "Useful guides"), g) : "")(listaGuias(["mejores-marcas-airsoft", "mejores-replicas-airsoft-calidad-precio", "mejor-pistola-airsoft"]))}` };
    }

    // Votación de la semana: van todas las parejas de config.js y solo se ve la que toca. La página se genera al publicar,
    // así que el navegador vuelve a elegir al abrirla (activar() en app.js): cambia los lunes aunque no se publique nada.
    const turnoVotacion = (n) => Math.floor((Date.now() / 864e5 + 3) / 7) % n;
    function votacionSemana() {
      const pares = (CFG.votaciones || []).map((par) => par.map((id) => D.porId[id])).filter((ps) => ps.length === 2 && ps.every(Boolean));
      const toca = turnoVotacion(pares.length);
      return pares.map((par, i) => {
        const ps = par.slice().sort((a, b) => (a.id < b.id ? -1 : 1)), k = claveVs(ps[0].id, ps[1].id);
        return `<div class="votacion-semana"${i === toca ? "" : " hidden"}>${bloqueVoto(k, ps.map((p) => [p.id, p.nombre]), L("Votación de la semana: ¿cuál elegirías?", "Vote of the week: which one would you pick?"),
          `<a href="${hrefVs(ps[0].id, ps[1].id)}">${L("Comparar las dos", "Compare both")}</a>`)}</div>`;
      }).join("");
    }

    // «Lo último» de la portada: vídeos (uno por producto, el más nuevo) y opiniones, mezclados por fecha
    function novedades(max) {
      const xs = [];
      // Las tandas de creadores entran como novedad el día que se añaden a la web: los 2 vídeos más recientes de cada uno, de productos distintos.
      const alta = new Map(), tandas = {};
      D.productos.forEach((p) => p.reviews.forEach((v) => { if (v.subido) (tandas[v.autor] = tandas[v.autor] || []).push(v); }));
      Object.values(tandas).forEach((vs) => {
        const vistos = new Set();
        vs.sort((a, b) => b._t - a._t).forEach((v) => {
          if (vistos.size >= 2 || vistos.has(v.producto) || [...vistos].some((id) => vs.some((o) => o.producto === id && o.url === v.url))) return;
          vistos.add(v.producto); alta.set(v, Date.parse(v.subido));
        });
      });
      const cuando = (v) => alta.get(v) || v._t;
      D.productos.forEach((p) => {
        const v = videosFuera(p).filter((x) => x._t > 1e11).sort((a, b) => cuando(b) - cuando(a))[0]; if (v) xs.push({ p, v, t: cuando(v), alta: alta.has(v) });
        p.opiniones.forEach((o) => { const t = Date.parse(o.fecha || ""); if (!isNaN(t)) xs.push({ p, o, t }); });
      });
      xs.sort((a, b) => b.t - a.t || (a.v && b.v ? b.v._t - a.v._t : 0));
      // Que un solo creador no llene la portada: 4 vídeos por autor como mucho (si faltan, se completa) y, si se puede, sin dos suyos seguidos.
      // La primera es siempre la última publicada.
      const quien = (x) => x.v && x.v.autor || "", cuenta = {}, si = [], resto = [];
      xs.forEach((x) => { const a = quien(x); cuenta[a] = (cuenta[a] || 0) + 1; (a && cuenta[a] > 4 ? resto : si).push(x); });
      const cola = [...si, ...resto].slice(0, max), sale = [];
      while (cola.length) { const a = sale.length ? quien(sale[sale.length - 1]) : "", i = a ? cola.findIndex((x) => quien(x) !== a) : 0; sale.push(cola.splice(Math.max(i, 0), 1)[0]); }
      return sale;
    }
    function htmlNovedad({ p, v, o, t, alta }, i) {
      const d = new Date(t), dia = d.toLocaleDateString(CFG.idioma || "es", { day: "numeric", month: "short", timeZone: "Europe/Madrid", ...(Date.now() - t > 3e10 ? { year: "numeric" } : {}) });
      const vi = v && video(v.url), tipo = o ? L("Opinión", "Player rating") : vi.vertical ? L("Vídeo corto", "Short video") : TIPO_VIDEO_TXT[v.tipo] || "Review";
      const frase = o ? o.texto || o.pros || o.contras : "";
      const portada = o ? `<span class="cita"><b>${estrellas(o.estrellas)}</b>${frase ? `<span>${esc(frase)}</span>` : ""}</span>`
        : vi.yt ? `<img src="https://i.ytimg.com/vi/${esc(vi.yt)}/mqdefault.jpg" alt="${L("Review de", "Review of")} ${esc(p.nombre)}" ${i < 2 ? "" : `loading="lazy" `}width="320" height="180">` : icono(p.categoria, "xl");
      return `<a class="tarjeta" href="${href("p/" + p.id + "/")}${o ? "#opiniones" : vi.vertical ? "#cortos" : "#reviews"}">
        <span class="portada-t" style="--c:${(CAT_ICONO[p.categoria] || [, "#8E8E93"])[1]}">${portada}<span class="etq">${esc(tipo)}</span></span>
        <span class="t">${esc(p.modelo)}</span><span class="s">${esc(V(p.marca))} · ${esc(alta ? L(`Añadida el ${dia}`, F`Added ${dia}`) : dia)}</span>${(o ? o.nombre : v.autor) ? `<span class="s">${esc(o ? o.nombre : v.autor)}</span>` : ""}${o && o.orig ? `<span class="s">${L("Traducido automáticamente", "Automatically translated")}</span>` : ""}</a>`;
    }

    function pagInicio(q, orden) {
      const nuevo = novedades(16);
      return {
        ruta: "", indexar: true,
        titulo: L(`Réplicas de airsoft: reviews y opiniones | ${nombreWeb}`, F`Airsoft guns: reviews and ratings | ${nombreWeb}`),
        descripcion: L(`Catálogo de airsoft en español con ${D.productos.length} réplicas, accesorios y equipo: reviews en vídeo, opiniones de jugadores, dónde comprar y qué piezas son compatibles.`,
          F`Airsoft catalogue with ${D.productos.length} replicas, accessories and gear: video reviews, player ratings, where to find them and which parts are compatible.`),
        html: `<header class="titular"><p class="sobre">${L("Reviews · opiniones · compatibles", "Reviews · ratings · compatible parts")}</p><h1>${L("Reviews y opiniones de airsoft", "Airsoft reviews and ratings")}</h1></header>
          ${buscador()}
          ${nuevo.length ? seccion(L("Lo último", "Latest"), `<div class="carrusel novedades">${nuevo.map(htmlNovedad).join("")}</div>`) : ""}
          <p class="lead">${L(`Reviews en vídeo, opiniones de jugadores y piezas compatibles de ${D.productos.length} réplicas, accesorios y equipo de airsoft.`, F`Video reviews, player ratings and compatible parts for ${D.productos.length} airsoft replicas, accessories and gear.`)}</p>
          ${soldado()}
          ${votacionSemana()}
          <div class="lista grupos">${GRUPOS.map((g) => `<a class="fila" href="${href("g/" + g[0] + "/")}">${icono(g[3], "l")}<span class="fila-txt"><span class="t">${esc(L(...g[1]))}</span><span class="s">${esc(L(...g[2]))}</span></span><span class="cuenta">${prodGrupo(g).length}</span><span class="chev">›</span></a>`).join("")}</div>
          ${Object.keys(GUIAS).length ? seccion(L("Guías de airsoft", "Airsoft guides"), listaGuias(EN ? [G_PRIMERA, G_EMPEZAR, G_GAFAS, G_HOP] : [G_PRIMERA, G_EMPEZAR, G_LEGAL, G_GAFAS]), [L("Ver todas", "See all"), "guias/"]) : ""}
          <a class="promo test-promo" href="${href("compatibilidades/")}"><span class="promo-t">${L("¿Qué le vale a tu réplica?", "What fits your gun?")}</span><span>${L("Cargadores, piezas y fundas compatibles con cada réplica, confirmados en dos webs.", "Compatible magazines, parts and holsters for each gun, confirmed by two sites.")}</span></a>
          <a class="promo test-promo" href="${href("configurador/")}"><span class="promo-t">${L("Configurador 3D de M4", "M4 3D configurator")}</span><span>${L("Monta tu M4 con mira, culata, bocacha y linterna, y mira qué piezas comprar.", "Build your M4 with optic, stock, muzzle and light, and see which parts to buy.")}</span></a>
          <a class="promo test-promo" href="${href("tiro-en-seco/")}"><span class="promo-t">${L("Entrena tiro en seco en la tele", "Dry-fire training on your TV")}</span><span>${L("Desenfunde, transiciones, reflejos y una casa táctica en 3D. Con pitidos, sin bolas y gratis.", "Draw, transitions, reflexes and a 3D shoot house. With beeps, no BBs, free.")}</span></a>
          <a class="promo test-promo" href="${href("editar-videos/")}"><span class="promo-t">${L("¿Grabas tus partidas?", "Do you film your games?")}</span><span>${L("Consejos para editar tus vídeos de airsoft y nuestro editor gratis para GoPro, DJI y RunCam.", "Tips to edit your airsoft videos and our free editor for GoPro, DJI and RunCam.")}</span></a>
          <a class="promo test-promo" href="${href("tu-replica/")}"><span class="promo-t">${L("¿No sabes qué réplica comprar?", "Not sure which replica to buy?")}</span><span>${L("Haz el test: 7 preguntas y te recomendamos 3, con sus vídeos.", "Take the quiz: 7 questions and we'll pick 3 for you, with videos.")}</span></a>
          <a class="promo test-promo" href="${href("merece-la-pena/")}"><span class="promo-t">${L("¿Merece la pena?", "Is it worth it?")}</span><span>${L("Qué gusta y qué falla de cada réplica según los jugadores. Entra y di si estás de acuerdo.", "What players like and what fails on each replica. Go in and say if you agree.")}</span></a>
          ${bloquePaises()}
          <p class="mas-enlaces"><a href="${href("marcas/")}">${L("Marcas", "Brands")}</a> · <a href="${href("comparar/")}">${L("Comparativas", "Comparisons")}</a> · <a href="${href("colabora/")}">${L("¿Haces reviews o tienes tienda? Colabora", "Make reviews or run a shop? Contribute")}</a></p>`,
        jsonld: [organizacion(), { "@context": "https://schema.org", "@type": "WebSite", name: nombreWeb, url: absoluta(""), inLanguage: LOC, publisher: { "@id": absIdioma("", "es") + "#organizacion" },
          potentialAction: { "@type": "SearchAction", target: absoluta("?q={q}"), "query-input": "required name=q" } }]
      };
    }

    function pagLista({ ruta, h1, titulo, descripcion, intro, arr, orden, filtrosHtml, mig, extra, marcas, cat, filtro }) {
      let res = ordenar(arr, orden);
      const grupos = marcas ? gruposMarca(res, orden) : [], agrupa = grupos.length > 1, total = res.length;
      if (agrupa) res = grupos.flatMap(visibles); // los datos para Google, en el mismo orden que se ve
      return { ruta, titulo, descripcion, indexar: arr.length > 0,
        html: `${migas(mig)}<header class="titular con-ico">${cat ? icono(cat, "l") : ""}<h1>${esc(h1)}</h1></header><p class="lead">${esc(intro)}</p>
          ${filtrosHtml || ""}<div class="barra-filtros"><span>${cuantos(total, "producto", "product")}</span><span>${filtro ? `<a href="${href("")}?${filtro}">${L("Filtrar por marca, material, color…", "Filter by brand, material, colour…")}</a> · ` : ""}${ordenSelect(orden)}</span></div>
          ${agrupa ? porMarcas(grupos, filtro) : rejilla(res, 300)}${!agrupa && res.length > 300 ? `<p class="nota">${L(`Se ven los 300 primeros de ${res.length}.`, F`Showing the first 300 of ${res.length}.`)}${filtro ? ` <a href="${href("")}?${filtro}">${L("Filtra por marca, sistema o color", "Filter by brand, system or colour")}</a> ${L("o usa el buscador para ver el resto.", "or use search to see the rest.")}` : ""}</p>` : ""}${extra || ""}`,
        jsonld: [{ "@context": "https://schema.org", "@type": "ItemList", name: h1, numberOfItems: total,
          itemListElement: res.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluta("p/" + p.id + "/"), name: p.nombre })) },
          migasLd(mig, ruta)] };
    }
    // Google pide "item" (URL) en cada miga: las intermedias sin página se quitan y la última lleva la URL de la página.
    // fecha con hora y zona horaria (Google la exige en VideoObject.uploadDate)
    const fechaIso = (f) => { const s = String(f || "").trim(); if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s + "T12:00:00+01:00";
      const d = new Date(s); return isNaN(d) ? "" : d.toISOString().replace(/\.\d{3}Z$/, "+00:00"); };
    const migasLd = (mig, ruta) => { const todas = [[L("Catálogo", "Catalogue"), ""], ...mig];
      const ult = todas.length - 1;
      const vale = todas.map(([t, r], i) => [t, r != null ? r : (i === ult ? ruta : null)]).filter(([, r]) => r != null);
      return { "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: vale.map(([t, r], i) => ({ "@type": "ListItem", position: i + 1, name: t, item: absoluta(r) })) }; };

    function pagCategoria(catSlug, sisSlug, orden) {
      const cat = nombreCat(catSlug); if (!cat) return null;
      const todos = porCategoria(catSlug);
      const arr = sisSlug ? todos.filter((p) => slug(p.sistema) === sisSlug) : todos;
      const sis = sisSlug ? (arr[0] || {}).sistema : "";
      if (sisSlug && !arr.length) return null;
      const B = BUSCA[IDI], bi = BUSCA_CATS.indexOf(cat), bs = B && bi >= 0 && (!sis || B.s[sis]) ? { n: B.n[bi], s: sis ? B.s[sis].split("|")[(B.f || []).includes(bi) && B.s[sis].includes("|") ? 1 : 0] : "" } : null;
      const limpio = (x) => x.replace(/\s+/g, " ").trim();
      const catMin = bs ? limpio(IDI === "en" ? bs.s + " " + bs.n : bs.n + " " + bs.s) : (IDI === "de" ? CAT(cat) : CAT(cat).toLowerCase()).replace(/3d\b/g, "3D").replace(/\bhpa\b/g, "HPA").replace(/\bbbs\b/g, "BBs") + (sis ? ` (${V(sis)})` : "");
      const otra = (BUSCA_OTRAS[cat] || [])[["es", "en", "fr", "de", "it", "pt", "pl"].indexOf(IDI)]; // el sistema ya va dentro de catMin
      const h1 = bs ? limpio(B.t.replace("{n}", bs.n).replace("{s}", bs.s)) : otra ? otra + (sis ? ": " + V(sis) : "") : L(`Mejores ${catMin} de airsoft`, F`Best airsoft ${""}${catMin}`);
      const anyo = new Date().getFullYear();
      const sisLinks = sistemasDe(todos);
      return pagLista({
        ruta: "c/" + catSlug + "/" + (sisSlug ? sisSlug + "/" : ""), orden, arr, cat, filtro: "tipo=" + catSlug + (sisSlug ? "&sistema=" + sisSlug : ""),
        h1: h1 + L(" según la comunidad", " according to the community"),
        titulo: [L(`${h1} (${anyo}): opiniones | ${nombreWeb}`, F`${h1} (${anyo}): reviews | ${nombreWeb}`), `${h1} (${anyo})`, h1].find((t) => t.replace(` | ${nombreWeb}`, "").length <= 60) || h1,
        descripcion: L(`Ranking de ${arr.length} ${catMin} de airsoft según las opiniones de los jugadores. Reviews en vídeo, puntos fuertes y flojos, dónde comprar y compatibilidades. ${destacan(arr)}`,
          F`Ranking of ${arr.length} airsoft ${""}${catMin} based on player ratings. Video reviews, pros and cons, where to find them and compatible parts. ${destacan(arr)}`),
        intro: !arr.length ? L(`Todavía no hay ${catMin} en el catálogo. Si tienes o fabricas uno, añádelo y saldrá aquí.`, F`No ${catMin} in the catalogue yet. If you own or make one, add it and it will show up here.`) : L(`Lista de ${arr.length} ${catMin} por marcas y según la valoración de la comunidad, con reviews en vídeo, puntos fuertes y flojos y piezas compatibles. ${destacan(arr)}${sis && SIS[sis] ? " Sistema " + SIS[sis] + "." : ""}`,
          F`${arr.length} ${""}${catMin} grouped by brand and sorted by community rating, with video reviews, pros and cons and compatible parts. ${destacan(arr)}${sis && SIS[sis] ? " " + L("Sistema", "System") + ": " + SIS[sis] + "." : ""}`),
        marcas: true, // primero los productos, por marcas; lo que dicen los jugadores y las guías, debajo
        extra: mereceEn(arr) + ((l) => l ? seccion(L("Comparativas", "Comparisons"), l, [L("Ver todas", "See all"), "comparar/"]) : "")(listaVs((ps) => ps.some((p) => arr.includes(p)), 8)) + ((g) => g ? seccion(L("Antes de comprar", "Before you buy"), g) : "")(listaGuias(guiasDe(cat, sis))) + ((ts) => ts.length ? seccion(L("Tablas de compatibilidad", "Compatibility charts"), listaTemas(ts), [L("Ver todas", "See all"), "compatibilidades/"]) : "")(temasDeCat(cat)) + (cat === "Accesorios impresos en 3D" ? `<a class="promo" href="${href("anadir/")}"><span class="promo-t">${L("¿Diseñas o imprimes piezas en 3D?", "Do you design or print 3D parts?")}</span><span>${L("Sube tu adaptador, montura, pistolera o mejora impresa: elige la categoría «Accesorios impresos en 3D», pon dónde se compra o se descarga el archivo y para qué réplica es. Gratis y sin registro.", "List your printed adapter, mount, holster or upgrade: pick «3D printed accessories», add where to buy it or download the file and which replica it fits. Free, no sign-up.")}</span><span class="pill blanco">${L("Añadir", "Add")}</span></a>` : ""),
        mig: [...(grupoDe(cat) ? [[L(...grupoDe(cat)[1]), "g/" + grupoDe(cat)[0] + "/"]] : []), ...(sis ? [[CAT(cat), "c/" + catSlug + "/"], [V(sis), null]] : [[CAT(cat), null]])],
        filtrosHtml: sisLinks.length > 1 ? `<div class="segmento"><a class="${sis ? "" : "activo"}" href="${href("c/" + catSlug + "/")}">${L("Todos", "All")}</a>${sisLinks.map((s) => `<a class="${s === sis ? "activo" : ""}" href="${href("c/" + catSlug + "/" + slug(s) + "/")}">${esc(V(s))}</a>`).join("")}</div>` : ""
      });
    }

    const MIN_MARCA = 5; // fichas con contenido que necesita una marca para salir en Google
    function pagMarca(s, orden) {
      const m = D.marcas[s]; if (!m) return null;
      const arr = D.productos.filter((p) => slug(p.marca) === s);
      const r = pagLista({ ruta: "marca/" + s + "/", orden, arr, filtro: "marca=" + s, mig: [[L("Marcas", "Brands"), null], [m.nombre, null]],
        h1: L(`${m.nombre}: réplicas y accesorios de airsoft`, F`${m.nombre}: airsoft replicas and accessories`),
        titulo: L(`${m.nombre} airsoft: opiniones, reviews y catálogo | ${nombreWeb}`, F`${m.nombre} airsoft: ratings, reviews and catalogue | ${nombreWeb}`),
        descripcion: L(`Todos los productos de ${m.nombre} para airsoft con opiniones de jugadores, reviews en vídeo y compatibilidades. ${destacan(arr)}`, F`Every ${m.nombre} airsoft product with player ratings, video reviews and compatible parts. ${destacan(arr)}`),
        intro: L(`${plural(arr.length, "producto")} de ${m.nombre} en el catálogo, ordenados por la valoración de la comunidad.`, F`${cuantos(arr.length, "producto", "product")} by ${m.nombre} in the catalogue, sorted by community rating.`) });
      r.conArchivo = arr.length >= 10 || arr.some(conContenido); // marcas con 1-9 fichas de tienda sin contenido: solo las pinta la 404
      r.indexar = arr.filter(conContenido).length >= MIN_MARCA; // con menos, la página es casi vacía y Google la descarta (ver LEEME, «Qué se enseña a Google»)
      return r;
    }

    function pagPlataforma(k, orden) {
      if (!PLAT[k]) return null; const nombre = PLATN(k);
      const arr = D.productos.filter((p) => p.plataformas.includes(k));
      return pagLista({ ruta: "compatibles/" + k + "/", orden, arr, mig: [[L("Compatibilidades", "Compatibility"), "compatibilidades/"], [nombre, null]],
        h1: L(`Compatible con ${nombre}`, F`Compatible with ${nombre}`),
        extra: ((ts) => ts.length ? seccion(L("Tablas de compatibilidad", "Compatibility charts"), listaTemas(ts), [L("Ver todas", "See all"), "compatibilidades/"]) : "")(COMPAT_TEMAS.filter((t) => t[3] === k)),
        titulo: L(`Piezas y accesorios compatibles con ${nombre} | ${nombreWeb}`, F`Parts and accessories compatible with ${nombre} | ${nombreWeb}`),
        descripcion: L(`Lista de réplicas, cargadores, piezas internas y accesorios de airsoft compatibles con ${nombre}, con opiniones y reviews de la comunidad.`, F`Airsoft replicas, magazines, internal parts and accessories compatible with ${nombre}, with community ratings and reviews.`),
        intro: L(`Réplicas y piezas que comparten plataforma «${nombre}». Es una guía orientativa: comprueba siempre medidas y versiones antes de comprar, y si algo no encaja, avísanos desde la ficha.`, F`Replicas and parts that share the "${nombre}" platform. It's a guide only: always check sizes and versions before buying, and if something doesn't fit, tell us from the product page.`) });
    }

    // Tiendas de config: solo salen en las fichas que tengan en su lista «productos» (nunca por defecto)
    const globalesDe = (p) => (CFG.tiendasGlobales || []).filter((t) => (t.productos || []).includes(p.id) && !p.tiendas.some((y) => y.nombre === t.nombre));
    // ---------- ficha técnica ----------
    const fmt = (n, d) => Number(n).toLocaleString(LOC, { maximumFractionDigits: d || 0 });
    const julios = (fps) => 0.5 * 0.0002 * Math.pow(fps * 0.3048, 2); // bola de 0,20 g
    const txt2 = (v) => Array.isArray(v) ? L(v[0], v[1]) : v;
    function filasFicha(f) {
      if (!f) return [];
      const r = [], rango = (v, u, d) => (Array.isArray(v) ? v.map((x) => fmt(x, d)).join("–") : fmt(v, d)) + u;
      if (f.fps) r.push([L("Potencia", "Power"), `${rango(f.fps, " FPS")} · ${rango(Array.isArray(f.fps) ? f.fps.map(julios) : julios(f.fps), " J", 2)} ${L("(bola de 0,20 g)", "(0.20 g BB)")}`]);
      else if (f.julios) r.push([L("Potencia", "Power"), rango(f.julios, " J", 2)]);
      if (f.cadencia) r.push([L("Cadencia", "Rate of fire"), `${fmt(f.cadencia)} ${L("bolas/s", "BBs/s")}`]);
      if (f.peso) r.push([L("Peso", "Weight"), f.peso >= 1000 ? fmt(f.peso / 1000, 2) + " kg" : fmt(f.peso) + " g"]);
      if (f.longitud) r.push([L("Longitud", "Length"), rango(f.longitud, " mm")]);
      if (f.canon) r.push([L("Cañón interior", "Inner barrel"), fmt(f.canon) + " mm"]);
      if (f.cargador) r.push([L("Cargador", "Magazine"), `${fmt(f.cargador)} ${L("bolas", "BBs")}`]);
      if (f.gearbox) r.push(["Gearbox", txt2(f.gearbox)]);
      if (f.hopup) r.push(["Hop-up", txt2(f.hopup)]);
      if (f.bateria) r.push([L("Batería", "Battery"), txt2(f.bateria)]);
      if (f.arma) r.push([L("Plataforma", "Platform"), f.arma]);
      if (f.hopupAz) r.push(["Hop-up", f.hopupAz]);
      if (f.rail) r.push([L("Raíl", "Rail"), f.rail]);
      if (f.rosca) r.push([L("Rosca de bocacha", "Muzzle thread"), f.rosca]);
      if (f.conector) r.push([L("Conector", "Plug"), f.conector]);
      if (f.mosfet) r.push(["MOSFET", f.mosfet]);
      if (f.bateriaAz) r.push([L("Batería", "Battery"), f.bateriaAz]);
      return r.map(([k, v]) => [k, String(v)]);
    }

    // Resumen de lo que dicen foros y reviews, siempre con sus fuentes. No es una valoración de la web: no suma estrellas.
    const fechaLarga = (f) => new Date(f + "T12:00:00Z").toLocaleDateString(LOC, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const vsDe = (p) => (CFG.votaciones || []).filter((par) => par.includes(p.id) && par.every((id) => D.porId[id]));
    const CANAL = (CFG.canal || {}).nombre || nombreWeb;
    const nombreConf = (c) => c.id ? D.porId[c.id].nombre : c.nombre;
    const enlacesWeb = (f) => f.map((u) => `<a href="${esc(urlSegura(u))}" target="_blank" rel="noopener">${esc(new URL(u).hostname.replace("www.", ""))}</a>`).join(" · ");
    function bloqueConf(p) {
      if (!p.conf.length && !p.noVale.length) return "";
      const fila = (c) => `<div class="fila ref">${icono(c.id ? D.porId[c.id].categoria : c.tema ? "Piezas internas" : "Otros accesorios")}<span class="fila-txt">${c.id || c.tema ? `<a class="t" href="${href(c.id ? "p/" + c.id + "/" : "compatibilidades/" + c.tema + "/")}">${esc(nombreConf(c))}</a>` : `<span class="t">${esc(c.nombre)}</span>`}
        <span class="s">${c.nota ? esc(c.nota) + ". " : ""}${L("Lo dicen", "Listed by")}: ${enlacesWeb(c.f)}</span></span><span class="sello web">${new Set(c.f.map((u) => new URL(u).hostname)).size} ${L("webs", "sites")}</span></div>`;
      const filas = p.conf.map(fila), VER = 8;
      return `${filas.length ? `<h3 class="sub">${L("Confirmado en al menos 2 webs", "Confirmed by at least 2 sites")}</h3>
        <p class="nota">${L("Dos o más webs distintas (fabricante, tiendas o guías) dicen que encajan. No significa que lo hayamos probado nosotros: mira tu versión antes de comprar.", "Two or more different sites (maker, shops or guides) say these fit. It doesn't mean we tested them: check your version before buying.")}</p>
        <div class="lista refs">${filas.slice(0, VER).join("")}</div>${filas.length > VER ? `<details class="hoja"><summary>${L(`Ver las otras ${filas.length - VER}`, F`Show the other ${filas.length - VER}`)}</summary><div class="lista refs">${filas.slice(VER).join("")}</div></details>` : ""}` : ""}
        ${p.noVale.length ? `<h3 class="sub">${L("Ojo: esto no vale", "Careful: these don't fit")}</h3><ul class="motivos pegas no-vale">${p.noVale.map(([t, f]) => `<li>${esc(L(t[0], t[1]))} <span class="s">${enlacesWeb(f)}</span></li>`).join("")}</ul>` : ""}`;
    }
    function bloqueWeb(p) {
      const w = p.web; if (!w) return "";
      const t = (x) => esc(L(x[0], x[1])), li = (arr, c) => `<ul class="motivos ${c || ""}">${arr.map((x) => `<li>${t(x)}</li>`).join("")}</ul>`;
      return seccion(`<span id="merece"></span>` + L(`¿Merece la pena ${esc(p.nombre)}?`, F`Is the ${esc(p.nombre)} worth it?`), `<div class="op-web">
        ${w.aa ? `<div class="op-aa"><b>${L("Opinión de", "Opinion from")} ${esc(CANAL)}</b><p>${t(w.aa)}</p></div>` : ""}
        <p class="op-web-v">${t(w.v)}</p>
        <h3>${L("Lo que más gusta", "What people like")}</h3>${li(w.si)}
        <h3>${L("Fallos y pegas", "Problems and downsides")}</h3>${li(w.no, "pegas")}
        <h3>${L("¿Para quién es?", "Who is it for?")}</h3><p>${t(w.para)}</p>
        <p class="s">${L("Resumen nuestro de lo que cuentan jugadores en internet, no son votos de esta web. Actualizado el", "Our own summary of what players say online, not votes from this site. Updated on")} <time datetime="${esc(w.fecha)}">${fechaLarga(w.fecha)}</time>. ${L("Fuentes", "Sources")}: ${w.f.map(([n, u]) => `<a href="${esc(urlSegura(u))}" target="_blank" rel="noopener">${esc(/youtube\.com/.test(u) || !EN ? n : (new URL(u).hostname.replace("www.", "") + (/\(\d{4}[^)]*\)$/.test(n) ? " " + n.match(/\([^(]*\)$/)[0] : "")))}</a>`).join(" · ")}</p>
        <p class="acciones"><a class="pill grande" href="#opinar">${L("¿La tienes? Da tu opinión", "Own one? Share your opinion")}</a>${vsDe(p).map((par) => { const o = D.porId[par.find((id) => id !== p.id)];
          return `<a class="pill grande gris" href="${hrefVs(p.id, o.id)}">${L("Comparar con", "Compare with")} ${esc(o.nombre)}</a>`; }).join("")}</p></div>`);
    }
    // Guías (datos/guias.js y datos/guias-mas.js, en todos los idiomas): responden lo que la gente busca y enlazan al catálogo
    const GUIAS = !EN ? raiz.GUIAS || {} : Object.fromEntries(Object.entries(raiz.GUIAS || {}).map(([s, g]) => [s, g, IDI === "en" ? g.en : (TR.guias || {})[s]]).filter((x) => x[2]).map(([s, g, t]) => [s, { ...g, ...t, nota: t.nota || "" }]));
    const filaGuia = (s) => `<a class="fila" href="${href("guias/" + s + "/")}">${icono("Otros accesorios")}<span class="fila-txt"><span class="t">${esc(GUIAS[s].h1)}</span><span class="s">${esc(GUIAS[s].corto)}</span></span><span class="chev">›</span></a>`;
    const listaGuias = (ss) => { const v = ss.filter((s) => GUIAS[s]); return v.length ? `<div class="lista guia">${v.map(filaGuia).join("")}</div>` : ""; };
    const G_LEGAL = "airsoft-legal-espana-tarjeta-de-armas", G_FPS = "calculadora-fps-julios-airsoft", G_BOLAS = "que-peso-de-bolas-airsoft-usar", G_BAT = "bateria-airsoft-7-4-o-11-1-mosfet", G_HOP = "como-regular-el-hop-up", G_EMPEZAR = "que-replica-de-airsoft-comprar-para-empezar", G_GAFAS = "gafas-airsoft-antivaho", G_PRECIO = "mejores-replicas-airsoft-calidad-precio", G_SNIPER = "francotirador-airsoft-barato", G_AAP = "mejoras-aap-01";
    const G_LIMPIAR = "limpiar-mantener-replica-airsoft", G_AVERIAS = "averias-replica-electrica-airsoft", G_GAS = "gas-airsoft-green-gas-co2-frio", G_HPA = "hpa-airsoft-que-es", G_MEJORAS = "primeras-mejoras-replica-electrica", G_DMR = "montar-dmr-airsoft", G_MIRA = "mira-para-airsoft", G_EQUIPO = "equipo-airsoft-chaleco-walkie", G_PRIMERA = "primera-partida-airsoft", G_LLEVAR = "transportar-replica-airsoft", G_DUELE = "duele-el-airsoft", G_PRECISION = "mejorar-precision-airsoft", G_METAL = "full-metal-airsoft", G_GLOCK = "que-glock-airsoft-comprar", G_M4 = "que-m4-airsoft-comprar", G_PAINT = "airsoft-o-paintball", G_CUESTA = "cuanto-cuesta-jugar-airsoft", G_PISTOLA = "mejor-pistola-airsoft", G_MARCAS = "mejores-marcas-airsoft";
    const TEMAS_GUIA = [
      [L("Empezar y jugar", "Getting started and playing"), [G_PRIMERA, G_CUESTA, G_DUELE, G_PAINT, "modos-de-juego-airsoft", "consejos-cqb-airsoft", "glosario-airsoft"]],
      [L("Qué réplica comprar", "Which gun to buy"), [G_EMPEZAR, G_PRECIO, G_PISTOLA, G_MARCAS, G_M4, G_GLOCK, G_METAL, "comprar-replica-airsoft-segunda-mano"]],
      [L("Ley y transporte", "Law and transport"), [G_LEGAL, G_LLEVAR]],
      [L("Usar y cuidar tu réplica", "Using and looking after your gun"), [G_HOP, G_BOLAS, G_FPS, G_BAT, G_GAS, G_LIMPIAR, G_AVERIAS]],
      [L("Mejoras y montajes", "Upgrades and builds"), [G_MEJORAS, G_PRECISION, G_DMR, G_SNIPER, G_AAP, G_HPA]],
      [L("Equipo", "Gear"), [G_GAFAS, G_EQUIPO, G_MIRA]]];
    function guiasDe(cat, sis, id) {
      const g = (grupoDe(cat) || [])[0], c = slug(cat);
      if (/aap-?01/.test(id)) return g === "replicas" ? [G_AAP, G_HOP, G_BOLAS, G_LEGAL] : [G_AAP];
      if (g === "replicas") return [...(/^dmr/.test(c) ? [G_SNIPER, G_DMR] : c === "pistolas" ? [G_PISTOLA, G_GLOCK, G_AAP] : /^fusiles/.test(c) ? [G_M4, G_PRECIO] : [G_PRECIO]), G_EMPEZAR, ...(sis === "AEG" ? [G_BAT, G_MEJORAS, G_AVERIAS] : /^GBB|CO2|gas/i.test(sis || "") ? [G_GAS] : sis === "HPA" ? [G_HPA] : []), G_HOP, G_BOLAS, G_LIMPIAR, G_LEGAL];
      if (/^bater/.test(c) || c === "piezas-internas") return [G_BAT, G_MEJORAS, G_AVERIAS];
      if (/^hop-up/.test(c)) return [G_PRECISION, G_HOP, G_BOLAS, G_MEJORAS];
      if (/^bolas/.test(c)) return [G_BOLAS, G_FPS, G_GAS];
      if (/^gafas/.test(c)) return [G_GAFAS, G_DUELE, G_PRIMERA];
      if (/^hpa/.test(c)) return [G_HPA, G_EMPEZAR];
      if (/^miras/.test(c)) return [G_MIRA];
      if (/^(chalecos|cascos|comunicaciones|guantes|ropa)/.test(c)) return [G_EQUIPO, G_PRIMERA];
      if (/^mochilas/.test(c)) return [G_LLEVAR];
      if (/^herramientas/.test(c)) return [G_LIMPIAR, G_AVERIAS];
      return [];
    }
    function pagGuias() {
      if (!Object.keys(GUIAS).length) return null;
      return { ruta: "guias/", indexar: true, titulo: L("Guías de airsoft: empezar, ley, mejoras y mantenimiento", "Airsoft guides: getting started, upgrades and care"),
        descripcion: L("Guías cortas de airsoft en español y con fuentes: primera partida, qué réplica comprar, tarjeta de armas, averías, mejoras, DMR, HPA y equipo.", "Short airsoft guides with sources: first game, maintenance, troubleshooting, upgrades, DMR, HPA, gas, optics and gear."),
        jsonld: [migasLd([[L("Guías", "Guides"), null]], "guias/"), { "@context": "https://schema.org", "@type": "ItemList", name: L("Guías de airsoft", "Airsoft guides"), itemListElement: Object.keys(GUIAS).map((s, i) => ({ "@type": "ListItem", position: i + 1, url: absoluta("guias/" + s + "/"), name: GUIAS[s].h1 })) }],
        html: `${migas([[L("Guías", "Guides"), null]])}<header class="titular"><h1>${L("Guías de airsoft", "Airsoft guides")}</h1></header><p class="lead">${L("Respuestas cortas a lo que más se pregunta, con las fuentes enlazadas.", "Short answers to common questions, with linked sources.")}</p>${seccion(paisesCampos().length ? L("Campos y normas", "Fields and laws") : L("Normas por país", "Laws by country"), `<div class="lista guia"><a class="fila" href="${href("normas/")}">${icono("Otros accesorios")}<span class="fila-txt"><span class="t">${L("Normas de airsoft por país", "Airsoft laws by country")}</span><span class="s">${L("Julios, edad, permisos y transporte, con la fuente oficial", "Joules, age, permits and transport, with official sources")}</span></span><span class="chev">›</span></a>${paisesCampos().length ? filaDonde("donde-jugar/", L("Dónde jugar a airsoft", "Where to play airsoft"), L("Campos por ciudad y por país", "Fields by city and country")) : ""}</div><div class="pie-cats tu-idioma">${enlacesNormas()}</div>`)}${TEMAS_GUIA.map(([t, ss]) => ((l) => l ? seccion(esc(t), l) : "")(listaGuias(ss))).join("")}` };
    }
    function pagGuia(s) {
      const g = GUIAS[s]; if (!g) return null;
      const ruta = "guias/" + s + "/", mig = [[L("Guías", "Guides"), "guias/"], [g.h1, null]], org = { "@id": absIdioma("", "es") + "#organizacion" };
      return { ruta, indexar: true, titulo: g.titulo, descripcion: g.desc,
        jsonld: [organizacion(), migasLd(mig, ruta), { "@context": "https://schema.org", "@type": "Article", headline: g.h1, description: g.desc, inLanguage: LOC, datePublished: g.fecha, dateModified: g.fecha, image: absIdioma("og.png", "es"), mainEntityOfPage: absoluta(ruta), author: org, publisher: org, citation: g.f.map((x) => x[1]) },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
        html: `${migas(mig)}<article class="guia-texto"><header class="titular"><h1>${esc(g.h1)}</h1></header><p class="lead">${esc(g.lead)}</p>
          ${g.s.map(([t, h]) => seccion(esc(t), h.replace(/href="@([^"]*)"/g, (_, r) => `href="${href(r)}"`))).join("")}
          ${seccion(L("Preguntas frecuentes", "FAQ"), g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join(""))}
          ${g.nota ? `<p class="s">${esc(g.nota)}</p>` : ""}
          <p class="s">${L("Por", "By")} ${esc(CANAL)}. ${L("Actualizado el", "Updated on")} <time datetime="${g.fecha}">${fechaLarga(g.fecha)}</time>. ${L("Fuentes", "Sources")}: ${g.f.map(([n, u]) => `<a href="${esc(urlSegura(u))}" target="_blank" rel="noopener">${esc(L(n, new URL(u).hostname.replace("www.", "")))}</a>`).join(" · ")}</p></article>
          ${seccion(L("Más guías", "More guides"), listaGuias(((ss) => [...ss, G_PRIMERA, G_MEJORAS, G_LIMPIAR, G_HOP].filter((x, i, l) => x !== s && l.indexOf(x) === i))((TEMAS_GUIA.find((t) => t[1].includes(s)) || [0, []])[1])), [L("Ver todas", "See all"), "guias/"])}` };
    }
    // ---------- páginas de compatibilidad (datos/compat-paginas.js): qué vale con qué, con sus fuentes ----------
    // [dirección, tipo de pieza, familia (o null), fichas que enlazan a ella, plataforma, categoría de piezas]
    const COMPAT_TEMAS = [
      ["cargadores-glock-aap-01", "Glock · AAP-01", (p) => p.categoria === "Pistolas" && /glock|g-force|aap-?01|galaxy-g-|we-?1[78]/.test(p.id), "glock-tm"],
      ["cargadores-hi-capa", "Hi-Capa", (p) => p.categoria === "Pistolas" && /hi-?capa|2011|desert-warrior/.test(p.id), "hicapa-tm"],
      ["cargadores-1911", "1911", (p) => p.categoria === "Pistolas" && /1911/.test(p.id), "1911-tm"],
      ["cargadores-m9", "M9 · M92", (p) => p.categoria === "Pistolas" && /-m9(-|$)|m9a1|m9ia|m92/.test(p.id) && !/steyr|double-eagle/.test(p.id), "m9-tm"],
      ["cargadores-m4-electrico", "M4 AEG", (p) => esReplica(p) && p.plataformas.includes("m4-aeg"), "m4-aeg"],
      ["cargadores-m4-gas-gbbr", "M4 GBBR", (p) => esReplica(p) && p.plataformas.includes("m4-gbbr"), "m4-gbbr"],
      ["cargadores-ak", "AK", (p) => esReplica(p) && /(^|-)ak(m|ms|s)?(-|\d|$)|rpk/.test(p.id) && !/a-k-/.test(p.id), "ak-aeg"],
      ["cargadores-mp5-p90", "MP5 · P90", (p) => esReplica(p) && /mp5|p90/.test(p.id), "mp5-aeg"],
      ["cargadores-g36", "G36", (p) => esReplica(p) && /g3[69]/.test(p.id), "g36-aeg"],
      ["cargadores-sr25-ar10", "SR25 · AR-10", (p) => esReplica(p) && /sr-?25|ar-?308|ar-?10(-|$)|m110/.test(p.id), "sr25-gg"],
      ["cargadores-arp9-9mm", "ARP9", (p) => esReplica(p) && /arp-?9|pcc-?45|px-?9|mxc-?9/.test(p.id)],
      ["cargadores-kriss-vector", "KRISS Vector", (p) => esReplica(p) && /kriss-vector/.test(p.id)],
      ["cargadores-pistolas-gas", L("otras pistolas de gas", "other gas pistols"), (p) => p.categoria === "Pistolas" && !/AEP|Muelle/.test(p.sistema) && /p226|-usp|p8a1|hk45|p320|proforce-m1[78]|mk23|shadow-2|px4|desert-eagle|maxim-9|v10/.test(p.id)],
      ["cargadores-gbbr", L("fusiles y subfusiles de gas", "gas rifles and SMGs"), (p) => esReplica(p) && p.sistema === "GBB" && p.categoria !== "Pistolas" && /ak|mp5|mp7|mp9|ump|scar|aug|m249|saiga|vector|svd|g3/.test(p.id)],
      ["piezas-vsr-10", L("Piezas de VSR-10 y sus clones", "VSR-10 and clone parts"), (p) => esReplica(p) && (p.plataformas.includes("vsr10") || /vsr-?10|bar-10|cm701/.test(p.id)), "vsr10"],
      // Listas largas (datos/compat-listas.js): «Piezas compatibles con…»
      ["piezas-aap-01", "AAP-01", (p) => p.categoria === "Pistolas" && /aap-?01/.test(p.id), "glock-tm"],
      ["piezas-hi-capa", "Hi-Capa", (p) => p.categoria === "Pistolas" && /hi-?capa|2011/.test(p.id), "hicapa-tm"],
      ["piezas-glock", L("Glock de gas", "Gas Glocks"), (p) => p.categoria === "Pistolas" && /glock/.test(p.id), "glock-tm"],
      ["piezas-1911", "1911", (p) => p.categoria === "Pistolas" && /1911/.test(p.id), "1911-tm"],
      ["piezas-p320-m17", "P320 / M17", (p) => p.categoria === "Pistolas" && /p320|proforce-m1[78]/.test(p.id)],
      ["piezas-p226", "SIG P226", (p) => p.categoria === "Pistolas" && /p-?226/.test(p.id)],
      ["piezas-m9", "M9 / M92", (p) => p.categoria === "Pistolas" && /-m9(-|$)|m9a|m9ia|m92/.test(p.id) && !/steyr|double-eagle|aep/.test(p.id), "m9-tm"],
      ["piezas-usp-hk45", "USP / HK45", (p) => p.categoria === "Pistolas" && /-usp|p8a1|hk45/.test(p.id)],
      ["piezas-m-p9", "M&P9", (p) => p.categoria === "Pistolas" && /-m-p9/.test(p.id)],
      ["piezas-mk23", "MK23 / SSX23", (p) => p.categoria === "Pistolas" && /mk23|ssx23/.test(p.id)],
      ["piezas-cz-shadow-2", "CZ Shadow 2 / CZ 75", (p) => p.categoria === "Pistolas" && /shadow-2|cz-75|kp-09/.test(p.id)],
      ["piezas-maxim-9", "KRYTAC Maxim 9", (p) => p.categoria === "Pistolas" && /maxim-9/.test(p.id)],
      ["piezas-otras-pistolas-gas", "PPQ / PX4 / Desert Eagle", (p) => p.categoria === "Pistolas" && p.sistema !== "AEP" && /ppq|px4|desert-eagle/.test(p.id)],
      ["piezas-m4-electrico", L("M4 eléctricos", "Electric M4s"), (p) => esReplica(p) && p.plataformas.includes("m4-aeg"), "m4-aeg"],
      ["piezas-m4-mws", "TOKYO MARUI MWS", (p) => esReplica(p) && /mws/.test(p.id), "m4-gbbr"],
      ["piezas-systema-ptw", "SYSTEMA PTW", (p) => esReplica(p) && /ptw/.test(p.id)],
      ["piezas-hk416-m4-vfc", "HK416 / M4 VFC GBBR", (p) => esReplica(p) && p.sistema !== "AEG" && /vfc-(hk-?416|m4)/.test(p.id), "m4-gbbr"],
      ["piezas-m4-ghk", "GHK M4 GBBR", (p) => esReplica(p) && /^ghk-(m4|416|g5)/.test(p.id), "m4-gbbr"],
      ["piezas-m4-we", "WE M4 GBBR", (p) => esReplica(p) && /^we-(m4|416|kac|msk)/.test(p.id), "m4-gbbr"],
      ["piezas-m4-kwa", "KWA / KSC / WA M4 GBBR", () => false, "m4-gbbr"],
      ["piezas-ak-gas", "AK GBBR", (p) => esReplica(p) && p.sistema === "GBB" && /(^|-)ak(m|ms|s|x)?(-|\d|$)/.test(p.id)],
      ["piezas-mp5-gas", "MP5 GBBR", (p) => esReplica(p) && p.sistema === "GBB" && /mp5/.test(p.id)],
      ["piezas-mp9-gas", "KWA / KSC MP9", () => false],
      ["piezas-scar-gas", "SCAR GBBR", (p) => esReplica(p) && p.sistema === "GBB" && /scar/.test(p.id)],
      ["piezas-saiga-12k", "TOKYO MARUI Saiga 12K", (p) => /tokyo-marui-saiga-12k/.test(p.id)],
      ["piezas-next-gen", "TOKYO MARUI Next Gen", (p) => esReplica(p) && /tokyo-marui.*next-gen/.test(p.id)],
      ["piezas-ak", "AK", (p) => esReplica(p) && /(^|-)ak(m|ms|s)?(-|\d|$)|rpk/.test(p.id) && !/a-k-/.test(p.id), "ak-aeg"],
      ["piezas-mp5", "MP5", (p) => esReplica(p) && /mp5/.test(p.id), "mp5-aeg"],
      ["piezas-mp7", "MP7", (p) => esReplica(p) && /mp7/.test(p.id)],
      ["piezas-p90", "P90", (p) => esReplica(p) && /p90/.test(p.id)],
      ["piezas-kriss-vector", "KRISS Vector", (p) => esReplica(p) && /kriss-vector/.test(p.id)],
      ["piezas-scorpion-evo", "Scorpion EVO 3", (p) => esReplica(p) && /scorpion-evo/.test(p.id)],
      ["piezas-arp9", "G&G ARP9", (p) => esReplica(p) && /arp-?9/.test(p.id)],
      ["piezas-mtw-9", "WOLVERINE MTW", (p) => esReplica(p) && /-mtw-/.test(p.id), "hpa"],
      ["piezas-sr25-hk417", "SR25 / HK417", (p) => esReplica(p) && /sr-?25|ar-?308|m110(-|$)|417/.test(p.id), "sr25-gg"],
      ["piezas-scar-electrico", L("SCAR eléctricas", "SCAR AEGs"), (p) => esReplica(p) && p.sistema === "AEG" && /scar/.test(p.id)],
      ["piezas-g36", "G36", (p) => esReplica(p) && /g3[69]/.test(p.id), "g36-aeg"],
      ["piezas-g3", "G3 / MC51", (p) => esReplica(p) && p.sistema !== "GBB" && /(^|-)(g3|g3a[34]|mc51|t3)(-|$)/.test(p.id)],
      ["piezas-aug", "AUG", (p) => esReplica(p) && p.sistema !== "GBB" && /(^|-)aug(-|$)/.test(p.id)],
      ["piezas-mpx", "SIG MPX / MCX", (p) => esReplica(p) && /(^|-)(mpx|mcx)(-|$)/.test(p.id)],
      ["piezas-m14", "M14", (p) => esReplica(p) && /(^|-)m14(-|$)/.test(p.id)],
      ["piezas-svd", "SVD Dragunov", (p) => esReplica(p) && /svd|dragunov/.test(p.id)],
      ["piezas-l96-m24", "L96, M24 / M40", (p) => esReplica(p) && /(^|-)(l96|m24|m40a?\d?|aws)(-|$)/.test(p.id)],
      ["piezas-m870", "M870", (p) => esReplica(p) && /m870/.test(p.id)],
      ["piezas-m249", "M249", (p) => esReplica(p) && /m249/.test(p.id)],
      ["piezas-srs-hti", "SILVERBACK SRS / HTI", (p) => esReplica(p) && /silverback-(srs|hti)/.test(p.id)],
      ["piezas-tac-41", "SILVERBACK TAC-41", (p) => esReplica(p) && /tac-41/.test(p.id)],
      ["piezas-striker", "AMOEBA Striker", (p) => esReplica(p) && /(amoeba|ares)-striker/.test(p.id)],
      ["piezas-gearbox-v2", "Gearbox V2", (p) => p.sistema === "AEG" && esReplica(p) && p.plataformas.includes("gearbox-v2"), "gearbox-v2", "Piezas internas"],
      ["piezas-gearbox-v3", "Gearbox V3", (p) => p.sistema === "AEG" && esReplica(p) && p.plataformas.includes("gearbox-v3"), "gearbox-v3", "Piezas internas"],
      ["gearbox-v2-v3", L("Gearbox V2 y V3: piezas compartidas", "V2 and V3 gearbox: shared parts"), (p) => p.sistema === "AEG" && esReplica(p) && p.plataformas.some((x) => x === "gearbox-v2" || x === "gearbox-v3"), "gearbox-v2", "Piezas internas"],
      ["motor-largo-o-corto", L("Motor largo o corto", "Long or short motor"), (p) => p.sistema === "AEG" && esReplica(p) && p.plataformas.some((x) => x === "m4-aeg" || x === "ak-aeg" || x === "g36-aeg"), "gearbox-v3", "Piezas internas"],
      ["gomas-hop-up-y-canones", L("Gomas de hop-up y cañones", "Hop-up buckings and barrels"), (p) => p.categoria === "Hop-up y cañones internos", "hopup-aeg", "Hop-up y cañones internos"],
      ["rosca-silenciador-trazadora", L("Rosca para silenciador o trazadora", "Suppressor and tracer threads"), (p) => (esReplica(p) && p.plataformas.includes("rosca-14ccw")) || p.categoria === "Bocachas, silenciadores y trazadoras", "rosca-14ccw", "Bocachas, silenciadores y trazadoras"],
      ["gbb-airsoft", L("GBB: piezas y cargadores", "GBB: parts and magazines"), (p) => esReplica(p) && p.sistema === "GBB"],
      ["fundas-glock-aap-01", L("Fundas para AAP-01 y Glock", "AAP-01 and Glock holsters"), (p) => p.categoria === "Pistolas" && /glock|aap-?01/.test(p.id), "", "Pistoleras"]];
    const COMPAT = raiz.COMPAT_PAGINAS, IDIX = ["es", "en", "fr", "de", "it", "pt", "pl"].indexOf(IDI);
    const temaCompat = (s) => COMPAT_TEMAS.find((t) => t[0] === s);
    const LISTAS = raiz.COMPAT_LISTAS, esLista = (s) => s.startsWith("piezas-") && s !== "piezas-vsr-10"; // la de VSR-10 tiene además su tabla en compat-paginas.js
    const nombreTema = (t) => (t[0].startsWith("cargadores-") ? L("Cargadores", "Magazines") + ": " + t[1] : esLista(t[0]) ? L("Piezas", "Parts") + ": " + t[1] : t[1]);
    // Otras páginas para seguir leyendo: primero las de la misma plataforma y luego las siguientes de la lista
    const otrosTemas = (t) => { const i = COMPAT_TEMAS.indexOf(t), resto = [...COMPAT_TEMAS.slice(i + 1), ...COMPAT_TEMAS.slice(0, i)], suya = (x) => (t[3] && x[3] === t[3]) || x[0].replace(/^\w+-/, "") === t[0].replace(/^\w+-/, ""); return [...resto.filter(suya), ...resto.filter((x) => !suya(x))].slice(0, 6); };
    const listaTemas = (ts) => `<div class="lista guia">${ts.map((t) => `<a class="fila" href="${href("compatibilidades/" + t[0] + "/")}">${icono(t[0].startsWith("cargadores-") ? "Cargadores" : t[4] || "Piezas internas")}<span class="fila-txt"><span class="t">${esc(nombreTema(t))}</span></span><span class="chev">›</span></a>`).join("")}</div>`;
    const temasDe = (p) => COMPAT_TEMAS.filter((t) => (p.temas || []).includes(t[0]) || t[2](p)).slice(0, 6);
    const temasDeCat = (c) => (c === "Cargadores" ? COMPAT_TEMAS.filter((t) => t[0].startsWith("cargadores-")) : COMPAT_TEMAS.filter((t) => t[4] === c));
    const NOMBRES_WEB = { "www.redwolfairsoft.com": "RedWolf", "www.powair6.com": "Powair6", "www.patrolbase.co.uk": "Patrol Base", "www.airsoftzone.com": "AirsoftZone", "www.evike.com": "Evike", "www.sixmm.com": "SixMM", "gunfire.com": "Gunfire", "www.taiwangun.com": "Taiwangun", "www.bb-shop.be": "BB-Shop", "www.airsoft-guns.eu": "Airsoft-Guns", "www.begadi.com": "BEGADI", "www.airsoftworld.net": "Airsoft World", "www.ak2m4.co.uk": "AK2M4", "airsoftpro.cz": "AirsoftPro" };
    const enIdioma = (x) => (Array.isArray(x) ? x[IDIX] : x || "");
    const rellena = (t, o) => Object.entries(o).reduce((a, [k, v]) => a.replace("{" + k + "}", () => v), enIdioma(t));
    const mayus = (x) => x.replace(/^./, (y) => y.toUpperCase());
    const webCorta = (u) => { const h = new URL(urlCorta(u)).hostname; return NOMBRES_WEB[h] || h.replace("www.", ""); };
    const enumera = (xs) => xs.reduce((a, x, i, l) => a + (i ? (i === l.length - 1 ? " " + L("y", "and") + " " : ", ") : "") + x, "");
    const enlacesCortos = (us) => us.map((u) => `<a href="${esc(urlCorta(u))}" target="_blank" rel="noopener nofollow">${esc(webCorta(u))}</a>`).join(", ");
    // Las piezas de una página, agrupadas por tipo (de más a menos): [tipo, [{ id, nombre, f }]]
    function gruposCompat(s) {
      if (!LISTAS) return [];
      const g = {};
      LISTAS.piezas.filter((x) => x[2].includes(s)).forEach(([q, tipo, , f]) => {
        const p = q[0] === "@" ? D.porId[q.slice(1)] : null; if (q[0] === "@" && !p) return;
        (g[tipo] = g[tipo] || []).push({ id: p ? p.id : "", nombre: p ? p.nombre : q, f: f || raiz.COMPATIBLES_FICHAS[p.id][2] });
      });
      return Object.entries(g).map(([t, l]) => [t, l.sort((a, b) => a.nombre.localeCompare(b.nombre))]).sort((a, b) => (a[0] === "otros") - (b[0] === "otros") || b[1].length - a[1].length);
    }
    const TIPO_ICONO = { cargador: "Cargadores", hopup: "Hop-up y cañones internos", canon: "Hop-up y cañones internos", hpa: "HPA y adaptadores", mira: "Miras y ópticas", bocacha: "Bocachas, silenciadores y trazadoras", funda: "Pistoleras" };
    const nofollow = ["es", "en"].includes(IDI) ? "" : ' rel="nofollow"'; // en los demás idiomas, muchas de estas fichas las pinta la 404
    function listaPorTipo(grupos) {
      const VER = 8, fila = (t) => (c) => `<div class="fila ref">${icono(TIPO_ICONO[t] || "Piezas internas")}<span class="fila-txt">${c.id ? `<a class="t" href="${href("p/" + c.id + "/")}"${nofollow}>${esc(c.nombre)}</a>` : `<span class="t">${esc(c.nombre)}</span>`}<span class="s">${L("Lo dicen", "Listed by")}: ${enlacesCortos(c.f)}</span></span></div>`;
      return `<div class="pie-cats">${grupos.map(([t, l]) => `<a href="#${t}">${esc(mayus(enIdioma(LISTAS.tipos[t])))} (${l.length})</a>`).join("")}</div>` + grupos.map(([t, l]) => { const f = l.map(fila(t));
        return `<h3 class="sub" id="${t}">${esc(mayus(enIdioma(LISTAS.tipos[t])))}</h3><div class="lista refs">${f.slice(0, VER).join("")}</div>${f.length > VER ? `<details class="hoja"><summary>${L(`Ver las otras ${f.length - VER}`, F`Show the other ${f.length - VER}`)}</summary><div class="lista refs">${f.slice(VER).join("")}</div></details>` : ""}`; }).join("");
    }
    const notaCompat = () => `<p class="nota">${L("Cada pieza sale como compatible en al menos dos webs distintas. No las hemos probado todas nosotros: mira tu versión antes de comprar.", "Every part is listed as compatible by at least two different sites. We haven't tested them all ourselves: check your version before buying.")}</p>`;
    // Réplicas de la página que hay en el catálogo
    const enCatalogo = (tema) => { const mias = ordenados().filter(tema[2]).filter((p, i, l) => conContenido(p) || (l.length < 13 && IDI === "es")).slice(0, 12);
      return mias.length ? seccion(L("En el catálogo", "In the catalogue"), rejilla(mias), tema[3] && D.productos.some((p) => p.plataformas.includes(tema[3])) ? [L("Ver todas", "See all"), "compatibles/" + tema[3] + "/"] : null) : ""; };
    const articuloLd = (ruta, h1, desc, resp, fecha, citas, faq) => { const org = { "@id": absIdioma("", "es") + "#organizacion" };
      return [{ "@context": "https://schema.org", "@type": "Article", headline: h1, description: desc, abstract: resp, inLanguage: LOC, datePublished: fecha, dateModified: fecha, image: absIdioma("og.png", "es"), mainEntityOfPage: absoluta(ruta), author: org, publisher: org, citation: citas },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [[h1, resp], ...faq].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }]; };
    const faqCompat = (n, grupos) => grupos.filter(([t, l]) => t !== "otros" && (l.length > 1 || t === "cargador")).slice(0, 6).map(([t, l]) => { const v = l.slice(0, 4);
      return [rellena(LISTAS.textos.q, { t: enIdioma(LISTAS.tipos[t]), n }), rellena(LISTAS.textos.a, { l: v.map((c) => c.nombre).join("; "), w: enumera([...new Set(v.flatMap((c) => c.f.map(webCorta)))]) })]; });
    function pagPiezas(s, tema) {
      const grupos = gruposCompat(s); if (!grupos.length) return null;
      const T = LISTAS.textos, n = enIdioma(LISTAS.nombres[s]), todas = grupos.flatMap(([, l]) => l), c = todas.length, ruta = "compatibilidades/" + s + "/";
      const h1 = rellena(T.h1, { n }), desc = rellena(T.desc, { c, n }), resp = rellena(T.resp, { c, n, t: enumera(grupos.filter(([t]) => t !== "otros").slice(0, 4).map(([t, l]) => `${enIdioma(LISTAS.tipos[t])} (${l.length})`)) }), faq = faqCompat(n, grupos);
      const mig = [[L("Compatibilidades", "Compatibility"), "compatibilidades/"], [nombreTema(tema), null]];
      return { ruta, indexar: true, titulo: rellena(T.titulo, { n, c }), descripcion: desc,
        md: { h1, resp, cab: [L("Tipo", "Type"), L("Pieza", "Part"), L("Lo dicen", "Listed by")], filas: grupos.flatMap(([t, l]) => l.map((x) => [mayus(enIdioma(LISTAS.tipos[t])), x.nombre, enumera([...new Set(x.f.map(webCorta))])])), faq },
        jsonld: [organizacion(), migasLd(mig, ruta), ...articuloLd(ruta, h1, desc, resp, LISTAS.fecha, [...new Set(todas.flatMap((x) => x.f.map((u) => new URL(urlCorta(u)).origin)))], faq),
          { "@context": "https://schema.org", "@type": "ItemList", name: h1, numberOfItems: c, itemListElement: todas.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.nombre })) }],
        html: `${migas(mig)}<article class="guia-texto"><header class="titular"><h1>${esc(h1)}</h1></header><p class="lead">${esc(resp)}</p>
          ${seccion(L("Lista por tipo de pieza", "List by part type"), listaPorTipo(grupos) + notaCompat())}
          ${seccion(L("Preguntas frecuentes", "FAQ"), faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join(""))}
          <p class="s">${L("Por", "By")} ${esc(CANAL)}. ${L("Actualizado el", "Updated on")} <time datetime="${LISTAS.fecha}">${fechaLarga(LISTAS.fecha)}</time>.</p></article>
          ${enCatalogo(tema)}
          ${seccion(L("Más compatibilidades", "More compatibility charts"), listaTemas(otrosTemas(tema)), [L("Ver todas", "See all"), "compatibilidades/"])}` };
    }
    function pagCompat(s) {
      const g = COMPAT && COMPAT.paginas[s], tema = temaCompat(s); if (!tema) return null;
      if (!g) return pagPiezas(s, tema);
      const T = COMPAT.textos, tx = enIdioma, pon = rellena, n = tx(g.n), url = urlCorta, fuentes = enlacesCortos, webs = (us) => enumera([...new Set(us.map(webCorta))]), grupos = gruposCompat(s);
      const h1 = g.h1 ? tx(g.h1) : mayus(pon(T.h1, { n })), titulo = g.titulo ? tx(g.titulo) : mayus(pon(T.titulo, { n })), desc = g.desc ? tx(g.desc) : pon(T.desc, { n });
      const faq = [...(g.dudas || []).map(([a, b, si, us]) => [pon(T.duda, { a, b }), pon(si ? T.si : T.no, { w: webs(us) })]), ...(g.faq || []).map(([q, a]) => [tx(q), tx(a)])];
      const ruta = "compatibilidades/" + s + "/", mig = [[L("Compatibilidades", "Compatibility"), "compatibilidades/"], [nombreTema(tema), null]];
      const esCargador = s.startsWith("cargadores-") || s === "gbb-airsoft", hayNo = g.filas.some((f) => tx(f[2]));
      const cab = [esCargador ? L("Cargador", "Magazine") : L("Pieza", "Part"), L("Vale en", "Fits"), ...(hayNo ? [L("No vale en", "Doesn't fit")] : []), L("Lo dicen", "Listed by")];
      const tabla = `<div class="tabla-guia tabla-compat"><table><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${g.filas.map(([q, v, no, us]) => `<tr><th scope="row">${esc(tx(q))}</th><td>${esc(tx(v))}</td>${hayNo ? `<td>${esc(tx(no)) || "–"}</td>` : ""}<td class="s">${fuentes(us)}</td></tr>`).join("")}</tbody></table></div>`;
      const citas = [...new Set([...g.filas.flatMap((f) => f[3]), ...(g.extra || [])].map(url))];
      return { ruta, indexar: true, titulo, descripcion: desc, md: { h1, resp: tx(g.resp), cab, filas: g.filas.map(([q, v, no, us]) => [tx(q), tx(v), ...(hayNo ? [tx(no) || "–"] : []), webs(us)]), faq },
        jsonld: [organizacion(), migasLd(mig, ruta), ...articuloLd(ruta, h1, desc, tx(g.resp), COMPAT.fecha, citas, faq)],
        html: `${migas(mig)}<article class="guia-texto"><header class="titular"><h1>${esc(h1)}</h1></header><p class="lead">${esc(tx(g.resp))}</p>
          ${seccion(L("Tabla de compatibilidad", "Compatibility chart"), tabla + `<p class="nota">${L("Lo que vale lo confirman al menos dos webs distintas. Lo que no vale, a veces solo lo avisa una. No lo hemos probado todo nosotros: mira tu versión antes de comprar.", "Whatever fits is confirmed by at least two different sites. Some of the things that don't fit are only flagged by one. We haven't tested everything ourselves: check your version before buying.")}</p>`)}
          ${(g.temas || []).map(([t, ss]) => seccion(tx(t), listaTemas(ss.map(temaCompat)))).join("")}
          ${grupos.length ? seccion(L("Lista por tipo de pieza", "List by part type"), listaPorTipo(grupos) + notaCompat()) : ""}
          ${seccion(L("Preguntas frecuentes", "FAQ"), faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join(""))}
          <p class="s">${L("Por", "By")} ${esc(CANAL)}. ${L("Actualizado el", "Updated on")} <time datetime="${COMPAT.fecha}">${fechaLarga(COMPAT.fecha)}</time>.${(g.extra || []).length ? ` ${L("Más fuentes", "More sources")}: ${fuentes(g.extra)}.` : ""}</p></article>
          ${enCatalogo(tema)}
          ${seccion(L("Más compatibilidades", "More compatibility charts"), listaTemas(otrosTemas(tema)), [L("Ver todas", "See all"), "compatibilidades/"])}` };
    }
    function pagCompats() {
      if (!COMPAT) return null;
      const ruta = "compatibilidades/", mig = [[L("Compatibilidades", "Compatibility"), null]], cargadores = COMPAT_TEMAS.filter((t) => t[0].startsWith("cargadores-")), listas = COMPAT_TEMAS.filter((t) => t[0].startsWith("piezas-") || t[0] === "gbb-airsoft").sort((a, b) => (b[0] === "gbb-airsoft") - (a[0] === "gbb-airsoft")), piezas = COMPAT_TEMAS.filter((t) => !cargadores.includes(t) && !listas.includes(t));
      const reps = ordenados().filter((p) => esReplica(p) && p.conf.length).sort((a, b) => b.conf.length - a.conf.length).slice(0, 24);
      const plats = Object.keys(PLAT).filter((k) => k !== "jugador" && k !== "cabeza" && D.productos.some((p) => p.plataformas.includes(k)));
      return { ruta, indexar: true, titulo: L("Compatibilidades de airsoft: cargadores y piezas", "Airsoft compatibility: magazines and parts"),
        descripcion: L("Qué cargador, pieza o funda vale en cada réplica de airsoft: Glock, Hi-Capa, M4, AK, MP5, SR25, VSR-10 y más. Cada dato, confirmado en dos webs.", "Which magazine, part or holster fits each airsoft gun: Glock, Hi-Capa, M4, AK, MP5, SR25, VSR-10 and more. Every entry confirmed by two sites."),
        jsonld: [organizacion(), migasLd(mig, ruta), { "@context": "https://schema.org", "@type": "ItemList", name: L("Compatibilidades de airsoft", "Airsoft compatibility"), itemListElement: COMPAT_TEMAS.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: absoluta(ruta + t[0] + "/"), name: nombreTema(t) })) }],
        html: `${migas(mig)}<header class="titular"><h1>${L("Compatibilidades de airsoft", "Airsoft compatibility")}</h1></header><p class="lead">${L("Busca tu réplica y mira qué le vale y qué no. Cada dato lo confirman al menos dos webs, y las tienes enlazadas.", "Find your gun and see what fits and what doesn't. Every entry is confirmed by at least two sites, all linked.")}</p>
          ${seccion(L("Piezas por réplica", "Parts by gun"), listaTemas(listas))}${seccion(L("Cargadores", "Magazines"), listaTemas(cargadores))}${seccion(L("Piezas y accesorios", "Parts and accessories"), listaTemas(piezas))}
          ${reps.length ? seccion(L("Réplicas con más piezas confirmadas", "Guns with the most confirmed parts"), `<div class="lista guia">${reps.map((p) => `<a class="fila" href="${href("p/" + p.id + "/")}">${icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span></span><span class="cuenta">${p.conf.length}</span><span class="chev">›</span></a>`).join("")}</div>`) : ""}
          ${seccion(L("Por plataforma", "By platform"), `<div class="pie-cats">${plats.map((k) => `<a href="${href("compatibles/" + k + "/")}">${esc(PLATN(k))}</a>`).join("")}</div>`)}` };
    }

    // Normas por país (datos/normas.js): una página por país con fuente oficial y un índice que los compara
    const NORMAS = IDI === "es" || IDI === "en" || TR.normas ? raiz.NORMAS || {} : {}, NORMAS_FECHA = raiz.NORMAS_FECHA || "";
    const paisDe = (s) => Object.keys(NORMAS).find((k) => NORMAS[k].slug === s);
    // El sitio dentro de una frase: «España», «the UK» y, en los demás idiomas, con su preposición («in der Schweiz»), que sale de normas-xx.js
    const enSitio = (k) => (TR.enSitio || {})[k] || (IDI === "en" && { gb: "the UK", us: "the US" }[k]) || (CAMPOS_ES[k] ? lugar(CAMPOS_ES[k].nombre) : (IDI === "en" && NORMAS[k].the ? "the " : "") + L(...NORMAS[k].nombre));
    // Países donde se habla cada idioma: sus normas y sus campos van enlazados desde la portada, las guías y los dos índices
    const PAISES_IDIOMA = { es: "es ar cl co pe", en: "us gb ca au nz ie za", fr: "fr be ch ca lu", de: "de at ch li lu", it: "it ch sm", pt: "pt br", pl: "pl" };
    const deMiIdioma = (tabla) => (PAISES_IDIOMA[IDI] || "").split(" ").filter((k) => tabla[k] && NORMAS[k]);
    const enlacesNormas = () => deMiIdioma(NORMAS).map((k) => `<a href="${href("normas/" + NORMAS[k].slug + "/")}">${esc(L(`Normas de airsoft en ${enSitio(k)}`, F`Airsoft laws in ${enSitio(k)}`))}</a>`).join("");
    const enlacesCampos = () => deMiIdioma(CAMPOS).map((k) => `<a href="${href(rutaCampos(k))}">${esc(L(`Campos de airsoft en ${enSitio(k)}`, F`Airsoft fields in ${enSitio(k)}`))}</a>`).join("");
    const bloquePaises = () => deMiIdioma(NORMAS).length ? seccion(L("Normas y campos de airsoft por país", "Airsoft laws and fields by country"), `<div class="pie-cats tu-idioma">${enlacesNormas()}${enlacesCampos()}</div>`, [L("Ver todos", "See all"), "normas/"]) : "";
    const TIPOS_NORMA = { limite: L("Límite de julios", "Energy limit"), auto: L("Réplicas automáticas", "Full-auto guns"), edad: L("Edad mínima", "Age"), permiso: L("Permiso o licencia", "Permit or licence"), marca: L("Marca de color", "Colour marking"),
      compra: L("Compra e importación", "Buying and importing"), llevar: L("Transporte", "Transport"), region: L("Normas regionales", "Regional rules"), visita: L("Si vienes de fuera", "If you're visiting"), cambio: L("Cambios en camino", "Changes ahead") };
    const NIVEL_NORMA = ["", L("Leído en el texto de la ley", "Read in the text of the law"), L("Según organismos oficiales y publicaciones de la norma", "Based on official bodies and published rules"), L("Datos incompletos", "Incomplete data")];
    const VECINOS = { es: "pt fr it", pt: "es fr it", fr: "es be de it ch", it: "fr ch at si", de: "at ch nl fr pl", at: "de ch it cz", ch: "fr de it li", li: "ch at de", sm: "it mt si", md: "ro pl hu", mk: "gr hr si", ba: "hr si hu", gb: "ie fr nl", ie: "gb fr", nl: "be de gb", be: "nl fr lu de", lu: "be fr de", se: "no dk fi", dk: "de se no", no: "se dk fi", fi: "se no ee", ee: "lv lt fi", lv: "ee lt pl", lt: "lv pl ee", pl: "de cz sk lt", cz: "de at sk pl", sk: "cz hu pl at", hu: "at sk ro hr", ro: "hu md gr", hr: "si ba hu", si: "it at hr hu", gr: "cy mk it", mt: "it cy gr", cy: "gr mt", us: "ca gb jp", ca: "us gb fr", ar: "cl br es", br: "ar pe pt", cl: "ar pe es", pe: "cl co br", co: "pe br es", za: "gb au nz", au: "nz gb jp", nz: "au gb", jp: "hk us au", hk: "jp gb au" };
    const fpsDe020 = (j) => Math.round(Math.sqrt(2 * j / 0.0002) / 0.3048);
    const datoNorma = (n, t) => { const r = n.r.find((x) => x[0] === t); return r && r[1] ? esc(L(...r[1])) : "–"; };
    const tablaNorma = (cab, filas) => `<div class="tabla-guia tabla-normas"><table><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${filas.join("")}</tbody></table></div>`;
    const tablaPaises = (ks) => tablaNorma([L("País", "Country"), L("Energía", "Energy"), L("Edad", "Age"), L("Permiso", "Permit"), L("Transporte", "Transport"), L("Color", "Colour")], ks.map((k) => { const n = NORMAS[k];
      return `<tr data-pais="${k}"><th scope="row"><a href="${href("normas/" + n.slug + "/")}">${esc(L(...n.nombre))}</a></th>${["limite", "edad", "permiso", "llevar", "marca"].map((t) => `<td>${datoNorma(n, t)}</td>`).join("")}</tr>`; }));
    // Webs de airsoft: enlaces externos, con las visitas de Semrush donde son públicas
    const WEBS = raiz.NORMAS_WEBS || {}, tituloWeb = (w) => EN && w[4] ? w[4] : w[0];
    const millones = (n) => (n / 1e6).toFixed(2).replace(".", IDI === "en" ? "." : ","), miles = (n) => String(n).replace(/(\d)(?=(\d{3})+$)/g, "$1" + (IDI === "en" ? "," : IDI === "fr" || IDI === "pl" ? "\u00a0" : "."));
    const visitas = (n) => n >= 1e6 ? L(`${millones(n)} millones`, F`${millones(n)} million`) : miles(n);
    const fraseVisitas = (n) => n >= 1e6 ? L(`Unos ${millones(n)} millones de visitas al mes.`, F`About ${millones(n)} million visits a month.`) : L(`Unas ${miles(n)} visitas al mes.`, F`About ${miles(n)} visits a month.`);
    const enlaceWeb = (w) => `<a href="${esc(urlSegura(w[1]))}" target="_blank" rel="noopener">${esc(tituloWeb(w))}</a>`;
    const notaVisitas = () => L("Visitas al mes estimadas por Semrush, noviembre de 2026.", "Estimated monthly visits from Semrush, November 2026.");
    const websPais = (ks) => `<ul class="webs">${ks.map((w) => `<li><b>${enlaceWeb(w)}</b><span>${esc(L(...w[2]))}${w[3] ? " " + fraseVisitas(w[3]) : ""}</span></li>`).join("")}</ul>${ks.some((w) => w[3]) ? `<p class="s">${notaVisitas()}</p>` : ""}`;
    const porNombre = (ks) => ks.sort((a, b) => L(...NORMAS[a].nombre).localeCompare(L(...NORMAS[b].nombre), LOC));
    const avisoNormas = () => `<p class="s">${L("Esto es un resumen para orientarte, no asesoramiento legal. Las normas cambian: antes de comprar o viajar, abre la fuente y pregunta a la policía del país o al campo.", "This is a summary to point you in the right direction, not legal advice. Rules change: before you buy or travel, open the source and ask the country's police or the field.")}</p>`;
    function pagNormas() {
      const ks = Object.keys(NORMAS); if (!ks.length) return null;
      const h1 = L("Normas de airsoft por país", "Airsoft laws by country"), org = { "@id": absIdioma("", "es") + "#organizacion" };
      const desc = L(`Límite de julios, edad, permisos, transporte y marca de color del airsoft en ${ks.length} países, con la ley o la fuente oficial de cada uno.`, F`Joule limits, age, permits, transport and colour markings for airsoft in ${ks.length} countries, each with its law or official source.`);
      const sin = [...(raiz.NORMAS_SIN || [])].sort((a, b) => L(...a[1]).localeCompare(L(...b[1]), LOC)), sinDatos = sin.filter((x) => !x[2]);
      return { ruta: "normas/", indexar: true, titulo: L("Normas de airsoft por país: julios, edad y permisos", "Airsoft laws by country: joules, age and permits"), descripcion: desc,
        jsonld: [organizacion(), migasLd([[h1, null]], "normas/"), { "@context": "https://schema.org", "@type": "ItemList", name: h1, itemListElement: ks.map((k, i) => ({ "@type": "ListItem", position: i + 1, url: absoluta("normas/" + NORMAS[k].slug + "/"), name: L(...NORMAS[k].nombre) })) },
          { "@context": "https://schema.org", "@type": "Article", headline: h1, description: desc, inLanguage: LOC, datePublished: NORMAS_FECHA, dateModified: NORMAS_FECHA, image: absIdioma("og.png", "es"), mainEntityOfPage: absoluta("normas/"), author: org, publisher: org }],
        html: `${migas([[h1, null]])}<article class="guia-texto"><header class="titular"><h1>${h1}</h1></header><p class="lead">${L("Una réplica legal en España puede ser un arma en Italia o en Irlanda. Aquí tienes lo que pide cada país. Pulsa en su nombre para ver el detalle y la fuente.", "A gun that's legal in Spain can count as a weapon in Italy or Ireland. Here's what each country asks for. Tap its name for the details and the source.")}</p>
          <p id="tu-pais" class="tu-pais" hidden>${L("Tu país", "Your country")}: <a></a></p>
          <div class="pie-cats tu-idioma">${enlacesNormas()}</div>
          ${[["europa", L("Europa", "Europe")], ["america", L("América", "The Americas")], ["resto", L("África, Asia y Oceanía", "Africa, Asia and Oceania")]].map(([r, t]) => seccion(t, tablaPaises(porNombre(ks.filter((k) => NORMAS[k].region === r))))).join("")}
          ${seccion(L("La ley y el campo", "The law and the field"), `<p>${L("Las cifras de arriba son las de la ley. Cada campo pone además las suyas, casi siempre más bajas y distintas para fusil, DMR y francotirador, y el día de la partida valen las del campo.", "The figures above come from the law. Each field also sets its own, nearly always lower and different for rifles, DMRs and snipers, and on game day the field's limits apply.")}</p><p>${L("Un guion o un «Sin confirmar» en la tabla significa que no hemos encontrado una fuente oficial sobre ese punto. No quiere decir que esté permitido.", "A dash or \"Not confirmed\" in the table means we found no official source on that point. It doesn't mean it's allowed.")}</p>${listaGuias([G_FPS, G_LLEVAR, G_LEGAL])}`)}
          ${seccion(L("Las webs de airsoft con más visitas", "The most visited airsoft websites"), `<p>${L("De las webs que hemos mirado, estas son las que tienen datos públicos de tráfico. Faltan muchas tiendas y foros que no los tienen, así que no es una lista completa. En la ficha de cada país están sus federaciones, foros y directorios de campos.", "Of the websites we looked at, these are the ones with public traffic figures. Many shops and forums don't have any, so the list isn't complete. Each country page has its federations, forums and field directories.")}</p>${tablaNorma([L("Web", "Website"), L("País", "Country"), L("Visitas al mes", "Visits a month")], Object.entries(WEBS).flatMap(([k, ws]) => ws.filter((w) => w[3] && NORMAS[k]).map((w) => [k, w])).sort((a, b) => b[1][3] - a[1][3]).map(([k, w]) => `<tr data-pais="${k}"><th scope="row">${enlaceWeb(w)}</th><td><a href="${href("normas/" + NORMAS[k].slug + "/")}">${esc(L(...NORMAS[k].nombre))}</a></td><td>${visitas(w[3])}</td></tr>`))}<p class="s">${notaVisitas()}</p>`)}
          ${seccion(L("Países sin confirmar", "Countries not confirmed yet"), `<p>${L("De estos no tenemos una fuente oficial clara sobre el airsoft, así que no damos cifras como seguras.", "We don't have a clear official source on airsoft for these, so we don't present any figure as certain.")}</p><ul>${sin.filter((x) => x[2]).map((x) => `<li data-pais="${x[0]}"><b>${esc(L(...x[1]))}:</b> ${esc(L(...x[2]))}${x[3] ? ` <a href="${esc(urlSegura(x[3]))}" target="_blank" rel="noopener">${L("Fuente", "Source")}</a>` : ""}</li>`).join("")}<li><b>${L("Sin datos fiables", "No reliable data")}:</b> ${sinDatos.map((x) => esc(L(...x[1]))).join(", ")}.</li></ul>`)}
          ${avisoNormas()}<p class="s">${L("Por", "By")} ${esc(CANAL)}. ${L("Fuentes consultadas el", "Sources checked on")} <time datetime="${NORMAS_FECHA}">${fechaLarga(NORMAS_FECHA)}</time>.</p></article>` };
    }
    function pagNorma(s) {
      const k = paisDe(s), n = NORMAS[k]; if (!n) return null;
      const pais = enSitio(k), ruta = "normas/" + s + "/", fecha = n.fecha || NORMAS_FECHA, h1 = L(`Normas de airsoft en ${pais}`, F`Airsoft laws in ${pais}`), org = { "@id": absIdioma("", "es") + "#organizacion" };
      const mig = [[L("Normas por país", "Laws by country"), "normas/"], [L(...n.nombre), null]], nf = (i) => EN ? new URL(n.f[i][1]).hostname.replace("www.", "") : n.f[i][0];
      const filas = n.r.map(([t, , txt, i]) => `<tr><th scope="row">${TIPOS_NORMA[t]}</th><td>${esc(L(...txt))}${i != null ? ` <a class="fuente" href="${esc(urlSegura(n.f[i][1]))}" target="_blank" rel="noopener" title="${esc(nf(i))}">${L("Fuente", "Source")} ${i + 1}</a>` : ""}</td></tr>`);
      const vec = (VECINOS[k] || "").split(" ").filter((x) => NORMAS[x]);
      return { ruta, indexar: true, titulo: k === "es" ? L("Normativa de airsoft en España: julios, edad y tarjeta", F`Airsoft laws in ${pais}: joules, age, transport`) // la pregunta «¿es legal?» de España la responde su guía
          : n.r.some((x) => x[0] === "edad") ? L(`¿Es legal el airsoft en ${pais}? Julios, edad y normas`, F`Is airsoft legal in ${pais}? Joules, age and laws`) : L(`¿Es legal el airsoft en ${pais}? Julios y normas`, F`Is airsoft legal in ${pais}? Joules and laws`), descripcion: L(...n.lead),
        jsonld: [organizacion(), migasLd(mig, ruta), { "@context": "https://schema.org", "@type": "Article", headline: h1, description: L(...n.lead), inLanguage: LOC, datePublished: fecha, dateModified: fecha, image: absIdioma("og.png", "es"), mainEntityOfPage: absoluta(ruta), author: org, publisher: org, about: { "@type": "Country", name: L(...n.nombre) }, citation: n.f.map((x) => x[1]) }],
        html: `${migas(mig)}<article class="guia-texto"><header class="titular"><h1>${esc(h1)}</h1></header><p class="lead">${esc(L(...n.lead))}</p>
          ${seccion(L("Qué dice la norma", "What the rules say"), `<div class="tabla-guia ficha-norma"><table><tbody>${filas.join("")}</tbody></table></div><p class="s">${NIVEL_NORMA[n.nivel]}. ${L("Consultado el", "Checked on")} <time datetime="${fecha}">${fechaLarga(fecha)}</time>.</p>`)}
          ${n.no ? seccion(L("Sin confirmar", "Not confirmed"), `<p>${esc(L(...n.no))}</p>`) : ""}
          ${n.j ? seccion(L("Pasado a FPS", "In FPS"), tablaNorma(["", L("Julios", "Joules"), L("FPS con bola de 0,20 g", "FPS with a 0.20 g BB")], n.j.map(([t, j]) => `<tr><th scope="row">${esc(L(...t))}</th><td>${String(j).replace(".", IDI === "en" ? "." : ",")} J</td><td>${fpsDe020(j)}</td></tr>`)) + `<p>${L("Es la equivalencia por cálculo, para que te hagas una idea. El límite del campo donde juegues puede ser más bajo.", "That's the calculated equivalent, to give you an idea. The limit at the field where you play may be lower.")}</p>`) : ""}
          ${seccion(L("Fuentes", "Sources"), `<ol>${n.f.map((x, i) => `<li><a href="${esc(urlSegura(x[1]))}" target="_blank" rel="noopener">${esc(nf(i))}</a></li>`).join("")}</ol>`)}
          ${avisoNormas()}
          ${CAMPOS[k] ? seccion(L("Dónde jugar", "Where to play"), listaPaisesCampos([k])) : ""}
          ${WEBS[k] ? seccion(L(`Webs de airsoft en ${pais}`, F`Airsoft websites in ${pais}`), websPais(WEBS[k])) : ""}
          ${vec.length ? seccion(L("Comparar con otros países", "Compare with other countries"), tablaPaises([k, ...vec]), [L("Ver todos", "See all"), "normas/"]) : ""}</article>
          ${((l) => l ? seccion(L("Guías relacionadas", "Related guides"), l) : "")(listaGuias([...(k === "es" ? [G_LEGAL] : []), G_LLEVAR, G_FPS]))}` };
    }
    // Dónde jugar (datos/campos.js): índice, una página por país y, en España, una por provincia. Cada idioma la tiene si existe su datos/idiomas/campos-xx.js
    const CAMPOS = IDI === "es" || IDI === "en" || TR.campos ? raiz.CAMPOS || {} : {}, CAMPOS_ES = raiz.CAMPOS_ES || {}, CAMPOS_DIR = raiz.CAMPOS_DIR || {}, CAMPOS_FECHA = raiz.CAMPOS_FECHA || "";
    const paisesCampos = () => Object.keys(CAMPOS).filter((k) => NORMAS[k]), rutaCampos = (k) => "donde-jugar/" + NORMAS[k].slug + "/";
    const LUGARES = IDI === "es" ? {} : { ...raiz.CAMPOS_LUGAR_EN, ...TR.campos }, LUGAR_RE = new RegExp(Object.keys(LUGARES).sort((a, b) => b.length - a.length).map((k) => k.replace(/[()]/g, "\\$&")).join("|") || "$^", "g"), lugar = (t) => t.replace(LUGAR_RE, (k) => LUGARES[k]); // en español → en este idioma
    const TIPO_CAMPO = { c: "CQB", ci: L("CQB interior", "Indoor CQB"), b: L("Bosque", "Woodland"), a: L("Campo abierto", "Open ground"), f: L("Fortificado", "Fortified"), u: L("Urbano", "Urban"), i: L("Interior", "Indoor") };
    const urlCampo = (f) => f[2][0] === "@" ? CAMPOS_DIR[f[2].slice(1)][1] : f[2];
    const REDES_CAMPO = { "facebook.com": "Facebook", "instagram.com": "Instagram", "plairsoft.com": L("Ficha en Plairsoft", "Plairsoft page"), "spawnforge.fr": L("Ficha en SpawnForge", "SpawnForge page"), "airsoft.bio": L("Ficha en airsoft.bio", "airsoft.bio page") };
    const textoCampo = (f) => { if (f[2][0] === "@") { const d = CAMPOS_DIR[f[2].slice(1)][0]; return L(`Lista de ${d}`, F`${d} list`); } return REDES_CAMPO[new URL(f[2]).hostname.replace("www.", "")] || L("Web", "Website"); };
    const tablaCampos = (fs) => tablaNorma([L("Campo", "Field"), L("Dónde", "Where"), L("Enlace", "Link")], fs.map((f) => `<tr><th scope="row">${esc(f[0])}</th><td>${esc(lugar(f[1]))}${TIPO_CAMPO[f[3]] ? `<br><small class="s">${TIPO_CAMPO[f[3]]}</small>` : ""}</td><td><a href="${esc(urlSegura(urlCampo(f)))}" target="_blank" rel="noopener">${esc(textoCampo(f))}</a>${f[4] ? ` · <a href="https://plairsoft.com/campo/${esc(f[4])}" target="_blank" rel="noopener">${L("Partidas en diciembre", "December games")}</a>` : ""}</td></tr>`));
    const notaCampos = () => `<p class="s">${L("Lista hecha con directorios de campos y, cuando la tienen, con la web de cada uno. No está completa. Consultado el", "Compiled from field directories and, where there is one, each field's own website. It isn't complete. Checked on")} <time datetime="${CAMPOS_FECHA}">${fechaLarga(CAMPOS_FECHA)}</time>.</p>`;
    const antesDeIr = (k) => seccion(L("Antes de ir", "Before you go"), `<p>${L("Escribe al campo y confirma que hay partida ese día. Los horarios cambian, algunos solo abren con reserva y los hay que cierran sin borrar su web.", "Message the field and confirm there's a game that day. Opening times change, some only open if you've booked, and a few close down without taking their website offline.")}</p><p>${L("Pregunta también por la edad mínima, el límite de julios de tu tipo de réplica, el alquiler y si las bolas tienen que ser biodegradables. Cada campo lo decide por su cuenta.", "Ask about the minimum age, the joule limit for your type of gun, rentals and whether BBs have to be biodegradable. Each field sets its own rules.")}</p>${((l) => l ? `<div class="lista guia">${l}</div>` : "")((k && NORMAS[k] ? `<a class="fila" href="${href("normas/" + NORMAS[k].slug + "/")}">${icono("Otros accesorios")}<span class="fila-txt"><span class="t">${esc(L(`Normas de airsoft en ${enSitio(k)}`, F`Airsoft laws in ${enSitio(k)}`))}</span><span class="s">${L("Julios, edad y transporte", "Joules, age and transport")}</span></span><span class="chev">›</span></a>` : "") + [G_PRIMERA, G_CUESTA, G_LLEVAR].filter((x) => GUIAS[x]).map(filaGuia).join(""))}`);
    const ldCampos = (nombre, fs) => ({ "@context": "https://schema.org", "@type": "ItemList", name: nombre, numberOfItems: fs.length, itemListElement: fs.map((f, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "SportsActivityLocation", name: f[0], address: lugar(f[1]), ...(f[2][0] !== "@" ? { url: f[2] } : {}) } })) });
    const camposDe = (k) => [...(k === "es" ? Object.values(CAMPOS_ES).flatMap((z) => z.f) : []), ...CAMPOS[k].f];
    const filaDonde = (ruta, t, s) => `<a class="fila" href="${href(ruta)}">${icono("Otros accesorios")}<span class="fila-txt"><span class="t">${esc(t)}</span><span class="s">${esc(s)}</span></span><span class="chev">›</span></a>`;
    const nCampos = (n) => L(`${n} campos`, F`${n} fields`);
    const listaCiudades = (menos) => `<div class="lista guia">${Object.entries(CAMPOS_ES).filter(([s]) => s !== menos).map(([s, z]) => filaDonde("donde-jugar/" + s + "/", lugar(z.nombre), nCampos(z.f.length))).join("")}</div>`;
    const listaPaisesCampos = (ks) => `<div class="lista guia">${porNombre(ks).map((k) => filaDonde(rutaCampos(k), L(...NORMAS[k].nombre), nCampos(camposDe(k).length))).join("")}</div>`;
    function pagDonde() {
      const ks = paisesCampos(); if (!ks.length) return null;
      const h1 = L("Dónde jugar a airsoft", "Where to play airsoft"), total = ks.reduce((n, k) => n + camposDe(k).length, 0);
      const desc = L(`${total} campos de airsoft en ${ks.length} países, con enlace a cada uno. En España, por ciudad: Madrid, Barcelona, Valencia, Sevilla, Málaga y más.`, F`${total} airsoft fields in ${ks.length} countries, with a link to each one: ${[...new Set([...deMiIdioma(CAMPOS), "es", "de"])].slice(0, 6).map((k) => L(...NORMAS[k].nombre)).join(", ")} and more.`);
      const ciudades = seccion(L("España, por ciudad", "Spain, by city"), listaCiudades(), [L("Toda España", "All of Spain"), rutaCampos("es")]); // en español, lo primero
      const otros = (raiz.CAMPOS_OTROS || []).filter((x) => NORMAS[x[0]]).sort((a, b) => L(...NORMAS[a[0]].nombre).localeCompare(L(...NORMAS[b[0]].nombre), LOC));
      return { ruta: "donde-jugar/", indexar: true, titulo: L("Campos de airsoft cerca de ti, por ciudad y país", "Airsoft fields near you, by country and city"), descripcion: desc,
        jsonld: [organizacion(), migasLd([[h1, null]], "donde-jugar/"), { "@context": "https://schema.org", "@type": "ItemList", name: h1, itemListElement: [...Object.entries(CAMPOS_ES).map(([s, z]) => ["donde-jugar/" + s + "/", lugar(z.nombre)]), ...ks.map((k) => [rutaCampos(k), L(...NORMAS[k].nombre)])].map(([r, n], i) => ({ "@type": "ListItem", position: i + 1, url: absoluta(r), name: n })) }],
        html: `${migas([[h1, null]])}<article class="guia-texto"><header class="titular"><h1>${h1}</h1></header><p class="lead">${L(`Hemos reunido ${total} campos de ${ks.length} países. Elige tu ciudad o tu país y verás dónde está cada uno y cómo escribirle.`, F`We've put together ${total} fields in ${ks.length} countries. Pick your city or country to see where each one is and how to contact it.`)}</p>
          ${EN ? enlacesCampos() && `<div class="pie-cats tu-idioma">${enlacesCampos()}</div>` : ciudades}
          ${[["europa", L("Europa", "Europe")], ["america", L("América", "The Americas")], ["resto", L("Oceanía", "Oceania")]].map(([r, t]) => seccion(t, listaPaisesCampos(ks.filter((k) => NORMAS[k].region === r)))).join("")}${EN ? ciudades : ""}
          ${seccion(L("Otros países", "Other countries"), `<p>${L("De estos no tenemos lista propia todavía. El enlace lleva a quien mejor los reúne.", "We don't have our own list for these yet. The link goes to the best source we found.")}</p><ul class="webs">${otros.map((x) => `<li><b>${esc(L(...NORMAS[x[0]].nombre))}: <a href="${esc(urlSegura(x[2]))}" target="_blank" rel="noopener">${esc(x[1])}</a></b><span>${esc(L(...x[3]))}</span></li>`).join("")}</ul>`)}
          ${antesDeIr()}${notaCampos()}</article>` };
    }
    // Página de un país o de una provincia española: mismo esquema, cambian el texto y la lista
    function pagDondeEn(s) {
      const z = paisesCampos().length ? CAMPOS_ES[s] : null, k = z ? "es" : paisesCampos().find((x) => NORMAS[x].slug === s); if (!k) return null;
      const n = NORMAS[k], c = CAMPOS[k], fs = z ? z.f : camposDe(k), sitio = enSitio(z ? s : k), ruta = "donde-jugar/" + s + "/", inicio = [L("Dónde jugar", "Where to play"), "donde-jugar/"];
      const mig = z ? [inicio, [L(...n.nombre), rutaCampos("es")], [lugar(z.nombre), null]] : [inicio, [L(...n.nombre), null]], h1 = L(`Dónde jugar a airsoft en ${sitio}`, F`Where to play airsoft in ${sitio}`), lead = L(...(z || c).lead);
      const cuerpo = z ? seccion(L("Los campos", "The fields"), tablaCampos(z.f) + `<p>${esc(L(...z.nota))}</p>`)
        : k === "es" ? seccion(L("Por ciudad", "By city"), listaCiudades()) + seccion(L("En otras provincias", "In other provinces"), tablaCampos(c.f)) : seccion(L("Los campos", "The fields"), tablaCampos(c.f));
      return { ruta, indexar: true, titulo: L(`Campos de airsoft en ${sitio}: dónde jugar`, F`Airsoft fields in ${sitio}: where to play`), descripcion: lead,
        jsonld: [organizacion(), migasLd(mig, ruta), ldCampos(h1, fs)],
        html: `${migas(mig)}<article class="guia-texto"><header class="titular"><h1>${esc(h1)}</h1></header><p class="lead">${esc(lead)}</p>
          ${cuerpo}
          ${seccion(L("Directorios para buscar más", "Directories to find more"), `<ul>${(z ? CAMPOS.es : c).dir.map(([t, u]) => `<li><a href="${esc(urlSegura(u))}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`)}
          ${antesDeIr(k)}
          ${z ? seccion(L("Otras ciudades", "Other cities"), listaCiudades(s), [L("Toda España", "All of Spain"), rutaCampos("es")]) : ((v) => v.length ? seccion(L("Países cercanos", "Nearby countries"), listaPaisesCampos(v), [L("Ver todos", "See all"), "donde-jugar/"]) : "")((VECINOS[k] || "").split(" ").filter((x) => CAMPOS[x] && NORMAS[x]))}
          ${notaCampos()}</article>` };
    }
    // «¿Merece la pena?» dentro de un ranking: texto propio de la categoría, no solo la rejilla de productos
    const mereceEn = (arr) => { const ps = arr.filter((p) => p.web).slice(0, 6);
      return ps.length ? seccion(L("Qué dicen los jugadores", "What players say"), `<div class="lista guia">${ps.map((p) => `<a class="fila" href="${href("p/" + p.id + "/")}">${icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span><span class="s">${esc(L(...p.web.v))}</span></span><span class="chev">›</span></a>`).join("")}</div>`, [L("Ver todas", "See all"), "merece-la-pena/"]) : ""; };
    function pagMerece() {
      const ps = D.productos.filter((p) => p.web), nombre = L("¿Merece la pena?", "Is it worth it?"), anyo = new Date().getFullYear();
      return { ruta: "merece-la-pena/", indexar: true,
        titulo: L(`¿Qué réplica de airsoft merece la pena? Opiniones y fallos (${anyo})`, F`Which airsoft replicas are worth it? Opinions and problems (${anyo})`),
        descripcion: L(`Lo que dicen los jugadores de ${ps.length} réplicas de airsoft: qué gusta, qué falla y para quién es cada una. Resumen con fuentes, y puedes votar.`, F`What players say about ${ps.length} airsoft replicas: what they like, what fails and who each one is for. Sourced summaries, and you can vote.`),
        jsonld: [migasLd([[nombre, null]], "merece-la-pena/"), { "@context": "https://schema.org", "@type": "ItemList", name: nombre, itemListElement: ps.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluta("p/" + p.id + "/"), name: p.nombre })) }],
        html: `${migas([[nombre, null]])}<header class="titular"><h1>${L("¿Qué réplica de airsoft merece la pena?", "Which airsoft replicas are worth it?")}</h1></header>
          <p class="lead">${L("Hemos leído foros y reviews y resumimos qué gusta y qué falla de cada réplica, con enlace a las fuentes. ¿No estás de acuerdo? Entra y vota.", "We read forums and reviews and sum up what people like and what fails on each replica, with links to the sources. Disagree? Go in and vote.")}</p>
          ${[...new Set(ps.map((p) => p.categoria))].map((c) => seccion(esc(CAT(c)), `<div class="lista guia">${ps.filter((p) => p.categoria === c).map((p) => `<a class="fila" href="${href("p/" + p.id + "/")}">${icono(c)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span><span class="s">${esc(L(...p.web.v))}</span></span><span class="chev">›</span></a>`).join("")}</div>`)).join("")}
          ${((l) => l ? seccion(L("Comparativas", "Comparisons"), l) : "")(listaVs(() => true))}` };
    }

    function pagProducto(id) {
      const p = D.porId[id]; if (!p) return null;
      const n = p.opiniones.length;
      // Horizontal = reviews completas; vertical (Shorts, TikTok, Instagram) = otro contenido con el producto (partidas, sonido, trucos…)
      const largos = p.reviews.filter((v) => pesoVideo(v) === 0 || pesoVideo(v) === 4), cortos = p.reviews.filter((v) => pesoVideo(v) === 1 || pesoVideo(v) === 2);
      const dist = [5, 4, 3, 2, 1].map((s) => [s, p.opiniones.filter((o) => Math.round(+o.estrellas) === s).length]);
      const utiles = p.opiniones.filter((o) => +o.utilidad);
      const utilidad = utiles.length ? utiles.reduce((a, o) => a + +o.utilidad, 0) / utiles.length : 0;
      const grupos = compatibles(p);
      const num = (t) => parseFloat(String(t.precio || "").replace(/[^\d,.]/g, "").replace(",", ".")) || 1e9;
      const tiendas = [...globalesDe(p), ...p.tiendas.slice().sort((a, b) => num(a) - num(b))];
      const listaCompat = Object.values(grupos).flatMap((m) => [...m.values()].map((x) => x.o.nombre)).slice(0, 6);
      const prosTop = p.opiniones.map((o) => o.pros).filter(Boolean).slice(-2);
      const mig = [[CAT(p.categoria), "c/" + p.catSlug + "/"], ...(p.sistema ? [[V(p.sistema), "c/" + p.catSlug + "/" + slug(p.sistema) + "/"]] : []), [p.nombre, null]];
      const plats = p.plataformas.map(PLATN).join(", ");
      const w = p.web, tw = (x) => L(x[0], x[1]);
      const confTxt = p.conf.length ? L(`Al menos dos webs distintas confirman que es compatible con: ${p.conf.slice(0, 8).map(nombreConf).join(", ")}.`, F`At least two different sites confirm it fits: ${p.conf.slice(0, 8).map(nombreConf).join(", ")}.`)
        + (p.noVale.length ? L(" No vale: ", " Doesn't fit: ") + p.noVale.map((x) => tw(x[0])).join(" ") : "") : "";
      const pregWeb = w ? [
        [L(`¿Merece la pena ${p.nombre}?`, F`Is the ${p.nombre} worth it?`), tw(w.v)],
        [L(`¿Qué fallos o pegas tiene ${p.nombre}?`, F`What problems does the ${p.nombre} have?`), w.no.map(tw).join(" ")],
        [L(`¿Para quién es ${p.nombre}?`, F`Who is the ${p.nombre} for?`), tw(w.para)]
      ] : [];
      const preguntas = EN ? [
        [L("", F`What do players think of the ${p.nombre}?`), n ? L("", F`It averages ${p.media.toFixed(1)} out of 5 from ${cuantos(n, "", "rating")}.`) + (prosTop.length ? " " + L("", "Most liked") + ": " + prosTop.join("; ") + "." : "") : ""],
        [L("", F`What is the ${p.nombre} compatible with?`), confTxt || listaCompat.length ? confTxt || L("", F`Based on its platform (${plats}), it works with ${listaCompat.join(", ")}, among others. Always check sizes and versions.`) : ""],
        ...(p.piezasTop.length ? [[L("", F`What are the best upgrades for the ${p.nombre}?`), L("", F`According to ${cuantos(p.builds.length, "", "community build")}, the parts that work best are: ${p.piezasTop.slice(0, 5).map((x) => D.porId[x.id].nombre + " (" + cuantos(x.n, "build", "build") + ")").join(", ")}.`)]] : []),
        ...(tiendas.length ? [[L("", F`Where to buy the ${p.nombre}?`), L("", F`You can find it at ${tiendas.map((t) => t.nombre + (t.codigo ? " (" + (IDI === "de" ? "Code" : L("", "Code").toLowerCase()) + " " + t.codigo + ")" : "")).join(", ")}.`)]] : []),
        ...(p.ficha && (p.ficha.fps || p.ficha.julios) ? [[L("", F`How powerful is the ${p.nombre}?`), L("", F`Reference figure: ${filasFicha(p.ficha)[0][1]}. It can vary by version and country.`)]] : []),
        ...(p.sistema && SIS[p.sistema] ? [[L("", F`What system does the ${p.nombre} use?`), L("", F`It's ${SIS[p.sistema]}.`)]] : [])
      ] : [
        [`¿Qué opinan los jugadores de ${p.nombre}?`, n ? `Tiene una media de ${p.media.toFixed(1)} sobre 5 con ${plural(n, "opinión", "opiniones")}.${prosTop.length ? " Lo más valorado: " + prosTop.join("; ") + "." : ""}` : ""],
        [`¿Con qué es compatible ${p.nombre}?`, confTxt || listaCompat.length ? confTxt || `Según su plataforma (${plats}), es compatible con ${listaCompat.join(", ")}, entre otros. Comprueba siempre medidas y versiones.` : ""],
        ...(p.guias.some((g) => g.tipo === "fallo") ? [[`¿Qué fallos tiene ${p.nombre} y cómo se arreglan?`, p.guias.filter((g) => g.tipo === "fallo").slice(0, 3).map((g) => g.titulo + (g.solucion ? ": " + g.solucion.slice(0, 160) : "")).join(" · ")]] : []),
        ...(p.piezasTop.length ? [[`¿Qué mejoras le van bien a ${p.nombre}?`, `Según ${plural(p.builds.length, "build")} de la comunidad, las piezas que mejor funcionan son: ${p.piezasTop.slice(0, 5).map((x) => D.porId[x.id].nombre + " (" + plural(x.n, "build") + ")").join(", ")}.`]] : []),
        ...(tiendas.length ? [[`¿Dónde comprar ${p.nombre}?`, `Puedes buscarla en ${tiendas.map((t) => t.nombre + (t.codigo ? " (código " + t.codigo + ")" : "")).join(", ")}.`]] : []),
        ...(p.ficha && (p.ficha.fps || p.ficha.julios) ? [[`¿Cuántos FPS tiene ${p.nombre}?`, `Dato de referencia: ${filasFicha(p.ficha)[0][1]}. Puede variar según la versión y el país.`]] : []),
        ...(p.sistema && SISTEMAS[p.sistema] ? [[`¿Qué sistema usa ${p.nombre}?`, `Es ${SISTEMAS[p.sistema]}.`]] : [])
      ];
      const desc = (EN
        ? `${p.nombre}: ${n ? `${p.media.toFixed(1)}★ (${cuantos(n, "", "rating")}), ` : ""}${p.reviews.length ? cuantos(p.reviews.length, "", "video review") + ", " : "review, "}${L("", "ratings, where to buy and compatible parts")}. ${p.descripcion}`
        : `${p.nombre}: ${n ? `${p.media.toFixed(1)}★ con ${plural(n, "opinión", "opiniones")}, ` : ""}${p.reviews.length ? plural(p.reviews.length, "review") + " en vídeo, " : "review, "}opiniones, dónde comprar y piezas compatibles. ${p.descripcion}`).replace(/\s+/g, " ");
      const descFin = w ? L(`¿Merece la pena ${p.nombre}? `, F`Is the ${p.nombre} worth it? `) + tw(w.v) : desc;
      const descCorta = descFin.length <= 158 ? descFin : descFin.slice(0, 157).replace(/[\s,.;:·–-]+[^\s]*$/, "") + "…";

      const ld = { "@context": "https://schema.org", "@type": "Product", name: p.nombre, brand: { "@type": "Brand", name: p.marca },
        category: "Airsoft > " + CAT(p.categoria), description: p.descripcion || p.nombre, url: absoluta("p/" + p.id + "/") };
      if (p.foto && urlSegura(p.foto)) ld.image = p.foto;
      const tec = filasFicha(p.ficha);
      if (tec.length) ld.additionalProperty = tec.map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: v }));
      if (p.ficha && p.ficha.peso) ld.weight = { "@type": "QuantitativeValue", value: p.ficha.peso, unitCode: "GRM" };
      if (n) {
        ld.aggregateRating = { "@type": "AggregateRating", ratingValue: +p.media.toFixed(2), reviewCount: n, bestRating: 5, worstRating: 1 };
        ld.review = p.opiniones.slice(-5).map((o) => ({ "@type": "Review", author: { "@type": "Person", name: o.nombre || L("Anónimo", "Anonymous") },
          reviewRating: { "@type": "Rating", ratingValue: +o.estrellas, bestRating: 5 }, reviewBody: [o.pros && L("A favor: ", "Pros: ") + o.pros, o.contras && L("En contra: ", "Cons: ") + o.contras, o.texto].filter(Boolean).join(". ") || undefined,
          ...(o.fecha ? { datePublished: String(o.fecha).slice(0, 10) } : {}) }));
      }
      const precios = p.tiendas.filter((t) => t.precio && /\d/.test(t.precio));
      if (precios.length) ld.offers = precios.map((t) => ({ "@type": "Offer", url: t.url, priceCurrency: "EUR", price: String(t.precio).replace(/[^\d.,]/g, "").replace(",", "."), seller: { "@type": "Organization", name: t.nombre } }));
      const videosLd = p.reviews.map((v) => ({ v, i: video(v.url) })).filter((x) => x.i.yt && fechaIso(x.v.fecha)).map(({ v, i }) => ({ "@context": "https://schema.org", "@type": "VideoObject",
        name: "Review " + p.nombre + (v.autor ? " · " + v.autor : ""), description: L("Review en vídeo de ", "Video review of ") + p.nombre, thumbnailUrl: "https://i.ytimg.com/vi/" + i.yt + "/hqdefault.jpg",
        uploadDate: fechaIso(v.fecha), embedUrl: "https://www.youtube.com/embed/" + i.yt, // sin contentUrl: Google pide ahí el archivo de vídeo, no la página de YouTube
        ...(canalDe(v.autor) ? { author: { "@type": "Person", name: v.autor, url: canalDe(v.autor) } } : {}) }));

      const dep = DEPORTE[IDI] || "airsoft"; // casi todo el mundo busca el modelo con «airsoft» detrás: «glock 17 airsoft»
      const nomBusca = new RegExp("airsoft|\\b" + dep + "\\b", "i").test(p.nombre) || p.nombre.length > 34 ? p.nombre : p.nombre + " " + dep;
      const preguntasLd = [...pregWeb, ...preguntas].filter(([, a]) => a);
      return {
        ruta: "p/" + p.id + "/", indexar: indexarFicha(p),
        titulo: w ? L(`${nomBusca}: opiniones, fallos y si merece la pena`, F`${nomBusca} review: pros, problems and is it worth it?`)
          : L(`${nomBusca}: review, opiniones y compatibles | ${nombreWeb}`, F`${nomBusca}: review, ratings and compatible parts | ${nombreWeb}`),
        descripcion: descCorta, imagen: p.foto && urlSegura(p.foto) ? p.foto : (videosFuera(p).map((v) => video(v.url).yt).filter(Boolean).map((y) => "https://i.ytimg.com/vi/" + y + "/hqdefault.jpg")[0] || ""),
        jsonld: [...(ld.aggregateRating || ld.offers ? [ld] : []), migasLd(mig, "p/" + p.id + "/"), ...(preguntasLd.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: preguntasLd.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : []), ...videosLd],
        html: `${migas(mig)}
          <header class="app-cab">${p.foto && urlSegura(p.foto) ? `<img class="foto-prod" src="${esc(p.foto)}" alt="${esc(p.nombre)}" width="160" height="160" loading="eager" referrerpolicy="no-referrer">` : icono(p.categoria, "xxl")}
            <div class="app-info"><h1>${esc(p.nombre)}</h1><p class="s">${L("Review, opiniones y compatibles", "Review, ratings and compatible parts")} · ${esc(CAT(p.categoria))}</p>
              <div class="acciones"><a class="pill grande" href="#reviews">${L("Ver reviews", "Watch reviews")}</a>
              <a class="pill grande gris" href="#opinar">${L("Opinar", "Rate it")}</a>
              <button class="pill grande gris btn-comparar" type="button" data-comparar="${esc(p.id)}">${L("Comparar", "Compare")}</button>${p.comunidad ? `<span class="s">${L("Añadido por la comunidad", "Added by the community")}</span>` : ""}</div></div></header>
          ${p.id.includes("-vs-") ? "" : bloqueVoto(GUSTA + p.id, [["me-gusta", L("👍 Sí", "👍 Yes")], ["no-me-gusta", L("👎 No", "👎 No")]], L("¿Te gusta?", "Do you like it?"))}
          <div class="tira">
            <div><span class="k">${n ? cuantos(n, "valoración", "rating", "valoraciones") : L("Valoraciones", "Ratings")}</span><b>${n ? p.media.toFixed(1) : "–"}</b><span class="estrellas">${estrellas(p.media)}</span></div>
            ${p.sistema ? `<a href="${href("c/" + p.catSlug + "/" + slug(p.sistema) + "/")}"><span class="k">${L("Sistema", "System")}</span><b>${esc(V(p.sistema))}</b><span>${L("Ver ranking", "See ranking")}</span></a>` : ""}
            <a href="${href("marca/" + slug(p.marca) + "/")}"><span class="k">${L("Marca", "Brand")}</span><b class="peq">${esc(V(p.marca))}</b><span>${L("Ver más", "See more")}</span></a>
            ${p.ficha && p.ficha.fps ? `<div><span class="k">${L("Potencia", "Power")}</span><b>${esc(Array.isArray(p.ficha.fps) ? p.ficha.fps[1] : p.ficha.fps)}</b><span>FPS</span></div>` : ""}
            <a href="#reviews"><span class="k">Reviews</span><b>${largos.length}</b><span>${L("en vídeo", "on video")}</span></a>
            ${cortos.length ? `<a href="#cortos"><span class="k">${L("Cortos", "Shorts")}</span><b>${cortos.length}</b><span>${L("vídeos", "videos")}</span></a>` : ""}
            ${p.builds.length ? `<a href="#builds"><span class="k">Builds</span><b>${p.builds.length}</b><span>${L("de la comunidad", "by players")}</span></a>` : ""}
            ${utilidad ? `<div><span class="k">${L("Utilidad", "Usefulness")}</span><b>${utilidad.toFixed(1)}</b><span>${L("de 5", "of 5")}</span></div>` : ""}
          </div>
          ${p.descripcion ? conOriginal(p, (x) => `<p class="lead">${esc(x.descripcion)}</p>`) : ""}
          ${bloqueWeb(p)}

          ${seccion("<span id=\"reviews\"></span>" + L("Reviews en vídeo", "Video reviews"), `${largos.length ? `${chipsTipo(largos.map((v) => v.tipo || "review"), TIPO_VIDEO_TXT)}<div class="videos filtrable">${largos.slice().sort(ordenVideos).map((v) => htmlVideo(v, p)).join("")}</div>` : `<p class="vacio-peq">${L("Todavía no hay reviews completas de este producto. ¿Has hecho una?", "No full reviews of this product yet. Have you made one?")}</p>`}
            <details class="hoja"><summary>${L("Añadir un vídeo", "Add a video")}</summary>${formReview(p)}</details>`)}

          ${cortos.length ? seccion("<span id=\"cortos\"></span>" + L("Vídeos cortos", "Short videos"), `<p class="nota">${L(`Partidas, sonido, trucos y más con ${esc(p.nombre)} en Shorts, TikTok e Instagram.`, F`Gameplay, sound, tips and more with the ${esc(p.nombre)} on Shorts, TikTok and Instagram.`)}</p>
            <div class="videos">${cortos.slice().sort(ordenVideos).map((v) => htmlVideo(v, p)).join("")}</div>`) : ""}

          ${seccion("<span id=\"opiniones\"></span>" + L("Valoraciones y reseñas", "Ratings and reviews"), `<div class="valoracion"><div class="gordo"><b>${n ? p.media.toFixed(1) : "–"}</b><span>${L("de 5", "of 5")}</span></div>
              <div class="barras">${dist.map(([s, c]) => `<div class="barra"><span>${"★".repeat(s)}</span><div><i style="width:${n ? (c / n) * 100 : 0}%"></i></div></div>`).join("")}<span class="s">${n ? cuantos(n, "valoración", "rating", "valoraciones") : L("Sin valoraciones todavía", "No ratings yet")}</span></div></div>
            ${n ? `<div class="carrusel resenas">${p.opiniones.slice().reverse().map(htmlOpinion).join("")}</div>` : ""}
            <details class="hoja" id="opinar" ${n ? "" : "open"}><summary>${L("Escribir una reseña", "Write a review")}</summary>${formOpinion(p)}</details>`)}

          ${esReplica(p) || p.guias.length ? seccion("<span id=\"arreglos\"></span>" + L("Fallos, arreglos y modificaciones", "Issues, fixes and mods"), `
            <p class="nota">${L("Problemas conocidos y cómo se solucionan, mejoras y despieces, con el vídeo y las referencias de las piezas usadas.", "Known issues and how to fix them, upgrades and teardowns, with the video and the part numbers used.")}</p>
            ${p.guias.length ? `${chipsTipo(p.guias.map((g) => g.tipo), TIPO_GUIA_TXT)}<div class="guias filtrable">${p.guias.slice(0, 30).map((g) => htmlGuia(g, p)).join("")}</div>`
              : `<p class="vacio-peq">${L("Aún no hay nada. ¿Le has arreglado o cambiado algo? Cuéntalo y ayudarás a otros.", "Nothing yet. Fixed or changed something on it? Share it and help others.")}</p>`}
            <details class="hoja"><summary>${L("Compartir un arreglo o una modificación", "Share a fix or a mod")}</summary>${formGuia(p)}</details>`) : ""}

          ${esReplica(p) || p.builds.length ? seccion("<span id=\"builds\"></span>" + L("Builds de la comunidad", "Community builds"), `
            ${p.piezasTop.length ? `<h3 class="sub">${L("Piezas que más funcionan", "Parts that work best")}</h3><div class="lista">${p.piezasTop.slice(0, 8).map(({ id, n }) => { const o = D.porId[id];
              return `<a class="fila" href="${href("p/" + o.id + "/")}">${icono(o.categoria)}<span class="fila-txt"><span class="t">${esc(o.nombre)}</span><span class="s">${esc(CAT(o.categoria))}</span></span><span class="cuenta">${cuantos(n, "build", "build")}</span></a>`; }).join("")}</div>` : ""}
            ${p.builds.length ? `<div class="builds">${p.builds.slice(0, 20).map((b) => htmlBuild(b, p)).join("")}</div>` : `<p class="vacio-peq">${L("Aún no hay builds de esta réplica. ¿Cómo la tienes montada tú?", "No builds for this replica yet. How is yours set up?")}</p>`}
            <details class="hoja"><summary>${L("Compartir mi build", "Share my build")}</summary>${formBuild(p)}</details>`) : ""}

          ${seccion(L("Compatible con ", "Compatible with ") + esc(p.nombre), `${bloqueConf(p)}${((ts) => ts.length ? `<h3 class="sub">${L("Qué vale con qué", "What fits what")}</h3>${listaTemas(ts)}` : "")(temasDe(p))}${p.refs.length ? `<h3 class="sub">${L("Piezas con referencia", "Parts with reference")}</h3>
            <div class="lista refs">${p.refs.slice().sort((x, y) => y.verificado - x.verificado).map(htmlRef).join("")}</div>` : ""}
            ${Object.keys(grupos).length ? Object.entries(grupos).map(([cat, m]) => `<h3 class="sub">${icono(cat, "s")} ${esc(CAT(cat))}</h3>${carrusel([...m.values()].slice(0, 12).map((x) => x.o))}`).join("") : `<p class="vacio-peq">${L("Aún no hay piezas compatibles registradas.", "No compatible parts listed yet.")}</p>`}
            <details class="hoja"><summary>${L("Proponer una pieza compatible", "Suggest a compatible part")}</summary>${formCompat(p)}</details>`)}

          ${((g) => g ? seccion(L("Guías útiles", "Useful guides"), g) : "")(listaGuias(guiasDe(p.categoria, p.sistema, p.id)))}
          ${parecidos(p).length ? seccion(L("Alternativas", "Alternatives"), carrusel(parecidos(p))) : ""}
          ${((l) => l ? seccion(L("Comparativas", "Comparisons"), l, [L("Ver todas", "See all"), "comparar/"]) : "")(listaVs((ps) => ps.includes(p)))}

          ${seccion(L("Información", "Details"), `<dl class="lista info">
            <div><dt>${L("Marca", "Brand")}</dt><dd><a href="${href("marca/" + slug(p.marca) + "/")}">${esc(V(p.marca))}</a></dd></div>
            <div><dt>${L("Modelo", "Model")}</dt><dd>${esc(p.modelo)}</dd></div>
            <div><dt>${L("Categoría", "Category")}</dt><dd><a href="${href("c/" + p.catSlug + "/")}">${esc(CAT(p.categoria))}</a></dd></div>
            ${p.sistema ? `<div><dt>${L("Sistema", "System")}</dt><dd>${esc(V(p.sistema))}</dd></div>` : ""}
            <div><dt>Material</dt><dd>${p.material ? valores(p.material).map((m) => `<a href="${href("")}?material=${slug(m)}">${esc(V(m))}</a>`).join(", ") : `<a href="${href("anadir/")}?completar=${esc(p.id)}" class="s">${L("Añadir dato", "Add info")}</a>`}</dd></div>
            <div><dt>Color</dt><dd>${p.color ? valores(p.color).map((c) => `<a href="${href("")}?color=${slug(c)}">${esc(V(c))}</a>`).join(", ") : `<a href="${href("anadir/")}?completar=${esc(p.id)}" class="s">${L("Añadir dato", "Add info")}</a>`}</dd></div>
            ${tec.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
            ${p.plataformas.length ? `<div><dt>${L("Plataforma", "Platform")}</dt><dd>${p.plataformas.map((x) => `<a href="${href("compatibles/" + x + "/")}">${esc(PLATN(x))}</a>`).join("<br>")}</dd></div>` : ""}
          </dl><p class="nota">${tec.length ? L("Ficha técnica de referencia: puede variar según la versión y el país. ", "Reference specs: may vary by version and country. ") : ""}${L("Compatibilidades orientativas: comprueba medidas y versiones antes de comprar.", "Compatibility is a guide only: check sizes and versions before buying.")}</p>`)}
          <section class="sec donde"><div class="sec-cab"><h2>${L("Dónde encontrarlo", "Where to find it")}</h2></div>
            <p class="discreto">${tiendas.length ? "" : L("Aún no hay tiendas para este producto.", "No shops listed for this product yet.")}${tiendas.map((t) => `${urlSegura(t.url) ? `<a href="${esc(t.url)}" target="_blank" rel="noopener sponsored">${esc(t.nombre)}</a>` : esc(t.nombre)}${t.precio ? ` (${esc(t.precio)}${t.agotado ? " · " + L("agotado ahora", "out of stock") : ""})` : ""}${t.codigo ? ` · ${L("código", "code")} <span class="codigo">${esc(t.codigo)}</span>` : ""}`).join(" · ")}</p>
            <details class="hoja"><summary>${L("Añadir tienda o código", "Add a shop or code")}</summary>${formTienda(p)}</details></section>
          ${faq(preguntas)}`
      };
    }

    function pagAnadir() {
      const sis = sistemasDe(D.productos);
      return { ruta: "anadir/", indexar: true, titulo: L(`Añadir un producto al catálogo · ${nombreWeb}`, F`Add a product to the catalogue · ${nombreWeb}`),
        descripcion: L("Añade una réplica, pieza, adaptador o equipo de airsoft al catálogo sin registrarte. Fabricantes y vendedores pequeños también pueden subir sus productos.", "Add an airsoft replica, part, adapter or piece of gear to the catalogue without signing up. Makers and small sellers can list their products too."),
        html: `<header class="titular"><p class="sobre">${L("Sin registro", "No sign-up")}</p><h1>${L("Añadir un producto", "Add a product")}</h1></header>
        <p class="lead">${L("Réplicas, piezas, adaptadores, ropa… lo que sea. Si eres fabricante o vendedor pequeño, pon el enlace a tu web y saldrá en «Dónde comprar». No hace falta registrarse.", "Replicas, parts, adapters, clothing… anything. If you're a maker or small seller, add your shop link and it will show under \"Where to find it\". No sign-up needed.")}</p>
        <form class="formulario hoja abierta" data-tipo="productos">
          <div class="dos"><label>${L("Marca", "Brand")} <input name="marca" required maxlength="60" list="lista-marcas" autocomplete="off" style="text-transform:uppercase"><datalist id="lista-marcas">${Object.values(D.marcas).map((m) => `<option value="${esc(m.nombre)}">`).join("")}</datalist></label><label>${L("Modelo", "Model")} <input name="modelo" required maxlength="100"></label></div>
          <div class="dos"><label>${L("Categoría", "Category")} <select name="categoria">${D.categorias.map((c) => `<option value="${esc(c)}">${esc(CAT(c))}</option>`).join("")}</select></label>
          <label>${L("Sistema", "System")} <input name="sistema" list="lista-sistemas" maxlength="30" placeholder="${L("AEG, GBB, HPA, Muelle…", "AEG, GBB, HPA, Spring…")}"><datalist id="lista-sistemas">${sis.map((s) => `<option value="${esc(s)}">`).join("")}</datalist></label></div>
          <fieldset class="plats"><legend>${L("¿Con qué es compatible?", "What is it compatible with?")}</legend>
            ${Object.keys(PLAT).map((k) => `<label><input type="checkbox" name="plataformas" value="${esc(k)}"> ${esc(PLATN(k))}</label>`).join("")}</fieldset>
          <div class="dos"><label>Material <input name="material" list="lista-materiales" maxlength="60" placeholder="${L("Metal, polímero, acero, madera…", "Metal, polymer, steel, wood…")}"><datalist id="lista-materiales">${[...new Set(D.productos.flatMap((p) => valores(p.material)))].concat(["Metal", "Aluminio", "Polímero", "Nylon", "Madera", "Cordura"]).filter((v, i, a) => a.indexOf(v) === i).map((v) => `<option value="${esc(v)}">`).join("")}</datalist></label>
          <label>Color <input name="color" list="lista-colores" maxlength="60" placeholder="${L("Negro, tan, OD, Multicam…", "Black, tan, OD, Multicam…")}"><datalist id="lista-colores">${["Negro", "Tan", "Coyote", "Verde OD", "Gris", "Multicam", "Multicam Black", "Madera", "Rojo"].map((v) => `<option value="${esc(v)}">`).join("")}</datalist></label></div>
          <label>${L("Descripción", "Description")} <textarea name="descripcion" maxlength="1000"></textarea></label>
          <div class="dos"><label>${L("Tienda o vendedor", "Shop or seller")} <input name="vendedor" maxlength="80" placeholder="${L("Opcional", "Optional")}"></label>
          <label>${L("Enlace de compra", "Shop link")} <input name="enlace_compra" type="url" placeholder="https://"></label></div>
          <div class="dos"><label>${L("Precio aproximado", "Approximate price")} <input name="precio" maxlength="20" placeholder="${L("Ej.: 49,90 €", "E.g. €49.90")}"></label>
          <label>${L("Enlace a una review", "Link to a review")} <input name="review" type="url" placeholder="YouTube, TikTok, Instagram…"></label></div>
          ${antiBots()}${pieForm}</form>` };
    }

    function pagOfertas() {
      const filas = [];
      (CFG.tiendasGlobales || []).concat(D.ofertasGenerales).forEach((t) => filas.push({ t }));
      D.productos.forEach((p) => p.tiendas.filter((t) => (t.codigo || t.nota) && !t.az).forEach((t) => filas.push({ t, p }))); // AirsoftZone ya sale arriba (código para toda la tienda)
      const anyo = new Date().getFullYear();
      return { ruta: "ofertas/", indexar: true,
        titulo: L(`Códigos de descuento y ofertas de airsoft (${anyo}) | ${nombreWeb}`, F`Airsoft discount codes and deals (${anyo}) | ${nombreWeb}`),
        descripcion: L(`Códigos de descuento de tiendas de airsoft, promociones y precios más baratos encontrados por la comunidad. Actualizado ${anyo}.`, F`Airsoft shop discount codes, promotions and cheaper prices found by the community. Updated ${anyo}.`),
        html: `<header class="titular"><p class="sobre">${L("Ofertas", "Deals")}</p><h1>${L("Códigos de descuento de airsoft", "Airsoft discount codes")}</h1></header>
          <p class="lead">${L("Códigos y promociones que comparten tiendas y jugadores. Las ofertas caducadas desaparecen solas.", "Codes and promotions shared by shops and players. Expired deals disappear automatically.")}</p>
          <div class="lista">${filas.map(({ t, p }) => `<div class="fila tienda">${p ? icono(p.categoria) : `<span class="ico" style="--c:#FF6B00"><svg viewBox="0 0 24 24"><path d="M3 4h8l10 10-7 7L4 11zm4 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg></span>`}<span class="fila-txt"><span class="t">${esc(t.nombre)}${t.precio ? ` · ${esc(t.precio)}` : ""}</span>${p ? `<a class="s" href="${href("p/" + p.id + "/")}">${esc(p.nombre)}</a>` : ""}${htmlCodigo(t)}</span>
            ${urlSegura(t.url) ? `<a class="pill" href="${esc(t.url)}" target="_blank" rel="noopener sponsored">${L("Ir", "Go")}</a>` : ""}</div>`).join("")}</div>
          ${seccion(L("¿Conoces un código o una oferta?", "Know a code or a deal?"), `<div class="hoja abierta">${formTienda(null)}</div>`)}` };
    }

    function pagColabora() {
      const bloque = (t, txt, cta, r) => `<a class="bloque" href="${href(r)}"><b>${t}</b><span>${txt}</span><span class="pill">${cta}</span></a>`;
      return { ruta: "colabora/", indexar: true, titulo: L(`Sube tu review, tu producto o tu tienda · ${nombreWeb}`, F`List your review, product or shop · ${nombreWeb}`),
        descripcion: L("Creadores, marcas, tiendas y jugadores: sube tus reviews de airsoft, tus productos o los enlaces de tu tienda gratis y sin registrarte para ganar visitas.", "Creators, brands, shops and players: add your airsoft reviews, products or shop links for free, no sign-up, and get more visits."),
        html: `<header class="titular"><p class="sobre">${L("Colabora", "Contribute")}</p><h1>${L("Gana visitas subiendo lo tuyo", "Get more visits by listing yours")}</h1></header>
        <p class="lead">${L("Este catálogo lo consultan jugadores que están a punto de comprar. Todo es gratis y sin registro: rellenas un formulario y, tras una revisión rápida, sale publicado.", "Players about to buy check this catalogue. Everything is free with no sign-up: fill in a form and it goes live after a quick review.")}</p>
        <div class="bloques">
          ${bloque(L("Creadores de contenido", "Content creators"), L("Enlaza tus reviews de YouTube, Shorts, TikTok o Instagram en la ficha del producto. Tu vídeo sale incrustado con tu nombre o canal, delante de gente que busca justo eso.", "Link your YouTube, Shorts, TikTok or Instagram reviews on the product page. Your video is embedded with your name or channel, in front of people looking for exactly that."), L("Buscar un producto", "Find a product"), "")}
          ${bloque(L("Marcas y fabricantes", "Brands and makers"), L("Da de alta tus réplicas, piezas o adaptadores (también los de nicho: adaptadores HPA, hop-ups, piezas impresas…), indica con qué son compatibles y enlaza tus vídeos oficiales.", "List your replicas, parts or adapters (niche ones too: HPA adapters, hop-ups, 3D-printed parts…), say what they fit and link your official videos."), L("Añadir producto", "Add a product"), "anadir/")}
          ${bloque(L("Tiendas", "Shops"), L("Añade el enlace de tu tienda en «Dónde comprar» de cada ficha, con tu precio, tus promociones y tus códigos de descuento. También salen en la página de ofertas.", "Add your shop link under \"Where to find it\" on each product, with your price, promotions and discount codes. They also show on the deals page."), L("Ver ofertas y códigos", "See deals and codes"), "ofertas/")}
          ${bloque(L("Jugadores", "Players"), L("Puntúa lo que usas, di sus puntos fuertes y flojos y avisa de qué piezas encajan. Así el ranking «según la comunidad» es de verdad.", "Rate what you use, share its pros and cons and tell others which parts fit. That's what makes the community ranking real."), L("Ver lo mejor valorado", "See top rated"), "")}
        </div>` };
    }

    // Nivel del jugador: la Hoja guarda el nombre en español (antes, el del idioma de la página) y se enseña en el del visitante
    const NIVELES = [["Empezando", "Beginner", L("Empezando", "Beginner")], ["Jugador habitual", "Regular player", L("Jugador habitual", "Regular player")], ["Veterano", "Veteran", L("Veterano", "Veteran")], ["Técnico / tienda", "Tech / shop", L("Técnico / tienda", "Tech / shop")]];
    const nivelTxt = (n) => (NIVELES.find((x) => x.includes(n)) || [0, 0, n])[2];
    // Texto traducido con su aviso y el original a un clic (el botón lo mueve app.js). f(x) pinta los textos de x
    const conOriginal = (x, f) => !x.orig ? f(x) : `<div class="traducido"><div>${f(x)}</div><div hidden>${f({ ...x, ...x.orig })}</div>
        <p class="s"><span>${L("Traducido automáticamente", "Automatically translated")} · </span><button type="button" class="ver-original" data-otro="${L("Ver traducción", "See translation")}">${L("Ver original", "See original")}</button></p></div>`;

    function htmlOpinion(o) {
      return `<article class="resena"><div class="resena-cab"><span class="estrellas">${estrellas(+o.estrellas)}</span><span class="s">${o.fecha ? esc(String(o.fecha).slice(0, 10)) : ""}</span></div>
        <b>${esc(o.nombre || L("Anónimo", "Anonymous"))}</b>${o.nivel ? ` <span class="s">· ${esc(nivelTxt(o.nivel))}</span>` : ""}
        ${conOriginal(o, (x) => `${x.pros ? `<p class="pros"><span>+</span> ${esc(x.pros)}</p>` : ""}${x.contras ? `<p class="contras"><span>−</span> ${esc(x.contras)}</p>` : ""}${x.texto ? `<p>${esc(x.texto)}</p>` : ""}`)}
        ${+o.utilidad ? `<p class="s">${L("Utilidad en partida", "Usefulness in game")}: ${esc(o.utilidad)}/5</p>` : ""}</article>`;
    }

    const ENCAJE_TXT = { directo: L("Entra directa", "Drop-in"), ajustes: L("Con ajustes", "Needs fitting"), adaptador: L("Con adaptador", "Needs adapter") };
    function htmlRef(r) {
      const o = r.id ? D.porId[r.id] : null;
      const nombre = o ? o.nombre : ((r.marca && r.marca !== "VARIOS" ? V(r.marca) + " " : "") + r.nombre);
      const titulo = o ? `<a class="t" href="${href("p/" + o.id + "/")}">${esc(nombre)}</a>` : `<span class="t">${esc(nombre)}</span>`;
      return `<div class="fila ref">${o ? icono(o.categoria) : icono("Otros accesorios")}<span class="fila-txt">${titulo}
        <span class="s">${r.referencia ? `${L("Ref.", "Ref.")} <span class="codigo">${esc(r.referencia)}</span>` : ""}${r.encaje ? ` · ${esc(ENCAJE_TXT[r.encaje])}` : ""}${r.nota && !r.orig ? ` · ${esc(r.nota)}` : ""}</span>${r.orig ? conOriginal(r, (x) => `<p class="s">${esc(x.nota)}</p>`) : ""}</span>
        ${r.verificado ? `<span class="sello" title="${L("Comprobado por el equipo de " + nombreWeb, F`Checked by the ${nombreWeb} team`)}">✓ ${L("Comprobado", "Checked")}</span>` : `<span class="s">${L("Comunidad", "Community")}</span>`}</div>`;
    }
    const TIPO_VIDEO_TXT = { review: "Review", prueba: L("Prueba de tiro", "Shooting test"), despiece: L("Despiece", "Teardown"), modificacion: L("Modificación", "Mod"), partida: L("Partida", "Gameplay") };
    const TIPO_GUIA_TXT = { fallo: L("Fallo y solución", "Issue and fix"), modificacion: L("Modificación", "Mod"), mantenimiento: L("Mantenimiento", "Maintenance") };
    // Chips para filtrar por tipo (solo si hay más de un tipo); el filtrado lo hace app.js
    const chipsTipo = (tipos, txt) => { const n = {}; tipos.forEach((t) => n[t] = (n[t] || 0) + 1); const ks = Object.keys(n);
      return ks.length < 2 ? "" : `<div class="chips-tipo" role="tablist"><button type="button" class="on" data-filtro="">${L("Todo", "All")} <span>${tipos.length}</span></button>${ks.map((k) => `<button type="button" data-filtro="${esc(k)}">${esc(txt[k] || k)} <span>${n[k]}</span></button>`).join("")}</div>`; };
    function htmlGuia(g, p) {
      const ps = g.piezas.map((id) => D.porId[id]).filter(Boolean);
      const sub = [g.autor && L("por ", "by ") + g.autor, g.fecha && String(g.fecha).slice(0, 10)].filter(Boolean).map(esc).join(" · ");
      return `<article class="build guia" data-t="${esc(g.tipo)}" id="arreglo-${esc(g.id)}">
        <div class="build-cab"><div><span class="tipo-g ${esc(g.tipo)}">${esc(TIPO_GUIA_TXT[g.tipo])}</span><b>${esc(g.titulo)}</b>${sub ? `<span class="s">${sub}</span>` : ""}</div></div>
        ${conOriginal(g, (x) => `${g.orig && g.orig.titulo && x !== g ? `<p class="build-nota"><b>${esc(x.titulo)}</b></p>` : ""}${x.problema ? `<p class="build-nota"><b>${L("Problema", "Problem")}:</b> ${esc(x.problema)}</p>` : ""}
        ${x.solucion ? `<p class="build-nota"><b>${g.tipo === "fallo" ? L("Solución", "Fix") : L("Qué se hizo", "What was done")}:</b> ${esc(x.solucion)}</p>` : ""}`)}
        ${g.video ? `<div class="videos">${htmlVideo({ url: g.video, autor: g.autor }, p)}</div>` : ""}
        ${ps.length || g.otras.length ? `<div><span class="k-mini">${L("Piezas usadas", "Parts used")}</span><ul class="build-piezas">${ps.map((o) => `<li><a href="${href("p/" + o.id + "/")}">${icono(o.categoria, "s")}<span>${esc(o.nombre)}</span></a></li>`).join("")}${g.otras.map((x) => `<li><span class="otra">${icono("Otros accesorios", "s")}<span>${esc(x)}</span></span></li>`).join("")}</ul></div>` : ""}
        <div class="build-pie"><button type="button" class="pill gris util" data-util="${esc(g.id)}">${L("Me sirvió", "Helpful")} <span class="n">${g.utiles || ""}</span></button></div>
      </article>`;
    }
    const formGuia = (p) => `<form class="formulario" data-tipo="guias"><input type="hidden" name="producto" value="${esc(p.id)}"><input type="hidden" name="piezas">
        <div class="dos"><label>${L("Qué es", "Type")} <select name="tipo">${Object.entries(TIPO_GUIA_TXT).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select></label>
        <label>${L("Título", "Title")} <input name="titulo" required maxlength="120" placeholder="${L("Ej.: Cambio de cañón a 6,01 mm", "E.g. 6.01 mm barrel swap")}"></label></div>
        <label>${L("Problema (si lo había)", "Problem (if any)")} <textarea name="problema" maxlength="800" placeholder="${L("Ej.: hacía doble alimentación con bolas de 0,30", "E.g. double-feeding with 0.30 g BBs")}"></textarea></label>
        <label>${L("Qué hiciste / la solución", "What you did / the fix")} <textarea name="solucion" maxlength="1500"></textarea></label>
        <label>${L("Vídeo", "Video")} <span class="ayuda">${L("YouTube, Shorts, TikTok o Instagram", "YouTube, Shorts, TikTok or Instagram")}</span><input name="video" type="url" placeholder="https://"></label>
        <div class="campo">${L("Piezas del catálogo que usaste", "Catalogue parts you used")} <div class="elegir-pieza"><input name="buscar_pieza" list="lista-productos" autocomplete="off" aria-label="${L("Buscar pieza", "Search part")}"><button type="button" class="pill gris anadir-pieza">${L("Añadir", "Add")}</button></div><ul class="chips"></ul></div>
        <label>${L("Otras piezas con su referencia", "Other parts with reference")} <span class="ayuda">${L("Una por línea: marca, pieza y referencia", "One per line: brand, part and part number")}</span><textarea name="piezas_ref" maxlength="1500" placeholder="${L("Ej.: PROMETHEUS cañón EG 6,03 455 mm · ref. PR-EG-455", "E.g. PROMETHEUS EG barrel 6.03 455 mm · ref. PR-EG-455")}"></textarea></label>
        <label>${L("Nombre o alias", "Name or nickname")} <input name="autor" maxlength="40" placeholder="${L("Opcional", "Optional")}"></label>
        ${antiBots()}${pieForm}</form>`;
    const rolTxt = (r) => L(r, ROLES_EN[r] || r);
    const decimal = (n) => IDI === "en" ? String(n) : String(n).replace(".", ",");
    function htmlBuild(b, p) {
      const ps = b.piezas.map((id) => D.porId[id]).filter(Boolean);
      const v = b.media ? video(b.media) : null;
      const sub = [b.rol && rolTxt(b.rol), b.autor && L("por ", "by ") + b.autor, b.fecha && String(b.fecha).slice(0, 10)].filter(Boolean).map(esc).join(" · ");
      return `<article class="build" id="build-${esc(b.id)}">
        <div class="build-cab"><div><b>${esc(b.nombre)}</b>${sub ? `<span class="s">${sub}</span>` : ""}</div>
          ${b.fps || b.julios ? `<span class="build-pot">${[b.fps && esc(decimal(b.fps)) + " FPS", b.julios && esc(decimal(b.julios)) + " J"].filter(Boolean).join(" · ")}</span>` : ""}</div>
        <ul class="build-piezas">${ps.map((o) => `<li><a href="${href("p/" + o.id + "/")}">${icono(o.categoria, "s")}<span>${esc(o.nombre)}</span></a></li>`).join("")}</ul>
        ${b.nota ? conOriginal(b, (x) => `<p class="build-nota">${esc(x.nota)}</p>`) : ""}
        ${b.media ? (v && !v.enlace ? `<div class="videos">${htmlVideo({ url: b.media, autor: b.autor }, p)}</div>` : `<p><a class="s" href="${esc(b.media)}" target="_blank" rel="noopener nofollow ugc">${L("Ver foto o vídeo", "See photo or video")} ↗</a></p>`) : ""}
        <div class="build-pie"><button type="button" class="pill gris util" data-util="${esc(b.id)}">${L("Me sirvió", "Helpful")} <span class="n">${b.utiles || ""}</span></button></div>
      </article>`;
    }

    // ---------- formularios (sin registro) ----------
    const antiBots = (sinSuma) => `<input class="trampa" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">
      ${sinSuma ? "" : `<div class="suma"></div>`}`; // la suma anti-bots la pone app.js al abrir la página (las opiniones van sin ella: se revisan todas a mano)
    const pieForm = `<div class="msg" role="status"></div><div><button class="boton" type="submit">${L("Enviar", "Send")}</button>
      <span class="s">${L("Se publica cuando lo revisemos. Sin registro.", "Goes live once we review it. No sign-up.")}</span></div>`;
    // Aviso por correo: app.js lo enseña solo si la Hoja ya sabe mandarlo. El nombre va sin traducir: el script comprueba que es el de la ficha
    const campoAviso = (p) => `<label class="aviso-correo" data-producto="${esc(p.marca + " " + (p.modeloOrig || p.modelo))}" hidden>${L("Avísame cuando se publique (opcional)", "Let me know when it's live (optional)")} <input name="correo" type="email" maxlength="254" autocomplete="email" placeholder="${L("Tu correo", "Your email")}"><span class="ayuda">${L("Solo lo usamos para ese aviso y no sale en la web.", "We only use it for that one email, and it's never shown on the site.")} <a href="${href("privacidad/")}">${L("Privacidad", "Privacy")}</a></span></label>`;
    const selEstrellas = (campo) => `<div class="selector-estrellas" data-campo="${campo}">${[1, 2, 3, 4, 5].map((i) => `<button type="button" data-v="${i}" aria-label="${i} ${L("estrellas", "stars")}">★</button>`).join("")}</div><input type="hidden" name="${campo}">`;
    const formReview = (p) => `<form class="formulario" data-tipo="reviews"><input type="hidden" name="producto" value="${esc(p.id)}">
        <label>${L("Enlace al vídeo", "Video link")} <span class="ayuda">${L("Horizontal (YouTube): sale como review completa. Vertical (Shorts, TikTok, Instagram): sale en «Vídeos cortos», vale cualquier contenido con el producto.", "Horizontal (YouTube): shown as a full review. Vertical (Shorts, TikTok, Instagram): shown under \"Short videos\", any content with the product.")}</span><input name="url" type="url" required placeholder="https://"></label>
        <div class="dos"><label>${L("Tipo de vídeo", "Video type")} <select name="tipo">${Object.entries(TIPO_VIDEO_TXT).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("")}</select></label>
        <label>${L("Autor o canal", "Author or channel")} <input name="autor" maxlength="80"></label></div>${campoAviso(p)}${antiBots()}${pieForm}</form>`;
    const formOpinion = (p) => `<form class="formulario" data-tipo="opiniones"><input type="hidden" name="producto" value="${esc(p.id)}">
        <div class="campo">${L("Puntuación", "Rating")} ${selEstrellas("estrellas")}</div>
        <label>${L("Tu opinión en una frase", "Your review in one sentence")} <textarea name="texto" class="corta" maxlength="1500" placeholder="${L("Ej.: tira recto, pero los cargadores fallan", "E.g. shoots straight, but the mags are weak")}"></textarea></label>
        <details class="mas-datos"><summary>${L("Añadir más detalles (opcional)", "Add more details (optional)")}</summary><div>
        <label>${L("Puntos fuertes", "Pros")} <input name="pros" maxlength="300" placeholder="${L("Lo mejor que tiene", "What's best about it")}"></label>
        <label>${L("Puntos flojos", "Cons")} <input name="contras" maxlength="300" placeholder="${L("Lo que mejorarías", "What you'd improve")}"></label>
        <div class="campo">${L("Utilidad en partida", "Usefulness in game")} ${selEstrellas("utilidad")}</div>
        <div class="dos"><label>${L("Nombre o alias", "Name or nickname")} <input name="nombre" maxlength="40" placeholder="${L("Opcional", "Optional")}"></label>
        <label>${L("Tu nivel", "Your level")} <select name="nivel"><option value="">—</option>${NIVELES.map(([es, , x]) => `<option value="${esc(es)}">${esc(x)}</option>`).join("")}</select></label></div></div></details>
        ${campoAviso(p)}${antiBots(true)}${pieForm}</form>`;
    const formTienda = (p) => `<form class="formulario" data-tipo="tiendas"><input type="hidden" name="producto" value="${p ? esc(p.id) : ""}">
        <label>${L("Nombre de la tienda", "Shop name")} <input name="nombre" required maxlength="80"></label>
        <label>${L("Enlace", "Link")}${p ? L(" al producto", " to the product") : ""} <input name="url" type="url" ${p ? "required" : ""} placeholder="https://"></label>
        <div class="dos"><label>${L("Precio", "Price")} <input name="precio" maxlength="20" placeholder="${L("Ej.: 199,90 €", "E.g. €199.90")}"></label>
        <label>${L("Código de descuento", "Discount code")} <input name="codigo" maxlength="30" placeholder="${L("Opcional", "Optional")}"></label></div>
        <div class="dos"><label>${L("Oferta o promoción", "Deal or promotion")} <input name="oferta" maxlength="120" placeholder="${L("Ej.: -15 % hasta fin de mes", "E.g. 15% off until month end")}"></label>
        <label>${L("Válido hasta", "Valid until")} <input name="caduca" type="date"></label></div>${antiBots()}${pieForm}</form>`;
    const htmlCodigo = (t) => `${t.codigo ? `<span class="s">${L("Código", "Code")} <span class="codigo">${esc(t.codigo)}</span></span>` : ""}${t.nota ? `<span class="s">${esc(t.nota)}</span>` : ""}${t.caduca ? `<span class="s">${L("Hasta el", "Until")} ${esc(String(t.caduca).slice(0, 10))}</span>` : ""}`;
    const formBuild = (p) => `<form class="formulario" data-tipo="builds"><input type="hidden" name="producto" value="${esc(p.id)}"><input type="hidden" name="piezas">
        <div class="dos"><label>${L("Nombre de la build", "Build name")} <input name="nombre" required maxlength="80" placeholder="${L("Ej.: DMR silenciosa para bosque", "E.g. Quiet woodland DMR")}"></label>
        <label>${L("Rol", "Role")} <select name="rol"><option value="">—</option>${ROLES.map((r) => `<option value="${esc(r)}">${esc(rolTxt(r))}</option>`).join("")}</select></label></div>
        <div class="campo">${L("Piezas que lleva", "Parts it uses")} <span class="ayuda">${L("Escribe, elige de la lista y pulsa Añadir. Si una pieza no está, añádela antes al catálogo.", "Type, pick from the list and press Add. If a part is missing, add it to the catalogue first.")}</span>
          <div class="elegir-pieza"><input name="buscar_pieza" list="lista-productos" autocomplete="off" placeholder="${L("Ej.: Maple Leaf goma", "E.g. Maple Leaf rubber")}" aria-label="${L("Buscar pieza", "Search part")}"><button type="button" class="pill gris anadir-pieza">${L("Añadir", "Add")}</button></div>
          <ul class="chips"></ul></div>
        <div class="dos"><label>FPS <input name="fps" inputmode="decimal" maxlength="6" placeholder="${L("Ej.: 400", "E.g. 400")}"></label>
        <label>${L("Julios", "Joules")} <input name="julios" inputmode="decimal" maxlength="6" placeholder="${L("Ej.: 1,5", "E.g. 1.5")}"></label></div>
        <label>${L("Foto o vídeo", "Photo or video")} <span class="ayuda">${L("Enlace a YouTube, Instagram, TikTok o a una foto", "Link to YouTube, Instagram, TikTok or a photo")}</span><input name="media" type="url" placeholder="https://"></label>
        <label>${L("Nota", "Note")} <textarea name="nota" maxlength="600" placeholder="${L("Qué tal va, qué cambiarías, trucos de montaje…", "How it performs, what you'd change, install tips…")}"></textarea></label>
        <label>${L("Nombre o alias", "Name or nickname")} <input name="autor" maxlength="40" placeholder="${L("Opcional", "Optional")}"></label>
        ${antiBots()}${pieForm}</form>`;
    const formCompat = (p) => `<form class="formulario" data-tipo="compatibilidades"><input type="hidden" name="producto_a" value="${esc(p.id)}">
        <label>${L("Pieza", "Part")} <span class="ayuda">${L("Escríbela y elígela de la lista. Si no está, escribe su nombre igualmente y pon la marca.", "Type and pick it from the list. If it isn't there, type its name anyway and add the brand.")}</span>
        <input name="buscar_b" list="lista-productos" required maxlength="100" placeholder="${L("Ej.: Maple Leaf goma MR 70°", "E.g. Maple Leaf MR 70° rubber")}" autocomplete="off"></label>
        <div class="dos"><label>${L("Marca de la pieza", "Part brand")} <span class="ayuda">${L("Solo si no estaba en la lista", "Only if it wasn't in the list")}</span><input name="pieza_marca" maxlength="60" autocomplete="off" style="text-transform:uppercase"></label>
        <label>${L("Referencia", "Reference")} <span class="ayuda">${L("Código del fabricante o de la tienda", "Maker's or shop's part number")}</span><input name="referencia" maxlength="60" placeholder="${L("Ej.: ML-MR70", "E.g. ML-MR70")}"></label></div>
        <label>${L("¿Cómo encaja?", "How does it fit?")} <select name="encaje"><option value="">—</option><option value="directo">${ENCAJE_TXT.directo}</option><option value="ajustes">${ENCAJE_TXT.ajustes}</option><option value="adaptador">${ENCAJE_TXT.adaptador}</option></select></label>
        <label>${L("Nota", "Note")} <input name="nota" maxlength="200" placeholder="${L("Ej.: hay que lijar un poco el nub / va con el adaptador X", "E.g. sand the nub a bit / works with adapter X")}"></label>${antiBots()}${pieForm}</form>`;

    // ---------- comparador ----------
    // Con página propia solo van las parejas escritas a mano en datos/comparativas.js, en español e inglés (Google descarta las
    // automáticas y las traducidas sin texto). Cualquier otra pareja, o en otro idioma, se ve en el comparador: /comparar/?ids=a,b.
    const claveVs = (a, b) => [a, b].sort().join("-vs-");
    const COMPS = raiz.COMPARATIVAS || {}, compDe = (k) => (IDI === "es" || IDI === "en") && COMPS[k] || null;
    function paresVs() { return enCache("paresVs", () => new Map(Object.keys(COMPS).filter(compDe).map((k) => [k, parDeClave(k)]).filter(([, par]) => par))); }
    const hrefVs = (a, b) => { const k = claveVs(a, b); return paresVs().has(k) ? href("vs/" + k + "/") : href("comparar/") + "?ids=" + [a, b].sort().join(","); };
    // Lista de comparativas que cumplen un filtro sobre sus dos productos
    const listaVs = (vale, max) => { const l = [...paresVs()].map(([k, par]) => [k, par.map((id) => D.porId[id])]).filter(([k, ps]) => vale(ps, k)).slice(0, max || 99);
      return l.length ? `<div class="lista guia">${l.map(([k, [a, b]]) => `<a class="fila" href="${href("vs/" + k + "/")}">${icono(a.categoria)}<span class="fila-txt"><span class="t">${esc(a.nombre)} vs ${esc(b.nombre)}</span><span class="s">${esc(L(...compDe(k).v))}</span></span><span class="chev">›</span></a>`).join("")}</div>` : ""; };
    const votosDe = (k) => (D.votos && D.votos[k]) || {};
    // Votación con barras: k = clave que guarda la Hoja, opciones = [[id, texto]]
    function bloqueVoto(k, opciones, titulo, extra) {
      const votos = votosDe(k), total = opciones.reduce((a, [id]) => a + (+votos[id] || 0), 0);
      return `<section class="sec votar" data-comparacion="${esc(k)}"><div class="sec-cab"><h2>${titulo}</h2></div>
        <div class="votos">${opciones.map(([id, nombre]) => { const n = +votos[id] || 0, pc = total ? Math.round(n * 100 / total) : 0;
          return `<button class="voto" type="button" data-votar="${esc(id)}" data-n="${n}"><span class="t">${esc(nombre)}</span><span class="barra-voto"><i style="width:${pc}%"></i></span><span class="s">${total ? pc + " %" : L("Vota", "Vote")}</span></button>`; }).join("")}</div>
        <p class="s">${total ? (cuantos(total, "voto", "vote")) : L("Sé el primero en votar. Sin registro.", "Be the first to vote. No sign-up.")}</p>${extra || ""}</section>`;
    }
    const mejorPros = (p, campo) => p.opiniones.map((o) => o[campo]).filter(Boolean).slice(-2);
    const utilidadMedia = (p) => { const u = p.opiniones.filter((o) => +o.utilidad); return u.length ? u.reduce((a, o) => a + +o.utilidad, 0) / u.length : 0; };
    const numCompat = (p) => Object.values(compatibles(p)).reduce((a, m) => a + m.size, 0);

    function tablaComparar(ps, k) {
      // [etiqueta, valor mostrado, número para decidir quién gana (mayor = mejor) o null]
      const filas = [
        [L("Valoración", "Rating"), (p) => p.opiniones.length ? `<b>${p.media.toFixed(1)}</b> <span class="estrellas">${estrellas(p.media)}</span><br><span class="s">${cuantos(p.opiniones.length, "opinión", "rating", "opiniones")}</span>` : `<span class="s">${L("Sin valoraciones", "No ratings")}</span>`, (p) => p.opiniones.length ? p.puntuacion : null],
        [L("Utilidad en partida", "Usefulness in game"), (p) => utilidadMedia(p) ? `${utilidadMedia(p).toFixed(1)} / 5` : "–", (p) => utilidadMedia(p) || null],
        [L("Reviews en vídeo", "Video reviews"), (p) => String(p.reviews.length), (p) => p.reviews.length || null],
        [L("Piezas compatibles", "Compatible parts"), (p) => String(numCompat(p)), (p) => numCompat(p) || null],
        [L("Marca", "Brand"), (p) => `<a href="${href("marca/" + slug(p.marca) + "/")}">${esc(V(p.marca))}</a>`, null],
        [L("Sistema", "System"), (p) => esc(V(p.sistema) || "–"), null],
        ...[...new Set(ps.flatMap((p) => filasFicha(p.ficha).map((x) => x[0])))].map((et) => [et, (p) => esc((filasFicha(p.ficha).find((x) => x[0] === et) || [])[1] || "–"), null]),
        ["Material", (p) => esc(valores(p.material).map(V).join(", ") || "–"), null],
        ["Color", (p) => esc(valores(p.color).map(V).join(", ") || "–"), null],
        [L("Plataforma", "Platform"), (p) => p.plataformas.filter((x) => x !== "jugador").map((x) => esc(PLATN(x))).join("<br>") || "–", null],
        [L("Puntos fuertes", "Pros"), (p) => mejorPros(p, "pros").map((x) => `<span class="pros">+ ${esc(x)}</span>`).join("<br>") || "–", null],
        [L("Puntos flojos", "Cons"), (p) => mejorPros(p, "contras").map((x) => `<span class="contras">− ${esc(x)}</span>`).join("<br>") || "–", null],
        ...(ps.some((p) => p.web) ? [[L("Gusta (según foros y reviews)", "Liked (forums and reviews)"), "si", "pros", "+"], [L("Pegas (según foros y reviews)", "Downsides (forums and reviews)"), "no", "contras", "−"]].map(([et, c, cl, sg]) =>
          [et, (p) => p.web ? p.web[c].map((x) => `<span class="${cl}">${sg} ${esc(L(...x))}</span>`).join("<br>") + `<br><a class="s" href="${href("p/" + p.id + "/")}#merece">${L("Ver fuentes", "See sources")}</a>` : "–", null]) : [])
      ];
      const cab = ps.map((p) => { const v = videosFuera(p).sort(ordenVideos)[0];
        return `<div class="comp-cab">${icono(p.categoria, "l")}<a class="t" href="${href("p/" + p.id + "/")}">${esc(p.nombre)}</a>
          ${v ? `<div class="video ${video(v.url).vertical ? "vertical" : "horizontal"} ${slug(video(v.url).red)}">${htmlVideo(v, p).replace(/^<div[^>]*><div[^>]*>|<\/div><p class="video-pie">[\s\S]*$/g, "")}</div>` : ""}
          <button class="pill gris quitar-comp" data-quitar="${esc(p.id)}" type="button">${L("Quitar", "Remove")}</button></div>`; }).join("");
      const cuerpo = filas.filter(([, ver, num]) => num || ps.some((p) => ver(p) !== "–")).map(([et, ver, num]) => { // sin filas vacías en todas
        const nums = num ? ps.map(num) : [], max = Math.max(...nums.filter((x) => x != null));
        const gana = (i) => num && nums[i] != null && nums[i] === max && nums.filter((x) => x === max).length < ps.length;
        return `<div class="comp-fila"><div class="comp-et">${et}</div>${ps.map((p, i) => `<div class="comp-c ${gana(i) ? "gana" : ""}">${ver(p)}</div>`).join("")}</div>`;
      }).join("");
      const voto = bloqueVoto(k, ps.map((p) => [p.id, p.nombre]), L("¿Cuál elegirías?", "Which one would you pick?"));
      return `<div class="comp" style="--n:${ps.length}"><div class="comp-fila comp-top"><div class="comp-et"></div>${cab}</div>${cuerpo}</div>${voto}`;
    }

    function resumenVs(a, b) {
      const fr = [], nA = a.opiniones.length, nB = b.opiniones.length;
      if (nA && nB) { const [m, o] = a.puntuacion >= b.puntuacion ? [a, b] : [b, a];
        fr.push(L(`Según la comunidad, ${m.nombre} está mejor valorada (${m.media.toFixed(1)} frente a ${o.media.toFixed(1)}).`, F`According to the community, the ${m.nombre} is rated higher (${m.media.toFixed(1)} vs ${o.media.toFixed(1)}).`)); }
      else if (nA || nB) { const c = nA ? a : b; fr.push(L(`Solo ${c.nombre} tiene valoraciones por ahora (${c.media.toFixed(1)} de 5).`, F`Only the ${c.nombre} has ratings so far (${c.media.toFixed(1)} of 5).`)); }
      else fr.push(L("Todavía no hay valoraciones de ninguna de las dos en la web: sé el primero en votar.", "Neither has ratings on this site yet: be the first to vote."));
      const cA = numCompat(a), cB = numCompat(b);
      if (cA !== cB) { const [m, o] = cA > cB ? [a, b] : [b, a]; fr.push(L(`Si te importan las piezas y accesorios, ${m.nombre} tiene más compatibles en el catálogo (${Math.max(cA, cB)} frente a ${Math.min(cA, cB)}).`, F`If parts and accessories matter, the ${m.nombre} has more compatible items in the catalogue (${Math.max(cA, cB)} vs ${Math.min(cA, cB)}).`)); }
      if (a.sistema && a.sistema === b.sistema && SIS[a.sistema]) fr.push(L(`Las dos son de sistema ${SIS[a.sistema]}.`, F`Both are ${SIS[a.sistema]}.`));
      else if (a.sistema && b.sistema && a.sistema !== b.sistema) fr.push(L(`${a.nombre} es ${V(a.sistema)} y ${b.nombre} es ${V(b.sistema)}: elige según cómo juegas.`, F`The ${a.nombre} is ${V(a.sistema)} and the ${b.nombre} is ${V(b.sistema)}: pick based on how you play.`));
      [a, b].filter((p) => p.web).forEach((p) => fr.push(`${p.nombre}: ${L(...p.web.v)}`));
      const rv = [a, b].filter((p) => videosFuera(p).length);
      if (rv.length) fr.push(L(`Tienes review en vídeo de ${rv.map((p) => p.nombre).join(" y ")} más abajo.`, F`There's a video review of the ${rv.map((p) => p.nombre).join(" & ")} below.`));
      return fr.join(" ");
    }

    // Las parejas fijas cambian al añadir reviews. Si alguien llega a una que ya no es fija (la pinta la 404), ve la comparativa igual.
    function parDeClave(k) {
      const t = String(k).split("-vs-");
      for (let i = 1; i < t.length; i++) { const a = t.slice(0, i).join("-vs-"), b = t.slice(i).join("-vs-"); if (a !== b && D.porId[a] && D.porId[b]) return [a, b]; }
      return null;
    }
    // Fuentes de una comparativa: las suyas y las de los resúmenes de las dos fichas, sin repetir
    const fuentesVs = (c, ps) => [...new Map([...(c.f || []), ...ps.flatMap((p) => (p.web ? p.web.f : []))].map((x) => [x[1], x])).values()];
    const enlacesFuentes = (f) => f.map(([n, u]) => `<a href="${esc(urlSegura(u))}" target="_blank" rel="noopener">${esc(/youtube\.com/.test(u) || !EN ? n : (new URL(u).hostname.replace("www.", "") + (/\(\d{4}[^)]*\)$/.test(n) ? " " + n.match(/\([^(]*\)$/)[0] : "")))}</a>`).join(" · ");
    function bloqueComp(c, a, b) {
      const t = (x) => esc(L(x[0], x[1]));
      return `<section class="sec"><div class="op-web comp-web">
        <h2>${L(`¿Cuál elegir, ${esc(a.nombre)} o ${esc(b.nombre)}?`, F`Which one should you pick, ${esc(a.nombre)} or ${esc(b.nombre)}?`)}</h2>
        <p class="op-web-v">${t(c.v)}</p>
        <div class="elige">${[a, b].map((p, i) => `<div><h3>${L("Elige", "Pick")} <a href="${href("p/" + p.id + "/")}">${esc(p.nombre)}</a> ${L("si…", "if…")}</h3><p>${t(c.e[i])}</p></div>`).join("")}</div>
        ${c.d.map(([h, x]) => `<h3>${t(h)}</h3><p>${t(x)}</p>`).join("")}
        <p class="s">${L("Resumen nuestro de lo que cuentan jugadores en internet, no son votos de esta web. Actualizado el", "Our own summary of what players say online, not votes from this site. Updated on")} <time datetime="${esc(c.fecha)}">${fechaLarga(c.fecha)}</time>. ${L("Fuentes", "Sources")}: ${enlacesFuentes(fuentesVs(c, [a, b]))}</p></div></section>`;
    }
    function pagVs(k) {
      const c = compDe(k), par = parDeClave(k); if (!par) return null;
      const [a, b] = par.map((id) => D.porId[id]), ruta = "vs/" + k + "/";
      const resumen = c ? L(...c.v) : resumenVs(a, b), anyo = new Date().getFullYear(), nombre = `${a.nombre} vs ${b.nombre}`;
      const mig = [[L("Comparar", "Compare"), "comparar/"], [nombre, null]];
      return { ruta, indexar: !!c, resp: resumen,
        titulo: L(`${a.nombre} vs ${b.nombre} (${anyo}): ¿cuál es mejor? | ${nombreWeb}`, F`${a.nombre} vs ${b.nombre} (${anyo}): which is better? | ${nombreWeb}`),
        descripcion: c ? resumen : (L(`Comparativa ${a.nombre} vs ${b.nombre}: valoración de la comunidad, sistema, material, piezas compatibles y reviews en vídeo. `, F`${a.nombre} vs ${b.nombre} comparison: community rating, system, material, compatible parts and video reviews. `) + resumen).slice(0, 158),
        jsonld: [migasLd(mig, ruta), { "@context": "https://schema.org", "@type": "ItemList", name: nombre, itemListElement: [a, b].map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluta("p/" + p.id + "/"), name: p.nombre })) },
          ...(c ? [{ "@context": "https://schema.org", "@type": "Article", headline: nombre, description: resumen, inLanguage: LOC, datePublished: c.fecha, dateModified: c.act || c.fecha, mainEntityOfPage: absoluta(ruta), image: absoluta("og.png"),
            author: { "@type": "Organization", "@id": absIdioma("", "es") + "#organizacion", name: nombreWeb, url: absIdioma("sobre/", "es") }, publisher: { "@id": absIdioma("", "es") + "#organizacion" }, about: [a, b].map((p) => ({ "@type": "Thing", name: p.nombre, url: absoluta("p/" + p.id + "/") })), citation: fuentesVs(c, [a, b]).map((x) => x[1]) }] : []),
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: L(`¿Qué es mejor, ${a.nombre} o ${b.nombre}?`, F`Which is better, the ${a.nombre} or the ${b.nombre}?`), acceptedAnswer: { "@type": "Answer", text: resumen } }] }],
        html: `${migas(mig)}<header class="titular"><p class="sobre">${L("Comparativa", "Comparison")}</p><h1>${esc(a.nombre)} <span class="vs">vs</span> ${esc(b.nombre)}</h1></header>
          ${c ? bloqueComp(c, a, b) : `<p class="lead">${esc(resumen)}</p>`}${tablaComparar([a, b], k)}
          ${((l) => l ? seccion(L("Otras comparativas", "Other comparisons"), l, [L("Ver todas", "See all"), "comparar/"]) : "")(listaVs((ps, x) => x !== k && ps.some((p) => p === a || p === b), 6) || listaVs((ps) => ps.some((p) => p.categoria === a.categoria), 6))}` };
    }

    function pagComparar(ids) {
      const ps = [...new Set(String(ids || "").split(",").map((x) => slug(x)))].map((id) => D.porId[id]).filter(Boolean).slice(0, 3);
      const k = ps.length === 2 ? claveVs(ps[0].id, ps[1].id) : ps.map((p) => p.id).sort().join("-vs-");
      const fijo = ps.length === 2 && compDe(k);
      return { ruta: "comparar/", indexar: !ps.length,
        titulo: ps.length ? ps.map((p) => p.nombre).join(" vs ") + " · " + nombreWeb : L(`Comparador de réplicas y equipo de airsoft · ${nombreWeb}`, F`Airsoft replica and gear comparison tool · ${nombreWeb}`),
        descripcion: L("Compara 2 o 3 réplicas, accesorios o equipo de airsoft: valoración de la comunidad, sistema, material, piezas compatibles y reviews en vídeo.", "Compare 2 or 3 airsoft replicas, accessories or gear: community rating, system, material, compatible parts and video reviews."),
        html: `<header class="titular"><p class="sobre">${L("Comparador", "Compare")}</p><h1>${ps.length > 1 ? ps.map((p) => esc(p.nombre)).join(` <span class="vs">vs</span> `) : L("Compara productos", "Compare products")}</h1></header>
          ${ps.length > 1 ? (fijo ? `<p class="lead">${esc(L(...fijo.v))} <a href="${href("vs/" + k + "/")}">${L("Página de la comparativa", "Comparison page")}</a></p>` : "") + tablaComparar(ps, k)
            : `<p class="lead">${L("Elige 2 o 3 productos con el botón «Comparar» de cada ficha, o escríbelos aquí.", "Pick 2 or 3 products with the \"Compare\" button on each page, or type them here.")}</p>`}
          ${ps.length < 3 ? `<form class="busca anadir-comp"><input name="anadir_comp" list="lista-productos" placeholder="${L("Añadir producto a la comparación…", "Add a product to compare…")}" aria-label="${L("Añadir producto a la comparación", "Add a product to compare")}" autocomplete="off"></form>` : ""}${ps.length ? "" : ((l) => l ? seccion(L("Comparativas", "Comparisons"), l) : "")(listaVs(() => true))}` };
    }

    // ---------- configurador 3D (lo pinta configurador.js en el navegador) ----------
    function pagConfigurador() {
      return { ruta: "configurador/", indexar: true,
        titulo: L(`Configurador 3D de M4 de airsoft: monta tu réplica | ${nombreWeb}`, F`Airsoft M4 3D configurator: build your replica | ${nombreWeb}`),
        descripcion: L("Monta una M4 de airsoft en 3D: cambia la mira, la culata, la bocacha y la linterna, y mira qué piezas comprar y en qué réplicas encajan.", "Build an airsoft M4 in 3D: swap the optic, stock, muzzle and light, and see which parts to buy and which replicas they fit."),
        html: `${migas([[L("Configurador 3D", "3D configurator"), null]])}<header class="titular"><p class="sobre">${L("Configurador 3D", "3D configurator")}</p><h1>M4</h1></header>
          <p class="lead">${L("Gírala, cambia las piezas y al final te decimos qué comprar.", "Spin it, swap parts and we'll tell you what to buy.")}</p>
          <div id="conf" class="conf"><noscript>${L("Activa JavaScript para ver la réplica en 3D.", "Turn on JavaScript to see the replica in 3D.")}</noscript></div>` };
    }

    // ---------- guía: cómo editar tus vídeos de airsoft + descarga del editor gratuito ----------
    const EDITOR_REPO = "https://github.com/pxrendio/editor-gameplays-airsoft";
    const EDITOR_ZIP = EDITOR_REPO + "/archive/refs/heads/main.zip";
    function pagEditar() {
      const consejos = [
        [L("Graba con dos cámaras si puedes", "Record with two cameras if you can"), L("Una en el casco o el pecho (GoPro, DJI…) para ver la partida y otra en la réplica (RunCam Scope Cam) para los disparos de lejos. Si solo tienes una, también vale: la de casco es la más versátil.", "One on your helmet or chest (GoPro, DJI…) to show the game and one on the replica (RunCam Scope Cam) for long shots. One camera is fine too: a head cam is the most versatile.")],
        [L("Empieza por lo mejor", "Open with your best moment"), L("Los 3 primeros segundos deciden si alguien se queda. Abre con una kill, una carrera o un momento gracioso y luego cuenta el contexto.", "The first 3 seconds decide whether people stay. Open with a kill, a rush or a funny moment, then give the context.")],
        [L("Corta sin piedad", "Cut ruthlessly"), L("Fuera las esperas en base, los paseos y los minutos sin contacto. Una partida de 3 horas suele dar 8–15 minutos buenos. Si dudas de un trozo, quítalo.", "Drop the waiting at spawn, the walks and the minutes without contact. A 3-hour game usually gives 8–15 good minutes. If you doubt a clip, cut it.")],
        [L("Cambia a la cámara de mira al disparar", "Switch to the scope cam when you shoot"), L("Cámara de cuerpo para moverte y la de mira justo en el disparo y el impacto. Es lo que más engancha en un gameplay de airsoft.", "Body cam while moving, scope cam right on the shot and the hit. That's what makes an airsoft gameplay gripping.")],
        [L("Cuida el sonido", "Look after the sound"), L("Narra con un micro decente y baja el sonido del juego mientras hablas. El ruido del viento y de los golpes en la cámara cansa más que una imagen regular.", "Narrate with a decent mic and duck the game audio while you talk. Wind noise and bumps on the camera tire viewers more than average footage.")],
        [L("Color con moderación", "Go easy on colour"), L("Un poco más de contraste y saturación ayuda en bosque y días grises. Usa el mismo estilo en toda la partida para que no parezcan vídeos distintos.", "A bit more contrast and saturation helps in woodland and on grey days. Use the same look for the whole game so it doesn't feel like different videos.")],
        [L("Kill counter, hit marker y cámara lenta, sin pasarse", "Kill counter, hit marker and slow-mo, in moderation"), L("Ayudan a ver el impacto (en airsoft el BB casi no se ve), pero si los pones en cada disparo pierden fuerza. Resérvalos para las kills buenas.", "They help show the hit (BBs are hard to see), but on every shot they lose impact. Save them for the good kills.")],
        [L("Pixela las caras de otros jugadores", "Blur other players' faces"), L("No todo el mundo quiere salir en internet, sobre todo menores y gente sin gafas o máscara. Pixelar caras te evita problemas y quejas.", "Not everyone wants to be online, especially minors and people without goggles or a mask. Blurring faces avoids trouble and complaints.")],
        [L("Saca verticales de cada partida", "Get vertical clips from every game"), L("De un gameplay largo salen varios Shorts, Reels o TikToks de 15–40 segundos: una kill, una jugada o un fallo gracioso. Mira arriba y cuerpo abajo funciona muy bien.", "One long gameplay gives several 15–40 s Shorts, Reels or TikToks: a kill, a play or a funny fail. Scope cam on top and body cam below works great.")],
        [L("Música sin copyright y miniatura clara", "Copyright-free music and a clear thumbnail"), L("Usa música libre de derechos para que no te bloqueen el vídeo. En la miniatura, una imagen limpia de acción con 2–4 palabras grandes.", "Use royalty-free music so your video isn't blocked. For the thumbnail, a clean action frame with 2–4 big words.")],
        [L("Exporta en la calidad original", "Export at the original quality"), L("Edita con copias ligeras si tu PC va justo, pero exporta a la resolución con la que grabaste (1080p o 4K). YouTube trata mejor los vídeos de más calidad.", "Edit with light proxies if your PC is slow, but export at the resolution you recorded (1080p or 4K). YouTube handles higher-quality uploads better.")]
      ];
      const pasos = [
        [L("Descárgalo", "Download it"), L("Pulsa «Descargar el editor (zip)». Es gratis, sin registro y de código abierto.", "Click “Download the editor (zip)”. It's free, no sign-up and open source.")],
        [L("Descomprímelo", "Unzip it"), L("Clic derecho en el zip → «Extraer todo…» → elige tu disco duro externo o una carpeta con espacio → «Extraer». No lo abras desde dentro del zip. Si usas disco externo, que esté en exFAT o NTFS (no FAT32).", "Right-click the zip → “Extract All…” → choose your external drive or a folder with space → “Extract”. Don't run it from inside the zip. External drives must be exFAT or NTFS (not FAT32).")],
        [L("Ábrelo con doble clic", "Open it with a double-click"), L("Entra en la carpeta «editor-gameplays-airsoft-main» y haz doble clic en ABRIR_EDITOR.bat. La primera vez se prepara solo: descarga unos 120 MB (necesita internet esa vez) y tarda unos minutos. No cierres la ventana negra mientras editas.", "Open the “editor-gameplays-airsoft-main” folder and double-click ABRIR_EDITOR.bat. The first time it sets itself up: it downloads about 120 MB (internet needed that once) and takes a few minutes. Keep the black window open while you edit.")],
        [L("Si Windows avisa, es normal", "If Windows warns you, that's normal"), L("Si sale «Windows protegió su PC», pulsa «Más información» → «Ejecutar de todas formas». Si pregunta «¿Desea ejecutar este archivo?», pulsa «Ejecutar». Solo pasa la primera vez.", "If you see “Windows protected your PC”, click “More info” → “Run anyway”. If it asks “Do you want to run this file?”, click “Run”. It only happens the first time.")],
        [L("Crea tu partida", "Create your game"), L("«Nueva partida» → ponle nombre y elige la carpeta de cada cámara que usaste (solo GoPro/DJI, solo RunCam o las dos; las que no tengas, vacías) → «Crear y analizar». Sincroniza las cámaras solo por el sonido de los disparos.", "“New game” → name it and pick each camera's folder (GoPro/DJI only, RunCam only or both; leave the rest empty) → “Create and analyse”. It syncs the cameras by itself from the gunshot sounds.")],
        [L("Revisa y exporta", "Review and export"), L("Enter para ver cada fragmento, A para aceptar, X para descartar y K en cada kill. Elige color, nombre y logo, narra con R y pulsa «Exportar». Los vídeos salen en proyectos\\<tu partida>\\exportados.", "Enter to watch each clip, A to keep, X to drop and K on each kill. Pick colour, name and logo, narrate with R and click “Export”. Videos are saved in proyectos\\<your game>\\exportados.")],
        [L("Actualízalo con un doble clic", "Update with a double-click"), L("Cuando el editor avise de versión nueva, ciérralo y haz doble clic en ACTUALIZAR.bat. Tus partidas, tu música y lo ya instalado no se tocan.", "When the editor says there's a new version, close it and double-click ACTUALIZAR.bat. Your games, music and installed files stay as they are.")]
      ];
      const lista = (arr, num) => `<div class="lista guia">${arr.map(([t, s], i) => `<div class="fila">${num ? `<span class="paso">${i + 1}</span>` : ""}<span class="fila-txt"><span class="t">${esc(t)}</span><span class="s">${esc(s)}</span></span></div>`).join("")}</div>`;
      const titulo = L("Cómo editar tus vídeos de airsoft: consejos y editor gratis", "How to edit your airsoft videos: tips and a free editor");
      return { ruta: "editar-videos/", indexar: true,
        titulo: `${titulo} | ${nombreWeb}`,
        descripcion: L("Consejos para editar gameplays de airsoft (cámaras, cortes, sonido, color, verticales) y un editor gratis para Windows que sincroniza GoPro, DJI y RunCam solo. Tutorial de descarga paso a paso.", "Tips for editing airsoft gameplays (cameras, cuts, sound, colour, vertical clips) and a free Windows editor that syncs GoPro, DJI and RunCam by itself. Step-by-step download guide."),
        html: `${migas([[L("Editar vídeos", "Edit videos"), null]])}<header class="titular"><p class="sobre">${L("Guía para creadores", "Creator guide")}</p><h1>${L("Cómo editar tus vídeos de airsoft", "How to edit your airsoft videos")}</h1></header>
          <p class="lead">${L("Consejos que usamos en nuestros gameplays y un editor gratis, hecho por nosotros, que hace casi todo el trabajo pesado.", "Tips we use in our own gameplays and a free editor we built that does most of the heavy lifting.")}</p>
          ${seccion(L("Consejos de edición", "Editing tips"), lista(consejos, false))}
          <section class="sec" id="descargar"><div class="sec-cab"><h2>${L("Editor de Gameplays de Airsoft (gratis)", "Airsoft Gameplay Editor (free)")}</h2></div>
          <div class="promo editor-promo"><span class="promo-t">${L("Monta tu gameplay casi solo", "Edit your gameplay almost by itself")}</span>
            <span>${L("Para Windows 10/11. Sincroniza tu GoPro, DJI o RunCam por el sonido, parte la partida por intensidad, cambia a la mira al disparar, marca kills y exporta para YouTube y en vertical para Shorts, Reels y TikTok. Funciona con una sola cámara o con varias, desde un disco externo y sin instalar nada.", "For Windows 10/11. Syncs your GoPro, DJI or RunCam by sound, splits the game by intensity, switches to the scope cam on each shot, marks kills and exports for YouTube and vertical for Shorts, Reels and TikTok. Works with one camera or several, from an external drive, with nothing to install.")}</span>
            <a class="pill grande" href="${EDITOR_ZIP}" rel="noopener">${L("Descargar el editor (zip)", "Download the editor (zip)")}</a>
            <a class="enlace-repo" href="${EDITOR_REPO}" target="_blank" rel="noopener">${L("Ver el código y las novedades en GitHub", "See the code and what's new on GitHub")}</a></div>
          <img class="captura" src="${recurso("editor/editor.webp")}" width="1200" height="675" loading="lazy" alt="${L("Pantalla del Editor de Gameplays de Airsoft con los fragmentos de la partida", "Airsoft Gameplay Editor screen showing the game clips")}"></section>
          ${seccion(L("Cómo descargarlo e instalarlo, paso a paso", "How to download and set it up, step by step"), lista(pasos, true))}
          <p class="nota">${L("Requisitos: Windows 10 u 11 de 64 bits, internet solo la primera vez y unos 300 MB libres (más un 3–5 % del tamaño de tus vídeos). ¿Un fallo o una idea? Cuéntalo con el botón «💬 Opinión» del editor o en", "Requirements: 64-bit Windows 10 or 11, internet only the first time and about 300 MB free (plus 3–5% of your footage size). Found a bug or have an idea? Use the “💬 Feedback” button in the editor or")} <a href="${EDITOR_REPO}/issues/new/choose" target="_blank" rel="noopener">GitHub</a>.</p>`,
        jsonld: [migasLd([[L("Editar vídeos", "Edit videos"), null]], "editar-videos/"),
          { "@context": "https://schema.org", "@type": "SoftwareApplication", name: L("Editor de Gameplays de Airsoft", "Airsoft Gameplay Editor"), operatingSystem: "Windows 10, Windows 11", applicationCategory: "MultimediaApplication", downloadUrl: EDITOR_ZIP, url: EDITOR_REPO, isAccessibleForFree: true, license: EDITOR_REPO + "/blob/main/LICENSE", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, publisher: { "@id": absIdioma("", "es") + "#organizacion" } },
          { "@context": "https://schema.org", "@type": "HowTo", name: L("Cómo descargar e instalar el Editor de Gameplays de Airsoft", "How to download and set up the Airsoft Gameplay Editor"), step: pasos.map(([t, s], i) => ({ "@type": "HowToStep", position: i + 1, name: t, text: s })) }] };
    }

    // ---------- entrenador de tiro en seco (lo pinta tiro.js en el navegador) ----------
    function pagTiro() {
      const conectar = [
        [L("Ordenador con cable HDMI", "Computer over HDMI"), L("Lo más fiable y sin retraso. Abre esta página en el ordenador, enchúfalo a la tele o al proyector y pulsa Empezar.", "The most reliable way, with no lag. Open this page on the computer, plug it into the TV or projector and press Start.")],
        [L("Compartir pantalla", "Screen sharing"), L("Desde Chrome, menú → Enviar → tu tele o Chromecast. Con iPhone o Mac, Duplicar pantalla a un Apple TV o una tele con AirPlay. Imagen y sonido pueden llegar con algo de retraso, pero llegan juntos.", "In Chrome, menu → Cast → your TV or Chromecast. On iPhone or Mac, mirror to an Apple TV or an AirPlay TV. Picture and sound may lag a little, but they arrive together.")],
        [L("El navegador de la Smart TV", "Your smart TV's browser"), L("Entra en reviewairsoft.com/tiro-en-seco y maneja todo con el mando: flechas para elegir, OK para empezar o pausar y Atrás para salir. En teles antiguas puede no funcionar; usa entonces el cable.", "Go to reviewairsoft.com/en/tiro-en-seco and use the remote: arrows to choose, OK to start or pause, Back to exit. Older TVs may not run it; use a cable instead.")]
      ];
      const segura = [
        [L("Sin bolas y sin cargador", "No BBs, no magazine"), L("Saca el cargador, vacía la recámara con un par de tiros a un sitio seguro y deja las bolas en otra habitación.", "Take the magazine out, clear the chamber with a couple of shots in a safe direction and leave the BBs in another room.")],
        [L("Nunca dispares bolas a la pantalla", "Never fire BBs at the screen"), L("Una sola bola rompe una tele. Aquí se practica apuntando y apretando el gatillo en vacío.", "A single BB will break a TV. Here you practise aiming and pulling the trigger on an empty gun.")],
        [L("Ojo con el gas y con los vecinos", "Mind the gas and the neighbours"), L("Con una réplica de gas basta con practicar sin gas. Y que no se te vea con ella desde la ventana.", "With a gas gun, practising without gas is enough. And don't let anyone see you with it through the window.")]
      ];
      const faq = [
        [L("¿Qué es el tiro en seco?", "What is dry fire?"), L("Practicar con la réplica descargada: desenfundar, apuntar, cambiar de blanco y apretar el gatillo sin bolas. Sirve para ganar velocidad y soltura en casa, sin gastar munición.", "Practising with an unloaded replica: drawing, aiming, switching targets and pulling the trigger with no BBs. It builds speed and confidence at home without using ammo.")],
        [L("¿La web detecta si acierto?", "Does the site detect my hits?"), L("No. Los pitidos y los blancos te marcan el ritmo y tú valoras si llegaste a tiempo con la mira en el blanco.", "No. The beeps and targets set the pace and you judge whether your sights were on target in time.")],
        [L("¿A qué distancia de la tele me pongo?", "How far from the TV should I stand?"), L("Pon las pulgadas de tu pantalla y te lo dice. A esa distancia los blancos se ven del mismo tamaño que en la realidad. Con 55 pulgadas son unos 1,7 metros.", "Enter your screen size and it tells you. At that distance targets look the size they would in real life. For 55 inches it's about 1.7 metres.")]
      ];
      const lista = (arr) => `<div class="lista guia">${arr.map(([t, s]) => `<div class="fila"><span class="fila-txt"><span class="t">${esc(t)}</span><span class="s">${esc(s)}</span></span></div>`).join("")}</div>`;
      return { ruta: "tiro-en-seco/", indexar: true, sinCatalogo: true,
        titulo: L(`Entrenador de tiro en seco para airsoft | ${nombreWeb}`, F`Airsoft dry-fire trainer for your TV | ${nombreWeb}`),
        descripcion: L("Practica airsoft en casa con la tele o el proyector: desenfunde, transiciones, reflejos, recargas y casa táctica en 3D con pitidos. Gratis y sin registro.", "Practise airsoft at home on your TV or projector: draw, transitions, reflexes, reloads and a 3D shoot house with beeps. Free, no sign-up."),
        html: `${migas([[L("Tiro en seco", "Dry fire"), null]])}<header class="titular"><p class="sobre">${L("Entrena en casa", "Train at home")}</p><h1>${L("Tiro en seco", "Dry fire")}</h1></header>
          <p class="lead">${L("Ponlo en la tele o en el proyector, coge tu réplica sin bolas y sigue los pitidos.", "Put it on your TV or projector, grab your replica with no BBs and follow the beeps.")}</p>
          <div id="tiro" class="tiro"><p class="nota">${L("Cargando el entrenador… Si no aparece, el navegador de tu tele es antiguo: abre esta página en el móvil o el ordenador y pásala a la tele.", "Loading the trainer… If it doesn't show up, your TV's browser is too old: open this page on a phone or computer and send it to the TV.")}</p></div>
          ${seccion(L("Antes de empezar", "Before you start"), lista(segura))}
          ${seccion(L("Cómo verlo en la tele o el proyector", "How to get it on your TV or projector"), lista(conectar))}
          ${seccion(L("Preguntas", "Questions"), lista(faq))}`,
        jsonld: [migasLd([[L("Tiro en seco", "Dry fire"), null]], "tiro-en-seco/"),
          { "@context": "https://schema.org", "@type": "WebApplication", name: L("Entrenador de tiro en seco para airsoft", "Airsoft dry-fire trainer"), url: absoluta("tiro-en-seco/"), applicationCategory: "SportsApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, publisher: { "@id": absIdioma("", "es") + "#organizacion" } },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] };
    }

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
      if (t[0] === "compatibilidades") return t[1] ? pagCompat(t[1]) : pagCompats();
      if (t[0] === "anadir") return pagAnadir();
      if (t[0] === "colabora") return pagColabora();
      if (t[0] === "ofertas") return pagOfertas();
      if (t[0] === "comparar") return pagComparar(par.get("ids"));
      if (t[0] === "vs") return pagVs(t[1]);
      if (t[0] === "tu-replica") return pagTest(par);
      if (t[0] === "g") return pagGrupo(t[1], orden);
      if (t[0] === "marcas") return pagMarcas();
      if (t[0] === "merece-la-pena") return pagMerece();
      if (t[0] === "guias") return t[1] ? pagGuia(t[1]) : pagGuias();
      if (t[0] === "normas") return t[1] ? pagNorma(t[1]) : pagNormas();
      if (t[0] === "donde-jugar") return t[1] ? pagDondeEn(t[1]) : pagDonde();
      if (t[0] === "sobre") return pagSobre();
      if (t[0] === "privacidad") return pagPrivacidad();
      if (t[0] === "configurador") return pagConfigurador();
      if (t[0] === "editar-videos") return pagEditar();
      if (t[0] === "tiro-en-seco") return pagTiro();
      return null;
    }
    function todasLasRutas() {
      const r = [""];
      D.productos.forEach((p) => r.push("p/" + p.id + "/"));
      D.categorias.forEach((c) => { const s = slug(c); r.push("c/" + s + "/"); sistemasDe(porCategoria(s)).forEach((x) => r.push("c/" + s + "/" + slug(x) + "/")); });
      Object.keys(D.marcas).forEach((m) => r.push("marca/" + m + "/"));
      Object.keys(PLAT).forEach((k) => { if (D.productos.some((p) => p.plataformas.includes(k))) r.push("compatibles/" + k + "/"); });
      r.push("anadir/", "colabora/", "ofertas/", "comparar/", "tu-replica/", "marcas/", "merece-la-pena/", "sobre/", "privacidad/", "configurador/", "editar-videos/", "tiro-en-seco/");
      GRUPOS.forEach((g) => r.push("g/" + g[0] + "/"));
      if (COMPAT) r.push("compatibilidades/", ...COMPAT_TEMAS.map((t) => "compatibilidades/" + t[0] + "/"));
      if (Object.keys(GUIAS).length) r.push("guias/", ...Object.keys(GUIAS).map((s) => "guias/" + s + "/"));
      if (Object.keys(NORMAS).length) r.push("normas/", ...Object.values(NORMAS).map((n) => "normas/" + n.slug + "/"));
      if (paisesCampos().length) r.push("donde-jugar/", ...paisesCampos().map(rutaCampos), ...Object.keys(CAMPOS_ES).map((s) => "donde-jugar/" + s + "/"));
      paresVs().forEach((_, k) => r.push("vs/" + k + "/"));
      return r;
    }
    const pie = () => `<div class="pie-cats">${D.categorias.map((c) => `<a href="${href("c/" + slug(c) + "/")}">${esc(CAT(c))}</a>`).join("")}</div>`;
    const tabbar = (actual) => [["", L("Explorar", "Explore"), "M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"], ["?buscar", L("Buscar", "Search"), "M10 3a7 7 0 0 1 5.6 11.2l5 5-1.4 1.4-5-5A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"],
...(Object.keys(GUIAS).length ? [["guias/", L("Guías", "Guides"), "M5 4h6a2 2 0 0 1 1 .3A2 2 0 0 1 13 4h6a2 2 0 0 1 2 2v13h-7a2 2 0 0 0-2 1.5A2 2 0 0 0 10 19H3V6a2 2 0 0 1 2-2zm0 2v11h5.500V6zm8.500 0v11H19V6z"]] : []),
["anadir/", L("Añadir", "Add"), "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z"], ["colabora/", L("Colabora", "Contribute"), "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-7 16c0-3.9 3.1-6 7-6s7 2.1 7 6z"]]
      .map(([r, t, d]) => `<a href="${r === "?buscar" ? href("") + "?buscar=1" : href(r)}" class="${actual === r ? "activo" : ""}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg><span>${t}</span></a>`).join("");

    // ---------- capa para IA: cada ficha en Markdown limpio ----------
    function markdown(p) {
      const g = compatibles(p);
      const tiendas = [...globalesDe(p), ...p.tiendas];
      const L = [`# ${p.nombre}`, "", `> ${p.descripcion || p.nombre} Ficha del catálogo de airsoft en español ${nombreWeb}.`, "",
        `- Marca: ${p.marca}`, `- Categoría: ${p.categoria}`, ...(p.sistema ? [`- Sistema: ${p.sistema}${SISTEMAS[p.sistema] ? " (" + SISTEMAS[p.sistema] + ")" : ""}`] : []),
        ...(p.material ? [`- Material: ${p.material}`] : []), ...(p.color ? [`- Color: ${p.color}`] : []),
        ...(p.plataformas.length ? [`- Plataforma: ${p.plataformas.map((x) => PLAT[x]).join("; ")}`] : []),
        `- Valoración de la comunidad: ${p.opiniones.length ? `${p.media.toFixed(1)}/5 (${plural(p.opiniones.length, "opinión", "opiniones")})` : "sin opiniones todavía"}`,
        ...filasFicha(p.ficha).map(([k, v]) => `- ${k}: ${v}`), ...(p.ficha && p.ficha.fuente ? [`- Fuente de la ficha técnica: ${p.ficha.fuente}`] : []),
        `- URL: ${absoluta("p/" + p.id + "/")}`, ""];
      if (p.web) { const w = p.web, li = (arr) => arr.map((x) => "- " + x[0]);
        L.push(`## ¿Merece la pena ${p.nombre}?`, ...(w.aa ? [`Opinión de ${CANAL}: ${w.aa[0]}`, ""] : []), w.v[0], "", "### Lo que más gusta", ...li(w.si), "", "### Fallos y pegas", ...li(w.no), "", "### ¿Para quién es?", w.para[0], "", `Resumen de ${nombreWeb} a partir de foros y reviews (no son votos de la web), actualizado el ${w.fecha}. Fuentes:`, ...w.f.map(([n, u]) => `- [${n}](${u})`), ""); }
      if (p.reviews.length) L.push("## Reviews en vídeo", ...p.reviews.map((v) => `- ${video(v.url).red}${v.autor ? " · " + v.autor : ""}: ${v.url}`), "");
      if (p.opiniones.length) L.push("## Opiniones de jugadores", ...p.opiniones.slice(-20).map((o) => `- ${o.estrellas}/5${o.nivel ? " (" + o.nivel + ")" : ""}${o.pros ? ". A favor: " + o.pros : ""}${o.contras ? ". En contra: " + o.contras : ""}${o.texto ? ". " + o.texto : ""}`), "");
      if (tiendas.length) L.push("## Dónde comprar", ...tiendas.map((t) => `- ${t.nombre}${t.precio ? " · " + t.precio : ""}${t.codigo ? " · código " + t.codigo : ""}${t.nota ? " · " + t.nota : ""}${urlSegura(t.url) ? ": " + t.url : ""}`), "");
      if (p.guias.length) L.push("## Fallos, arreglos y modificaciones", ...p.guias.slice(0, 20).map((g) => `- [${g.tipo}] ${g.titulo}${g.problema ? ". Problema: " + g.problema : ""}${g.solucion ? ". Solución: " + g.solucion : ""}${g.piezas.length || g.otras.length ? ". Piezas: " + [...g.piezas.map((id) => D.porId[id].nombre), ...g.otras].join("; ") : ""}${g.video ? ". Vídeo: " + g.video : ""}`), "");
      if (p.conf.length) L.push("## Compatibilidad confirmada en al menos 2 webs", ...p.conf.map((c) => `- ${nombreConf(c)}${c.nota ? " (" + c.nota + ")" : ""}. Fuentes: ${c.f.join(" , ")}`), "");
      if (p.noVale.length) L.push("## No es compatible con", ...p.noVale.map(([t, f]) => `- ${t[0]} Fuentes: ${f.join(" , ")}`), "");
      if (p.refs.length) L.push("## Piezas compatibles con referencia", ...p.refs.map((r) => `- ${r.id ? D.porId[r.id].nombre : r.marca + " " + r.nombre}${r.referencia ? " · ref. " + r.referencia : ""}${r.encaje ? " · " + r.encaje : ""}${r.verificado ? " · comprobado por " + nombreWeb : ""}`), "");
      if (p.piezasTop.length) L.push("## Piezas que más funcionan (según las builds de la comunidad)", ...p.piezasTop.slice(0, 10).map(({ id, n }) => `- ${D.porId[id].nombre}: en ${plural(n, "build")} · ${absoluta("p/" + id + "/")}`), "");
      if (p.builds.length) L.push("## Builds de la comunidad", ...p.builds.slice(0, 20).map((b) => `- ${b.nombre}${b.rol ? " (" + b.rol + ")" : ""}${b.fps ? " · " + b.fps + " FPS" : ""}${b.julios ? " · " + b.julios + " J" : ""}${b.utiles ? " · " + plural(b.utiles, "voto «me sirvió»", "votos «me sirvió»") : ""}: ${b.piezas.map((id) => D.porId[id].nombre).join(", ")}${b.nota ? ". " + b.nota : ""}`), "");
      const comp = Object.entries(g);
      if (comp.length) L.push("## Compatible con", ...comp.map(([cat, m]) => `- ${cat}: ${[...m.values()].slice(0, 12).map(({ o, nota }) => `${o.nombre} (${nota})`).join("; ")}`), "");
      const alt = parecidos(p); if (alt.length) L.push("## Alternativas", ...alt.map((o) => `- ${o.nombre}: ${absoluta("p/" + o.id + "/")}`), "");
      L.push("Compatibilidades orientativas, propuestas y moderadas por la comunidad: comprobar medidas y versiones antes de comprar.");
      return L.join("\n") + "\n";
    }
    const datosAbiertos = () => D.productos.map((p) => ({ id: p.id, nombre: p.nombre, marca: p.marca, modelo: p.modelo, categoria: p.categoria, sistema: p.sistema, material: p.material, color: p.color,
      plataformas: p.plataformas.map((x) => PLAT[x]), descripcion: p.descripcion, valoracion: p.opiniones.length ? +p.media.toFixed(2) : null, opiniones: p.opiniones.length,
      reviews: p.reviews.map((v) => v.url), url: absoluta("p/" + p.id + "/"), markdown: absoluta("p/" + p.id + "/index.md") }));

    return { construir, pagina, indexarFicha, parDeClave, sugerir, icono, markdown, datosAbiertos, SISTEMAS, todasLasRutas, pie, tabbar, href, absoluta, hrefIdioma, absIdioma, recurso, L, F, cuantos, EN, IDI, PRE, LOC, hayGuias: Object.keys(GUIAS).length > 0, hayNormas: Object.keys(NORMAS).length > 0, hayCampos: paisesCampos().length > 0, turnoVotacion, CAT, V, slug, norm, esc, conContenido, get datos() { return D; } };
  }

  // Lo aprobado en la Hoja, sin contar votos ni «me sirvió»: sirve para saber si una página ya generada está al día
  const huellaHoja = (d) => huella(JSON.stringify({ ...d, votos: 0, utiles: 0, avisos: 0 }));
  const api = { crear, huellaHoja, esc, slug, norm, marcaNorm, texto, enlace, clave, sistemaNorm };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.CatalogoNucleo = api;
})(typeof window !== "undefined" ? window : globalThis);
