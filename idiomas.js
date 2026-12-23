/* Selector 🌐 de idioma y país (cabecera). Los enlaces de idioma ya vienen en el HTML; aquí se añaden los países, el buscador
 * y la sugerencia del idioma del navegador. Nunca redirige solo: el visitante elige.
 * El país se guarda en localStorage «pais» (ISO de 2 letras) y avisa con el evento «pais» en document. */
(function () {
  "use strict";
  const LISTA = window.IDIOMAS_LISTA, PAISES = window.PAISES, caja = document.querySelector(".idiomas"); if (!caja || !LISTA) return;
  const IDI = document.documentElement.lang || "es", { L } = window.Traductor(IDI, (window.IDIOMAS || {})[IDI]);
  const leer = (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }, guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const hay = (i) => LISTA.some((x) => x[0] === i), limpio = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  // En una página 404 pintada por app.js el enlace no sabe la ruta: se calcula con la dirección actual
  const base = (window.CONFIG || {}).rutaBase || "/", auto = document.body.dataset.ruta === "auto";
  const enlace = (i) => {
    if (!auto) return caja.querySelector(`a[hreflang="${i}"]`).getAttribute("href") + location.search;
    const r = location.pathname.slice(base.length).replace(new RegExp("^(" + LISTA.slice(1).map((x) => x[0]).join("|") + ")(/|$)"), "");
    return base + (i === "es" ? "" : i + "/") + r + location.search; };
  const ir = (i) => { guardar("idioma", i); if (i !== IDI) location.href = enlace(i); else caja.open = false; };
  caja.querySelectorAll("a[hreflang]").forEach((a) => a.onclick = (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); ir(a.hreflang); });

  let nombre = (c) => c.toUpperCase();
  try { const dn = new Intl.DisplayNames([IDI], { type: "region" }); nombre = (c) => dn.of(c.toUpperCase()); } catch (e) {}
  function pintaPaises() {
    const sitio = caja.querySelector(".idiomas-paises"); if (sitio.firstChild) return;
    const zona = ((navigator.language || "").split("-")[1] || "").toLowerCase(), mio = leer("pais") || (PAISES[zona] ? zona : "");
    const orden = Object.keys(PAISES).map((c) => [c, nombre(c)]).sort((a, b) => (b[0] === mio) - (a[0] === mio) || a[1].localeCompare(b[1], IDI));
    const h = document.createElement("h3"), inp = document.createElement("input"), ul = document.createElement("div"), nada = document.createElement("p");
    h.textContent = L("País", "Country"); inp.type = "search"; inp.placeholder = L("Busca tu país", "Find your country"); inp.setAttribute("aria-label", inp.placeholder);
    ul.className = "idiomas-lista"; nada.className = "s"; nada.hidden = true; nada.textContent = L("No está en la lista. Elige un idioma arriba.", "Not on the list. Pick a language above.");
    orden.forEach(([c, n]) => { const b = document.createElement("button"), id = PAISES[c].split(" ").filter(hay)[0] || "en"; b.type = "button"; b.dataset.b = limpio(n + " " + c);
      const t = document.createElement("span"), s = document.createElement("span"); t.textContent = n; s.className = "s"; s.textContent = LISTA.find((x) => x[0] === id)[1]; b.append(t, s);
      if (c === leer("pais")) b.setAttribute("aria-pressed", "true");
      b.onclick = () => { guardar("pais", c); document.dispatchEvent(new CustomEvent("pais", { detail: c }));
        ul.querySelectorAll("[aria-pressed]").forEach((x) => x.removeAttribute("aria-pressed")); b.setAttribute("aria-pressed", "true");
        ir(PAISES[c].split(" ").includes(IDI) ? IDI : id); };
      ul.append(b); });
    inp.oninput = () => { const q = limpio(inp.value.trim()); let n = 0; [...ul.children].forEach((b) => { b.hidden = !b.dataset.b.includes(q); if (!b.hidden) n++; }); nada.hidden = n > 0; };
    sitio.append(h, inp, ul, nada);
  }
  caja.addEventListener("toggle", () => { if (caja.open) pintaPaises(); });
  document.addEventListener("click", (e) => { if (caja.open && !caja.contains(e.target)) caja.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && caja.open) { caja.open = false; caja.querySelector("summary").focus(); } });

  // Sugerencia: si el navegador está en otro idioma que la web tiene y aún no ha elegido
  const suyo = (navigator.languages || [navigator.language || ""]).map((x) => x.slice(0, 2).toLowerCase()).find(hay);
  if (suyo && suyo !== IDI && !leer("idioma")) {
    const d = document.createElement("div"), a = document.createElement("a"), x = document.createElement("button");
    d.className = "aviso-idioma"; d.lang = suyo; a.href = enlace(suyo); a.textContent = LISTA.find((y) => y[0] === suyo)[3]; a.onclick = (e) => { e.preventDefault(); ir(suyo); };
    x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", L("Cerrar", "Close")); x.onclick = () => { guardar("idioma", IDI); d.remove(); };
    d.append(a, x); document.querySelector(".cabecera").after(d);
  }
})();
