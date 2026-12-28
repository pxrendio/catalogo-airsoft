/* Catálogo Airsoft — parte del navegador: carga lo aprobado en la Hoja, formularios y vídeos. */
(function () {
  "use strict";
  const CFG = window.CONFIG || {};
  // Idioma: lo marca la página (<html lang>); en la 404 sale de la URL (/en/…, /fr/…)
  const base = CFG.rutaBase || "/";
  const enUrl = (window.IDIOMAS_LISTA || []).find((x) => x[0] !== "es" && (location.pathname + "/").startsWith(base + x[0] + "/"));
  CFG.idioma = document.body.dataset.ruta === "auto" ? (enUrl ? enUrl[0] : "es") : document.documentElement.lang || "es";
  const N = window.CatalogoNucleo.crear(CFG, window.CATALOGO_BASE);
  const { L, F } = N;
  const { esc, norm } = window.CatalogoNucleo;
  const main = document.getElementById("app");
  let orden = "relevancia";

  // El catálogo de AirsoftZone pesa 1,6 MB: solo se descarga al buscar, comparar, filtrar o rellenar un formulario que lo use.
  // Las páginas ya vienen pintadas de fábrica, así que leer una ficha o una guía no lo necesita.
  let remoto = null, completo = !!window.AIRSOFTZONE, cargando = null, tocado = false;
  function conCatalogo() {
    const url = document.body.dataset.catalogo;
    if (completo || !url) return Promise.resolve();
    return cargando || (cargando = new Promise((ok, mal) => {
      const s = document.createElement("script"); s.src = url;
      s.onload = () => { completo = true; N.construir(remoto); ok(); };
      s.onerror = () => { cargando = null; s.remove(); mal(new Error("No se pudo cargar el catálogo")); };
      document.head.appendChild(s);
    }));
  }
  // Parámetros que cambian la página (?q=, ?ids=, filtros…). Los que añaden Instagram, Google y compañía no cuentan.
  const hayParams = [...new URLSearchParams(location.search).keys()].some((k) => !/^(utm_\w+|fbclid|gclid|ttclid|igsh|igshid|si)$/i.test(k));

  // Ruta actual: la pone el generador en <body data-ruta>, o sale de la URL (#/... en vista previa, o 404 → ruta real)
  function rutaActual() {
    if (CFG.modoHash) return location.hash.replace(/^#\/?/, "");
    const b = document.body.dataset.ruta;
    if (b != null && b !== "auto") return b + location.search;
    return decodeURIComponent(location.pathname.slice(base.length + N.PRE.length)) + location.search;
  }

  function pintar(forzar) {
    const pag = N.pagina(rutaActual(), orden);
    // Las fichas de tienda y las listas de piezas ya vienen pintadas, pero sus datos no se cargan aquí: se dejan como están
    if (!pag && !forzar && document.body.dataset.prerender && !hayParams) { document.body.dataset.prerender = ""; activar(); return; }
    if (!pag) { main.innerHTML = `<div class="vacio"><h1>${L("No encontrado", "Not found")}</h1>${L("Esta página no existe (todavía).", "This page doesn't exist (yet).")}<br><br><a class="boton" href="${N.href("anadir/")}">${L("Añadir producto", "Add a product")}</a></div>`; return; }
    if (forzar || !document.body.dataset.prerender || hayParams) { main.innerHTML = pag.html; document.title = pag.titulo; }
    document.body.dataset.prerender = "";
    activar();
  }

  // Normas por país: resalta el país elegido en el selector (localStorage «pais», código ISO en minúsculas)
  function marcarPais() {
    let k = ""; try { k = (localStorage.getItem("pais") || "").toLowerCase(); } catch (e) { /* sin permiso para guardar */ }
    main.querySelectorAll("[data-pais]").forEach((f) => f.classList.toggle("mio", f.dataset.pais === k));
    const caja = document.getElementById("tu-pais"), enlace = main.querySelector("tr.mio a");
    if (caja) { caja.hidden = !enlace; if (enlace) { const a = caja.querySelector("a"); a.href = enlace.href; a.textContent = enlace.textContent; } }
  }
  document.addEventListener("pais", marcarPais);

  function activar() {
    // Filtros: se aplican al cambiar cualquier desplegable
    main.querySelectorAll(".filtros-form select").forEach((s) => s.onchange = () => s.form.submit());
    // "Añadir dato" desde una ficha: rellena marca y modelo
    const completar = new URLSearchParams(location.search).get("completar");
    const fp = main.querySelector('form[data-tipo="productos"]');
    if (completar && fp && N.datos.porId[completar]) { const p = N.datos.porId[completar];
      fp.marca.value = p.marca; fp.modelo.value = p.modeloOrig || p.modelo; fp.categoria.value = p.categoria; fp.sistema.value = p.sistema;
      p.plataformas.forEach((k) => { const c = fp.querySelector(`input[value="${k}"]`); if (c) c.checked = true; }); fp.material.focus(); }
    marcarPais();
    const sel = document.getElementById("orden");
    if (sel) sel.onchange = (e) => { orden = e.target.value; conCatalogo().then(() => pintar(true)).catch(() => {}); };
    // Vídeos de YouTube: se cargan al pulsar (la página va mucho más rápida)
    main.querySelectorAll("button.yt").forEach((b) => b.onclick = () => {
      b.parentElement.classList.add("cargado"); if (b.classList.contains("emb")) b.parentElement.parentElement.classList.add("ancho");
      b.outerHTML = `<iframe src="${esc(b.dataset.src)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen scrolling="no" title="Review"></iframe>`;
    });
    main.querySelectorAll(".selector-estrellas").forEach((s) => {
      const input = s.parentElement.querySelector(`input[name="${s.dataset.campo}"]`);
      s.querySelectorAll("button").forEach((b) => b.onclick = () => {
        input.value = b.dataset.v;
        s.querySelectorAll("button").forEach((x) => x.classList.toggle("on", +x.dataset.v <= +b.dataset.v));
      });
    });
    main.querySelectorAll("form.formulario").forEach((f) => {
      const a = 2 + Math.floor(Math.random() * 7), b = 1 + Math.floor(Math.random() * 5);
      f.dataset.suma = a + b; f.dataset.t = Date.now();
      const s = f.querySelector(".suma");
      if (s) s.innerHTML = `<label>${L("¿Cuánto es", "What is")} ${a} + ${b}? <span class="ayuda">${L("(para frenar a los bots)", "(to stop bots)")}</span><input name="_r" inputmode="numeric" required></label>`;
      f.onsubmit = (e) => { e.preventDefault(); enviar(f); };
    });
    ponerAviso();
    activarCalc();
    activarComparador();
    activarBuilds();
    activarSoldado();
    activarTest();
    activarCarruseles();
    document.querySelectorAll('.busca input[name="q"]').forEach(activarBusqueda);
    // Lista de productos de los formularios: son miles de opciones, se crea al entrar en el campo
    main.querySelectorAll('input[list="lista-productos"]').forEach((i) => i.addEventListener("focus", () => conCatalogo().then(() => {
      if (document.getElementById("lista-productos")) return;
      const dl = document.createElement("datalist"); dl.id = "lista-productos";
      dl.innerHTML = N.datos.productos.map((o) => `<option value="${esc(o.nombre)}">`).join("");
      document.body.appendChild(dl);
    }).catch(() => {})));
  }

  // ---------- calculadora de FPS a julios (guía) ----------
  function activarCalc() {
    const c = document.getElementById("calc-fps"); if (!c) return;
    const calcular = () => { const v = parseFloat(c.fps.value) * 0.3048, j = 0.5 * (+c.g.value / 1000) * v * v;
      c.querySelector("output").innerHTML = v > 0 ? `<b>${N.IDI === "en" ? j.toFixed(2) : j.toFixed(2).replace(".", ",")} J</b>${j > 3.5 ? " " + L("Pasa del límite legal en España (3,5 J).", "Over Spain's legal limit (3.5 J).") : ""}` : "<b>–</b>"; };
    c.oninput = calcular; c.onsubmit = (e) => e.preventDefault(); calcular();
  }

  // ---------- builds: elegir piezas del catálogo y votar «me sirvió» ----------
  function activarBuilds() {
    main.querySelectorAll('form[data-tipo="builds"], form[data-tipo="guias"]').forEach((f) => {
      const ids = [], ul = f.querySelector(".chips"), inp = f.buscar_pieza, msg = f.querySelector(".msg");
      const pintarChips = () => {
        f.piezas.value = ids.join(",");
        ul.innerHTML = ids.map((id) => `<li>${esc(N.datos.porId[id].nombre)} <button type="button" data-id="${esc(id)}" aria-label="${L("Quitar", "Remove")}">✕</button></li>`).join("");
        ul.querySelectorAll("button").forEach((b) => b.onclick = () => { ids.splice(ids.indexOf(b.dataset.id), 1); pintarChips(); });
      };
      const anadir = async (avisar) => {
        await conCatalogo().catch(() => {});
        const o = N.datos.productos.find((x) => norm(x.nombre) === norm(inp.value));
        if (!o) { if (avisar && inp.value.trim()) msg.innerHTML = `<div class="aviso error">${esc(L("Elige la pieza de la lista. Si no está, añádela antes en «Añadir producto».", "Pick the part from the list. If it's missing, add it first under \"Add a product\"."))}</div>`; return; }
        msg.innerHTML = "";
        if (o.id !== f.producto.value && !ids.includes(o.id) && ids.length < 20) ids.push(o.id);
        inp.value = ""; pintarChips();
      };
      f.querySelector(".anadir-pieza").onclick = () => anadir(true);
      inp.onchange = () => anadir(false);
      inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); anadir(true); } };
      f.addEventListener("reset", () => setTimeout(() => { ids.length = 0; pintarChips(); }));
    });
    // Chips «Todo / Review / Prueba de tiro…»: filtran la lista que va justo después
    main.querySelectorAll(".chips-tipo").forEach((c) => {
      const lista = c.nextElementSibling;
      c.querySelectorAll("button").forEach((b) => b.onclick = () => {
        c.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
        lista.querySelectorAll(":scope > [data-t]").forEach((x) => { x.hidden = !!b.dataset.filtro && x.dataset.t !== b.dataset.filtro; });
      });
    });
    main.querySelectorAll("[data-util]").forEach((b) => {
      const k = "util-" + b.dataset.util;
      if (localStorage.getItem(k)) { b.classList.add("on"); const n = b.querySelector(".n"); if (!+n.textContent) n.textContent = "1"; }
      b.onclick = async () => {
        if (localStorage.getItem(k)) return;
        localStorage.setItem(k, "1"); b.classList.add("on");
        const n = b.querySelector(".n"); n.textContent = (+n.textContent || 0) + 1;
        if (CFG.urlHoja) try { await fetch(CFG.urlHoja, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ tipo: "utiles", datos: { build: b.dataset.util }, _t: 9999 }) }); } catch (e) {}
      };
    });
  }

  // ---------- menú del soldado: el abanico empieza a abrirse si dejas el ratón un momento sobre la pieza ----------
  function activarSoldado() {
    const fig = main.querySelector(".soldado"); if (!fig) return;
    let actual = null, espera = 0, cierre = 0, tactil = false;
    const abrir = (k) => {
      clearTimeout(cierre); actual = k;
      fig.classList.toggle("enfoque", !!k);
      fig.querySelectorAll(".zona").forEach((z) => z.classList.toggle("activo", z.dataset.zona === k));
      fig.querySelectorAll(".abanico").forEach((f) => f.classList.toggle("abierto", f.dataset.zona === k));
    };
    const cerrarLuego = () => { clearTimeout(espera); clearTimeout(cierre); cierre = setTimeout(() => abrir(null), 300); };
    fig.querySelectorAll(".zona").forEach((z) => {
      z.addEventListener("pointerenter", (e) => { if (e.pointerType !== "mouse") return; tactil = false; clearTimeout(cierre); clearTimeout(espera);
        if (actual && actual !== z.dataset.zona) abrir(null);
        espera = setTimeout(() => abrir(z.dataset.zona), 180); }); // hay que dejarlo un poco: pasar de largo no abre nada
      z.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") cerrarLuego(); });
      z.addEventListener("focus", () => { if (z.matches(":focus-visible")) abrir(z.dataset.zona); }); // solo con teclado
      z.addEventListener("pointerdown", (e) => { tactil = e.pointerType !== "mouse"; });
      z.addEventListener("click", (e) => { if (tactil && actual !== z.dataset.zona) { e.preventDefault(); clearTimeout(espera); abrir(z.dataset.zona); } });
    });
    fig.querySelectorAll(".abanico").forEach((f) => { f.addEventListener("mouseenter", () => clearTimeout(cierre)); f.addEventListener("mouseleave", cerrarLuego); });
    document.addEventListener("click", (e) => { if (!fig.contains(e.target)) abrir(null); });
  }

  // ---------- test de réplica ideal: una pregunta cada vez; al elegir, pasa sola a la siguiente ----------
  // ---------- carruseles: flechas y arrastrar con el ratón en PC ----------
  function activarCarruseles() {
    main.querySelectorAll(".carrusel").forEach((c) => {
      if (c.dataset.vivo) return; c.dataset.vivo = "1";
      const caja = document.createElement("div"); caja.className = "carrusel-caja";
      c.parentNode.insertBefore(caja, c); caja.appendChild(c);
      const boton = (lado, txt) => { const b = document.createElement("button"); b.type = "button"; b.className = "flecha " + lado; b.setAttribute("aria-label", txt);
        b.innerHTML = `<svg viewBox="0 0 24 24"><path d="${lado === "izq" ? "M15.4 5.4 14 4l-8 8 8 8 1.4-1.4L8.8 12z" : "M8.6 5.4 10 4l8 8-8 8-1.4-1.4 6.6-6.6z"}"/></svg>`;
        b.onclick = () => c.scrollBy({ left: (lado === "izq" ? -1 : 1) * c.clientWidth * 0.9, behavior: "smooth" }); caja.appendChild(b); return b; };
      const izq = boton("izq", L("Anteriores", "Previous")), der = boton("der", L("Siguientes", "Next"));
      const ver = () => { izq.hidden = c.scrollLeft < 20; der.hidden = c.scrollLeft + c.clientWidth >= c.scrollWidth - 8; };
      c.addEventListener("scroll", ver, { passive: true }); addEventListener("resize", ver); ver();
      let x0 = 0, s0 = 0, movido = false, abajo = false;
      c.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; abajo = true; movido = false; x0 = e.clientX; s0 = c.scrollLeft; });
      addEventListener("pointermove", (e) => { if (!abajo) return; const d = e.clientX - x0;
        if (!movido && Math.abs(d) > 5) { movido = true; c.classList.add("arrastrando"); }
        if (movido) { c.scrollLeft = s0 - d; e.preventDefault(); } });
      addEventListener("pointerup", () => { if (!abajo) return; abajo = false;
        if (movido) { c.classList.remove("arrastrando"); setTimeout(() => (movido = false), 0); } });
      c.addEventListener("click", (e) => { if (movido) { e.preventDefault(); e.stopPropagation(); } }, true);
      c.addEventListener("dragstart", (e) => e.preventDefault());
      if (c.classList.contains("novedades")) pasarSolo(c, caja);
    });
  }

  // «Lo último»: pasa solo cada 4 s mientras se ve. Se para con el ratón o el foco encima, y del todo en cuanto lo mueves tú.
  function pasarSolo(c, caja) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; }, { threshold: 0.6 }); io.observe(c);
    const parar = () => { clearInterval(reloj); io.disconnect(); };
    const reloj = setInterval(() => {
      if (!c.isConnected) return parar();
      if (!visible || document.hidden || caja.matches(":hover, :focus-within")) return;
      const paso = c.children.length > 1 ? c.children[1].offsetLeft - c.children[0].offsetLeft : 0;
      const fin = c.scrollLeft + c.clientWidth >= c.scrollWidth - 8;
      c.scrollTo({ left: fin ? 0 : c.scrollLeft + paso, behavior: "smooth" });
    }, 4000);
    ["pointerdown", "touchstart", "wheel", "keydown"].forEach((ev) => caja.addEventListener(ev, parar, { passive: true, once: true }));
  }

  function activarTest() {
    const f = main.querySelector("form.test"); if (!f) return;
    const ps = [...f.querySelectorAll(".test-p")], barra = f.querySelector(".test-barra i"), paso = f.querySelector(".test-paso"), atras = f.querySelector(".test-atras");
    let i = 0;
    const ver = () => { ps.forEach((p, j) => p.hidden = j !== i); barra.style.width = (i / ps.length * 100) + "%"; paso.textContent = `${i + 1} / ${ps.length}`; atras.style.visibility = i ? "visible" : "hidden"; };
    f.addEventListener("change", () => {
      if (i < ps.length - 1) { i++; ver(); return; }
      barra.style.width = "100%";
      const q = new URLSearchParams(new FormData(f)).toString();
      setTimeout(() => { location.href = N.href("tu-replica/") + "?" + q; }, 150);
    });
    atras.onclick = () => { if (i) { i--; ver(); } };
    ver();
  }

  // ---------- búsqueda al escribir: sugerencias debajo de cualquier buscador ----------
  function activarBusqueda(input) {
    if (!input || input.dataset.vivo) return; input.dataset.vivo = "1"; input.setAttribute("autocomplete", "off");
    const caja = input.closest(".busca"); let panel = null, t = 0, sel = -1;
    const cerrar = () => { if (panel) panel.remove(); panel = null; sel = -1; };
    const pintarSug = () => {
      const q = input.value.trim();
      if (!q) return cerrar();
      if (!completo) conCatalogo().then(() => { if (document.activeElement === input) pintarSug(); }).catch(cerrar);
      const res = completo ? N.sugerir(q, 8) : [];
      if (!panel) { panel = document.createElement("div"); panel.className = "sugerencias"; panel.setAttribute("role", "listbox"); caja.appendChild(panel); }
      const todos = N.href("") + "?q=" + encodeURIComponent(q);
      panel.innerHTML = (res.length ? res.map((p) => `<a role="option" href="${N.href("p/" + p.id + "/")}">${N.icono(p.categoria, "s")}<span><b>${esc(p.modelo)}</b><span class="s">${esc(N.V(p.marca))} · ${esc(N.CAT(p.categoria))}</span></span></a>`).join("")
        : !completo ? `<p class="s">${L("Cargando…", "Loading…")}</p>` : `<p class="s">${L("Nada parecido todavía.", "Nothing similar yet.")} <a href="${N.href("anadir/")}">${L("Añádelo", "Add it")}</a></p>`) +
        `<a class="todos" href="${todos}">${L("Ver todos los resultados de", "See all results for")} «${esc(q)}»</a>`;
      sel = -1;
    };
    input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(pintarSug, 80); });
    input.addEventListener("focus", () => { conCatalogo().catch(() => {}); if (input.value.trim()) pintarSug(); });
    input.addEventListener("keydown", (e) => {
      if (!panel) return; const ops = [...panel.querySelectorAll("a")];
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + ops.length) % ops.length; ops.forEach((a, i) => a.classList.toggle("on", i === sel)); }
      else if (e.key === "Enter" && sel >= 0) { e.preventDefault(); location.href = ops[sel].href; }
      else if (e.key === "Escape") cerrar();
    });
    document.addEventListener("click", (e) => { if (!caja.contains(e.target)) cerrar(); });
  }

  // ---------- comparador: hasta 3 productos guardados en este navegador ----------
  const leerComp = () => { try { return (JSON.parse(localStorage.getItem("comparar") || "[]") || []).filter((id) => !completo || N.datos.porId[id]).slice(0, 3); } catch (e) { return []; } };
  const guardarComp = (l) => { localStorage.setItem("comparar", JSON.stringify(l.slice(0, 3))); pintarBarraComp(); };
  const urlComp = (l) => N.href("comparar/") + "?ids=" + l.map(encodeURIComponent).join(",");
  function pintarBarraComp() {
    let b = document.getElementById("barra-comparar"); const l = leerComp();
    const enComparar = /comparar\/?$/.test(location.pathname) || /^#\/comparar/.test(location.hash);
    if (!l.length || enComparar) { if (b) b.remove(); return; }
    document.querySelectorAll(".btn-comparar").forEach((x) => x.classList.toggle("on", l.includes(x.dataset.comparar)));
    if (!l.every((id) => N.datos.porId[id])) { conCatalogo().then(pintarBarraComp).catch(() => {}); return; } // faltan los nombres
    if (!b) { b = document.createElement("div"); b.id = "barra-comparar"; b.className = "barra-comparar"; document.body.appendChild(b); }
    b.innerHTML = `<span class="s">${l.map((id) => esc(N.datos.porId[id].modelo)).join(" · ")}</span>` +
      (l.length > 1 ? `<a class="pill" href="${urlComp(l)}">${L("Comparar", "Compare")} (${l.length})</a>` : `<span class="s">${L("Elige otro para comparar", "Pick another to compare")}</span>`) +
      `<button type="button" class="cerrar" aria-label="${L("Vaciar", "Clear")}">✕</button>`;
    b.querySelector(".cerrar").onclick = () => guardarComp([]);
  }
  function activarComparador() {
    main.querySelectorAll(".btn-comparar").forEach((x) => x.onclick = () => {
      let l = leerComp(); const id = x.dataset.comparar;
      l = l.includes(id) ? l.filter((y) => y !== id) : [...l.filter((y) => y !== id), id].slice(-3);
      guardarComp(l);
    });
    const enPagina = () => new URLSearchParams(CFG.modoHash ? location.hash.split("?")[1] || "" : location.search).get("ids");
    main.querySelectorAll("[data-quitar]").forEach((x) => x.onclick = () => {
      const l = String(enPagina() || "").split(",").filter((y) => y && y !== x.dataset.quitar); guardarComp(l); location.href = urlComp(l);
    });
    const fa = main.querySelector("form.anadir-comp");
    if (fa) fa.onsubmit = async (e) => { e.preventDefault(); await conCatalogo().catch(() => {});
      const o = N.datos.productos.find((p) => norm(p.nombre) === norm(fa.anadir_comp.value)); if (!o) return;
      const l = [...String(enPagina() || leerComp().join(",")).split(",").filter(Boolean), o.id].filter((v, i, a) => a.indexOf(v) === i).slice(-3);
      guardarComp(l); location.href = urlComp(l); };
    if (fa) fa.anadir_comp.onchange = () => fa.requestSubmit();
    // Votación de la semana: la página puede llevar días generada; aquí se enseña la pareja que toca hoy
    const semanas = main.querySelectorAll(".votacion-semana");
    semanas.forEach((d, i) => { d.hidden = i !== N.turnoVotacion(semanas.length); });
    // Voto «¿Cuál elegirías?»: uno por comparación en este navegador
    main.querySelectorAll(".votar").forEach((s) => {
      const k = s.dataset.comparacion, ya = localStorage.getItem("voto-" + k);
      if (ya) s.classList.add("votado");
      s.querySelectorAll("[data-votar]").forEach((b) => { if (b.dataset.votar === ya) b.classList.add("mio");
        b.onclick = async () => {
          if (localStorage.getItem("voto-" + k)) return;
          localStorage.setItem("voto-" + k, b.dataset.votar); s.classList.add("votado"); b.classList.add("mio");
          b.dataset.n = +b.dataset.n + 1; // el resultado se ve al momento, sin esperar a la Hoja
          const bs = [...s.querySelectorAll("[data-votar]")], total = bs.reduce((a, x) => a + +x.dataset.n, 0);
          bs.forEach((x) => { const pc = Math.round(x.dataset.n * 100 / total) + "%"; x.querySelector("i").style.width = pc; x.querySelector(".s").textContent = pc.replace("%", " %"); });
          s.querySelector("p.s").textContent = L(`¡Gracias por votar! ${total} ${total === 1 ? "voto" : "votos"}.`, F`Thanks for voting! Votes: ${total}.`);
          if (CFG.urlHoja) try { await fetch(CFG.urlHoja, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ tipo: "votos", datos: { comparacion: k, eleccion: b.dataset.votar }, _t: 9999 }) }); } catch (e) {}
        }; });
    });
    pintarBarraComp();
  }

  // El campo «avísame cuando se publique» solo sale si la Hoja puede mandar el correo
  const ponerAviso = () => main.querySelectorAll(".aviso-correo").forEach((l) => { l.hidden = !(remoto && remoto.avisos === true); });

  async function enviar(f) {
    const msg = f.querySelector(".msg");
    const aviso = (t, error) => { msg.innerHTML = `<div class="aviso ${error ? "error" : ""}">${esc(t)}</div>`; };
    const datos = {};
    for (const [k, v] of new FormData(f).entries()) datos[k] = datos[k] ? datos[k] + "," + v : v;
    if (datos.web) return; // trampa para bots
    // Limpieza (errores humanos y cosas maliciosas): sin etiquetas HTML ni caracteres raros, enlaces válidos, marca en mayúsculas
    const C = window.CatalogoNucleo, LARGOS = { descripcion: 1000, texto: 1500, nota: 600, problema: 800, solucion: 1500, piezas_ref: 1500 };
    Object.keys(datos).forEach((k) => { if (!["web", "_r"].includes(k)) datos[k] = C.texto(datos[k], LARGOS[k] || 300); });
    if (datos.marca) datos.marca = C.marcaNorm(datos.marca);
    if (datos.sistema) datos.sistema = C.sistemaNorm(datos.sistema);
    if (datos.codigo) datos.codigo = datos.codigo.replace(/\s/g, "").toUpperCase();
    for (const k of ["url", "enlace_compra", "review", "media", "video"]) {
      if (!datos[k]) continue;
      const u = C.enlace(datos[k]);
      if (!u) return aviso(L("Ese enlace no es válido. Cópialo entero desde el navegador (https://…).", "That link isn't valid. Copy the full link from your browser (https://…)."), true);
      datos[k] = u;
    }
    const esVideo = (u) => /(youtube\.com|youtu\.be|tiktok\.com|instagram\.com|facebook\.com|fb\.watch)\//i.test(u);
    if ((f.dataset.tipo === "reviews" && datos.url && !esVideo(datos.url)) || (datos.review && !esVideo(datos.review)))
      return aviso(L("La review tiene que ser un vídeo de YouTube, TikTok, Instagram o Facebook.", "The review must be a YouTube, TikTok, Instagram or Facebook video."), true);
    const enlacesEnTexto = ((datos.texto || "") + " " + (datos.descripcion || "") + " " + (datos.pros || "") + " " + (datos.contras || "") + " " + (datos.nota || "") + " " + (datos.problema || "") + " " + (datos.solucion || "") + " " + (datos.piezas_ref || "")).match(/https?:\/\/|www\./gi);
    if (enlacesEnTexto && enlacesEnTexto.length > 1) return aviso(L("Quita los enlaces del texto (para evitar spam). Usa los campos de enlace.", "Please remove links from the text (to avoid spam). Use the link fields."), true);
    if (f.dataset.tipo === "productos" && (!datos.marca || !datos.modelo)) return aviso(L("Falta la marca o el modelo.", "Brand or model is missing."), true);
    if (f.querySelector(".suma") && +datos._r !== +f.dataset.suma) return aviso(L("La suma no es correcta.", "That sum isn't right."), true);
    if (Date.now() - +f.dataset.t < 3000) return aviso(L("Demasiado rápido, inténtalo de nuevo.", "Too fast, please try again."), true);
    if (f.dataset.tipo === "opiniones" && !datos.estrellas) return aviso(L("Elige una puntuación de 1 a 5 estrellas.", "Pick a rating from 1 to 5 stars."), true);
    if (["productos", "compatibilidades"].includes(f.dataset.tipo)) await conCatalogo().catch(() => {}); // para saber si ya existe
    if (f.dataset.tipo === "compatibilidades") {
      const o = N.datos.productos.find((x) => norm(x.nombre) === norm(datos.buscar_b));
      if (o) { datos.producto_b = o.id; delete datos.pieza_marca; }
      else { // pieza que aún no está en el catálogo: vale con nombre, marca y (mejor) referencia
        if (!datos.pieza_marca) return aviso(L("Esa pieza no está en la lista: pon su marca (y si puedes, la referencia).", "That part isn't in the list: add its brand (and the reference if you can)."), true);
        datos.pieza_nombre = datos.buscar_b; datos.pieza_marca = C.marcaNorm(datos.pieza_marca);
      }
      if (datos.referencia) datos.referencia = datos.referencia.replace(/\s+/g, " ").toUpperCase();
    }
    if (f.dataset.tipo === "guias" && datos.video && !esVideo(datos.video)) return aviso(L("El vídeo tiene que ser de YouTube, TikTok, Instagram o Facebook.", "The video must be from YouTube, TikTok, Instagram or Facebook."), true);
    if (f.dataset.tipo === "builds") {
      if (!datos.piezas) return aviso(L("Añade al menos una pieza de la lista.", "Add at least one part from the list."), true);
      for (const [k, max] of [["fps", 800], ["julios", 10]]) {
        if (!datos[k]) continue;
        const x = parseFloat(datos[k].replace(",", "."));
        if (!(x > 0 && x <= max)) return aviso(k === "fps" ? L("Los FPS tienen que ser un número (ej.: 400).", "FPS must be a number (e.g. 400).") : L("Los julios tienen que ser un número (ej.: 1,5).", "Joules must be a number (e.g. 1.5)."), true);
        datos[k] = String(x);
      }
    }
    const cajaAviso = f.querySelector(".aviso-correo"); // el correo va aparte de los datos que se publican
    const avisar = cajaAviso && !cajaAviso.hidden && datos.correo ? { correo: datos.correo, idioma: document.documentElement.lang, nombre: cajaAviso.dataset.producto } : undefined;
    ["web", "_r", "buscar_b", "buscar_pieza", "correo"].forEach((k) => delete datos[k]);
    // El mismo envío dos veces (doble clic, recargar) no se manda otra vez
    const huella = f.dataset.tipo + JSON.stringify(datos);
    if (sessionStorage.getItem("ultimo-envio") === huella) return aviso(L("Esto ya lo has enviado. ¡Gracias!", "You've already sent this. Thanks!"));
    // Producto que ya existe (aunque esté escrito distinto): se suma a su ficha en vez de crear otro
    let yaExiste = null;
    if (f.dataset.tipo === "productos") yaExiste = N.datos.productos.find((p) => C.clave(p.marca + (p.modeloOrig || p.modelo)) === C.clave(datos.marca + datos.modelo));
    if (!CFG.urlHoja) return aviso(L("Los envíos se activarán muy pronto. ¡Gracias!", "Submissions will open very soon. Thanks!"), true);
    const boton = f.querySelector("button[type=submit]"); boton.disabled = true;
    try {
      await fetch(CFG.urlHoja, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ tipo: f.dataset.tipo, datos, aviso: avisar, _t: Date.now() - +f.dataset.t }) });
      sessionStorage.setItem("ultimo-envio", huella);
      f.reset(); f.querySelectorAll(".selector-estrellas button").forEach((x) => x.classList.remove("on"));
      aviso(yaExiste ? L(`¡Recibido! «${yaExiste.nombre}» ya estaba en el catálogo: lo que has puesto se añadirá a su ficha cuando lo revisemos.`, F`Got it! "${yaExiste.nombre}" was already in the catalogue: your info will be added to its page once reviewed.`)
        : avisar ? L("¡Recibido! Lo revisamos y te avisamos por correo cuando se publique.", "Got it! We'll review it and email you when it's live.")
        : L("¡Recibido! Lo revisamos y saldrá publicado en breve.", "Got it! We'll review it and it will go live shortly."));
    } catch (err) { aviso(L("No se ha podido enviar. Prueba otra vez en un rato.", "Couldn't send it. Please try again in a while."), true); }
    boton.disabled = false;
  }

  // Votos y «me sirvió» recientes: se actualizan en la página sin repintarla
  function ponerVotos(d) {
    main.querySelectorAll(".votar").forEach((s) => {
      const v = (d.votos || {})[s.dataset.comparacion]; if (!v) return;
      const bs = [...s.querySelectorAll("[data-votar]")], total = bs.reduce((a, b) => a + Math.max(+v[b.dataset.votar] || 0, +b.dataset.n), 0);
      if (!total) return;
      bs.forEach((b) => { b.dataset.n = Math.max(+v[b.dataset.votar] || 0, +b.dataset.n);
        const pc = Math.round(b.dataset.n * 100 / total); b.querySelector("i").style.width = pc + "%"; b.querySelector(".s").textContent = pc + " %"; });
      s.querySelector("p.s").textContent = N.cuantos(total, "voto", "vote");
    });
    main.querySelectorAll("[data-util]").forEach((b) => { const n = +(d.utiles || {})[b.dataset.util] || 0, t = b.querySelector(".n"); if (n > +t.textContent) t.textContent = n; });
  }

  // Arranque. Página normal: ya viene pintada, solo se activa. Búsquedas, filtros, comparador y fichas nuevas (404): hace falta el catálogo entero.
  let guardado = null;
  const guardadoEn = "catalogo-remoto" + (N.IDI === "es" ? "" : "-" + N.IDI); // cada idioma trae sus traducciones
  try { guardado = JSON.parse(localStorage.getItem(guardadoEn) || "null"); } catch (e) {}
  remoto = guardado;
  N.construir(guardado);
  const auto = document.body.dataset.ruta === "auto", necesita = !CFG.modoHash && (auto || hayParams);
  const arrancar = (forzar) => {
    pintar(forzar);
    if (/[?&]buscar=1/.test(location.search)) { const b = main.querySelector(".busca input"); if (b) { b.focus(); b.scrollIntoView({ block: "center" }); } }
  };
  if (necesita) {
    if (auto || !document.body.dataset.ruta) main.innerHTML = `<div class="vacio">${L("Cargando…", "Loading…")}</div>`;
    conCatalogo().then(() => arrancar(true)).catch(() => { main.innerHTML = `<div class="vacio">${L("No se ha podido cargar. Prueba otra vez en un rato.", "Couldn't load. Please try again in a while.")}</div>`; });
  } else arrancar(false);
  main.addEventListener("input", (e) => { if (e.target.closest("form.formulario")) tocado = true; });
  main.addEventListener("click", (e) => { if (e.target.closest("form.formulario, button.yt")) tocado = true; });
  if (CFG.modoHash) window.addEventListener("hashchange", () => { pintar(true); scrollTo(0, 0); });
  if (CFG.urlHoja) {
    fetch(CFG.urlHoja + "?accion=datos&idioma=" + N.IDI).then((r) => r.json()).then((d) => {
      const nuevo = JSON.stringify(d), igual = nuevo === JSON.stringify(guardado);
      remoto = d;
      try { localStorage.setItem(guardadoEn, nuevo); } catch (e) {}
      if (necesita || CFG.modoHash) { if (!igual) return conCatalogo().then(() => { N.construir(d); if (!tocado) pintar(true); }); return; }
      if (completo) N.construir(d);
      ponerVotos(d); ponerAviso();
      // ¿Se ha aprobado algo después de generar esta página? Solo entonces se repinta (nunca si estás escribiendo o viendo un vídeo)
      if (window.CatalogoNucleo.huellaHoja(d) === document.body.dataset.hoja || /^(guias|normas|donde-jugar|compatibilidades|sobre|privacidad|colabora|anadir|editar-videos|configurador|tiro-en-seco)\//.test(document.body.dataset.ruta)) return;
      return conCatalogo().then(() => { if (!tocado) pintar(true); });
    }).catch((e) => console.warn("No se pudo leer la hoja", e));
  }
})();

// ---------- «Ver original» / «Ver traducción» ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest(".ver-original"); if (!b) return;
  [...b.closest(".traducido").children].slice(0, 2).forEach((d) => { d.hidden = !d.hidden; });
  const t = b.textContent; b.textContent = b.dataset.otro; b.dataset.otro = t;
});

// ---------- botón modo claro / noche ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest(".tema"); if (!b) return;
  const claro = document.documentElement.classList.toggle("claro");
  try { localStorage.setItem("tema", claro ? "claro" : "noche"); } catch (err) {}
});
