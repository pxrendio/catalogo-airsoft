/**
 * CATÁLOGO AIRSOFT — "base de datos" en una Hoja de Google.
 *
 * Cómo funciona:
 *  - Cada envío de la web (producto, review, opinión, tienda, compatibilidad, build)
 *    entra como una fila nueva con la casilla "aprobado" SIN marcar.
 *  - Tú marcas la casilla y en ~1 minuto sale publicado en la web.
 *  - Para borrar spam, borra la fila.
 *
 * Instalación: ver LEEME.md (pegar este código, ejecutar "configurar" e implementar como App web).
 */

const AVISAR_POR_EMAIL = true;   // te manda un correo (como mucho 1 cada 30 min) cuando hay envíos nuevos
const MAX_ENVIOS_POR_MINUTO = 20; // freno anti-spam global
const OBLIGATORIOS = { productos: ["marca", "modelo"], reviews: ["producto", "url"], opiniones: ["producto", "estrellas"], tiendas: ["nombre"], compatibilidades: ["producto_a"], builds: ["producto", "nombre", "piezas"], guias: ["producto", "titulo"] };
const ENLACES = ["url", "enlace_compra", "review", "media", "video"];
const LARGO = { descripcion: 1000, texto: 1500, nota: 600, problema: 800, solucion: 1500, piezas_ref: 1500 }; // el resto, 300 caracteres como mucho

const HOJAS = {
  productos: ["marca", "modelo", "categoria", "sistema", "material", "color", "plataformas", "descripcion", "vendedor", "enlace_compra", "precio", "review"],
  reviews: ["producto", "url", "autor", "tipo"],
  opiniones: ["producto", "estrellas", "utilidad", "pros", "contras", "texto", "nombre", "nivel"],
  tiendas: ["producto", "nombre", "url", "precio", "codigo", "oferta", "caduca"],
  // Compatibilidades: con una pieza del catálogo (producto_b) o con una que no está (pieza_nombre + pieza_marca).
  // «verificado»: márcalo tú (TRUE) cuando lo hayas comprobado; sale con el sello «Comprobado». Lo que envía la gente entra siempre sin marcar.
  compatibilidades: ["producto_a", "producto_b", "pieza_nombre", "pieza_marca", "referencia", "encaje", "nota", "verificado"],
  // Builds: «piezas» son ids del catálogo separados por comas. El «id» lo pone este script (para los votos «me sirvió»).
  builds: ["id", "producto", "nombre", "rol", "piezas", "fps", "julios", "media", "nota", "autor"],
  // Fallos, arreglos y modificaciones (tipo foro). tipo: fallo | modificacion | mantenimiento. «piezas_ref»: otras piezas con su referencia, una por línea.
  guias: ["id", "producto", "tipo", "titulo", "problema", "solucion", "video", "piezas", "piezas_ref", "autor"]
};

/** Ejecuta esto desde el editor (botón ▶ con "configurar" elegido). Se puede repetir sin perder nada:
 *  crea las pestañas que falten y compacta los envíos para que queden arriba, uno por fila. */
function configurar() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HOJAS).forEach(function (nombre) {
    let hoja = libro.getSheetByName(nombre) || libro.insertSheet(nombre);
    const cabecera = ["aprobado", "fecha"].concat(HOJAS[nombre]);
    // Guardar los envíos que ya haya (filas con fecha), estén donde estén
    const filas = hoja.getLastRow() > 1 ? hoja.getRange(2, 1, hoja.getLastRow() - 1, cabecera.length).getValues().filter(function (f) { return f[1] !== ""; }) : [];
    hoja.getRange(2, 1, hoja.getMaxRows() - 1, hoja.getMaxColumns()).clearContent().clearDataValidations();
    hoja.getRange(1, 1, 1, cabecera.length).setValues([cabecera]).setFontWeight("bold").setBackground("#ffe8d6");
    hoja.setFrozenRows(1);
    hoja.setColumnWidth(1, 80);
    if (filas.length) {
      hoja.getRange(2, 1, filas.length, cabecera.length).setValues(filas);
      hoja.getRange(2, 1, filas.length, 1).insertCheckboxes();
    }
  });
  // Votos del comparador: no necesitan aprobación (solo se cuentan)
  const votos = libro.getSheetByName("votos") || libro.insertSheet("votos");
  votos.getRange(1, 1, 1, 3).setValues([["fecha", "comparacion", "eleccion"]]).setFontWeight("bold").setBackground("#ffe8d6");
  votos.setFrozenRows(1);
  // Votos «me sirvió» de las builds: tampoco necesitan aprobación
  const utiles = libro.getSheetByName("utiles") || libro.insertSheet("utiles");
  utiles.getRange(1, 1, 1, 2).setValues([["fecha", "build"]]).setFontWeight("bold").setBackground("#ffe8d6");
  utiles.setFrozenRows(1);
  CacheService.getScriptCache().remove("datos");
  const sobrante = libro.getSheetByName("Hoja 1") || libro.getSheetByName("Sheet1");
  if (sobrante && libro.getSheets().length > 1) libro.deleteSheet(sobrante);
}

/** La web pide aquí todo lo aprobado. */
function doGet(e) {
  const cache = CacheService.getScriptCache();
  let json = cache.get("datos");
  if (!json) {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const salida = {};
    Object.keys(HOJAS).forEach(function (nombre) {
      const hoja = libro.getSheetByName(nombre);
      salida[nombre] = [];
      if (!hoja || hoja.getLastRow() < 2) return;
      const filas = hoja.getRange(1, 1, hoja.getLastRow(), hoja.getLastColumn()).getValues();
      const cab = filas.shift();
      filas.forEach(function (f) {
        if (f[0] !== true) return; // solo lo aprobado
        const o = {};
        cab.forEach(function (c, i) { if (i > 0 && c) o[c] = f[i] instanceof Date ? f[i].toISOString() : f[i]; });
        salida[nombre].push(o);
      });
    });
    // Recuento de votos del comparador: { "a-vs-b": { a: 3, b: 5 } }
    salida.votos = {};
    const hv = libro.getSheetByName("votos");
    if (hv && hv.getLastRow() > 1) hv.getRange(2, 2, hv.getLastRow() - 1, 2).getValues().forEach(function (f) {
      const k = String(f[0]), id = String(f[1]); if (!k || !id) return;
      salida.votos[k] = salida.votos[k] || {}; salida.votos[k][id] = (salida.votos[k][id] || 0) + 1;
    });
    // Recuento de «me sirvió»: { idBuild: 7 }
    salida.utiles = {};
    const hu = libro.getSheetByName("utiles");
    if (hu && hu.getLastRow() > 1) hu.getRange(2, 2, hu.getLastRow() - 1, 1).getValues().forEach(function (f) {
      const id = String(f[0]); if (id) salida.utiles[id] = (salida.utiles[id] || 0) + 1;
    });
    json = JSON.stringify(salida);
    try { cache.put("datos", json, 60); } catch (err) { /* demasiado grande para la caché: no pasa nada */ }
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

/** La web envía aquí las propuestas. */
function doPost(e) {
  const respuesta = function (ok, msg) {
    return ContentService.createTextOutput(JSON.stringify({ ok: ok, msg: msg || "" })).setMimeType(ContentService.MimeType.JSON);
  };
  let cuerpo;
  const bruto = e && e.postData && e.postData.contents || "";
  if (bruto.length > 20000) return respuesta(false, "grande");
  try { cuerpo = JSON.parse(bruto); } catch (err) { return respuesta(false, "formato"); }
  if (cuerpo && cuerpo.tipo === "votos") return votar(cuerpo.datos || {}, respuesta);
  if (cuerpo && cuerpo.tipo === "utiles") return meSirvio(cuerpo.datos || {}, respuesta);
  const columnas = cuerpo && Object.prototype.hasOwnProperty.call(HOJAS, cuerpo.tipo) ? HOJAS[cuerpo.tipo] : null;
  if (!columnas || !cuerpo.datos || typeof cuerpo.datos !== "object" || Array.isArray(cuerpo.datos)) return respuesta(false, "tipo");
  if (!(Number(cuerpo._t) >= 2500)) return respuesta(false, "rapido"); // un humano tarda más de 2,5 s en rellenar

  const cache = CacheService.getScriptCache();
  const minuto = "n" + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(minuto) || 0);
  if (n >= MAX_ENVIOS_POR_MINUTO) return respuesta(false, "espera");
  cache.put(minuto, String(n + 1), 120);

  // Limpieza en el servidor (aunque alguien se salte la web): sin HTML, sin caracteres invisibles, sin fórmulas, largo máximo
  const limpiar = function (c, v) {
    let s = String(v == null ? "" : v).replace(/<[^>]*>?/g, " ")
      .replace(/[\u0000-\u0008\u000B-\u001F\u007F\u200B-\u200F\u2028-\u202E\u2060-\u206F\uFEFF]/g, "")
      .replace(/[ \t]+/g, " ").trim().slice(0, LARGO[c] || 300);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // evita fórmulas inyectadas en la hoja
    return s;
  };
  const datos = {};
  for (let i = 0; i < columnas.length; i++) {
    const c = columnas[i], v = limpiar(c, cuerpo.datos[c]);
    if (/javascript:|data:text|vbscript:/i.test(v)) return respuesta(false, "peligroso");
    if (ENLACES.indexOf(c) >= 0 && v && !/^https?:\/\/[^\s"'<>]+\.[^\s"'<>]+$/i.test(v)) return respuesta(false, "enlace");
    datos[c] = v;
  }
  if ((OBLIGATORIOS[cuerpo.tipo] || []).some(function (c) { return !datos[c]; })) return respuesta(false, "faltan");
  if (cuerpo.tipo === "opiniones") {
    const n = Math.round(Number(datos.estrellas)); if (!(n >= 1 && n <= 5)) return respuesta(false, "estrellas"); datos.estrellas = n;
    const u = Math.round(Number(datos.utilidad)); datos.utilidad = u >= 1 && u <= 5 ? u : "";
  }
  if (cuerpo.tipo === "compatibilidades") {
    if (!datos.producto_b && !(datos.pieza_nombre && datos.pieza_marca)) return respuesta(false, "faltan");
    if (["", "directo", "ajustes", "adaptador"].indexOf(datos.encaje) < 0) datos.encaje = "";
    if (datos.pieza_marca) datos.pieza_marca = String(datos.pieza_marca).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
    datos.verificado = ""; // solo tú puedes dar el sello, desde la Hoja
  }
  if (cuerpo.tipo === "reviews" && ["", "review", "prueba", "despiece", "modificacion", "partida"].indexOf(datos.tipo) < 0) datos.tipo = "";
  if (cuerpo.tipo === "guias") {
    if (["fallo", "modificacion", "mantenimiento"].indexOf(datos.tipo) < 0) datos.tipo = "modificacion";
    datos.piezas = String(datos.piezas).replace(/\s/g, "").toLowerCase();
    if (datos.piezas && !/^[a-z0-9-]{2,120}(,[a-z0-9-]{2,120}){0,19}$/.test(datos.piezas)) return respuesta(false, "piezas");
    datos.id = "";
  }
  if (cuerpo.tipo === "builds") {
    datos.piezas = String(datos.piezas).replace(/\s/g, "").toLowerCase();
    if (!/^[a-z0-9-]{2,120}(,[a-z0-9-]{2,120}){0,19}$/.test(datos.piezas)) return respuesta(false, "piezas");
    const num = function (v, max) { if (v === "") return ""; const x = Number(String(v).replace(",", ".")); return x > 0 && x <= max ? x : null; };
    datos.fps = num(datos.fps, 800); datos.julios = num(datos.julios, 10);
    if (datos.fps === null || datos.julios === null) return respuesta(false, "numero");
    datos.id = "";
  }
  if (datos.marca) datos.marca = String(datos.marca).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  // El mismo envío repetido en 10 minutos (doble clic, bots) se ignora
  const huella = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, cuerpo.tipo + JSON.stringify(datos)));
  if (cache.get("h" + huella)) return respuesta(true, "repetido");
  cache.put("h" + huella, "1", 600);
  if (cuerpo.tipo === "builds" || cuerpo.tipo === "guias") datos.id = Utilities.getUuid().replace(/-/g, "").slice(0, 10).toLowerCase();
  const fila = [false, new Date()].concat(columnas.map(function (c) { return datos[c]; }));

  const cerrojo = LockService.getScriptLock();
  cerrojo.waitLock(10000);
  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(cuerpo.tipo);
    const n = hoja.getLastRow() + 1;
    hoja.getRange(n, 1, 1, fila.length).setValues([fila]);
    hoja.getRange(n, 1).insertCheckboxes();
  } finally { cerrojo.releaseLock(); }

  if (AVISAR_POR_EMAIL && !cache.get("avisado")) {
    cache.put("avisado", "1", 1800);
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "Catálogo Airsoft: hay envíos nuevos por revisar",
        "Abre la hoja y marca la casilla «aprobado» de lo que quieras publicar:\n" + SpreadsheetApp.getActiveSpreadsheet().getUrl());
    } catch (err) {}
  }
  return respuesta(true);
}

/** Un voto del comparador. Solo acepta comparaciones con forma «id-vs-id» y una elección que sea uno de esos ids. */
function votar(d, respuesta) {
  const k = String(d.comparacion || ""), id = String(d.eleccion || "");
  if (k.length > 300 || !/^[a-z0-9-]+-vs-[a-z0-9-]+(-vs-[a-z0-9-]+)?$/.test(k) || k.split("-vs-").indexOf(id) < 0) return respuesta(false, "voto");
  const cache = CacheService.getScriptCache();
  const minuto = "v" + Math.floor(Date.now() / 60000), n = Number(cache.get(minuto) || 0);
  if (n >= 60) return respuesta(false, "espera"); // freno: 60 votos por minuto en total
  cache.put(minuto, String(n + 1), 120);
  const cerrojo = LockService.getScriptLock(); cerrojo.waitLock(10000);
  try {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName("votos") || libro.insertSheet("votos");
    if (hoja.getLastRow() === 0) hoja.appendRow(["fecha", "comparacion", "eleccion"]);
    hoja.getRange(hoja.getLastRow() + 1, 1, 1, 3).setValues([[new Date(), k, id]]);
  } finally { cerrojo.releaseLock(); }
  return respuesta(true);
}

/** Un «me sirvió» de una build. Solo acepta ids con la forma que pone este script. */
function meSirvio(d, respuesta) {
  const id = String(d.build || "");
  if (!/^[a-z0-9]{8,12}$/.test(id)) return respuesta(false, "voto");
  const cache = CacheService.getScriptCache();
  const minuto = "u" + Math.floor(Date.now() / 60000), n = Number(cache.get(minuto) || 0);
  if (n >= 60) return respuesta(false, "espera");
  cache.put(minuto, String(n + 1), 120);
  const cerrojo = LockService.getScriptLock(); cerrojo.waitLock(10000);
  try {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName("utiles") || libro.insertSheet("utiles");
    if (hoja.getLastRow() === 0) hoja.appendRow(["fecha", "build"]);
    hoja.getRange(hoja.getLastRow() + 1, 1, 1, 2).setValues([[new Date(), id]]);
  } finally { cerrojo.releaseLock(); }
  return respuesta(true);
}

/** Si al aprobar algo quieres verlo al instante en la web (sin esperar 1 minuto). */
function onEdit() { CacheService.getScriptCache().remove("datos"); }

/* ---------- Regenerar la web (para Google) ----------
 * Lo aprobado sale en la web al momento, pero para que Google lo indexe bien
 * conviene regenerar las páginas. En Cloudflare Pages: Configuración → Compilaciones →
 * "Deploy hooks" → crea uno y pega su URL abajo. Luego ejecuta una vez "programarRegeneracion".
 */
const URL_DEPLOY_HOOK = ""; // pega aquí la URL del deploy hook de Cloudflare

function regenerarWeb() {
  if (!URL_DEPLOY_HOOK) return;
  UrlFetchApp.fetch(URL_DEPLOY_HOOK, { method: "post", muteHttpExceptions: true });
}

function programarRegeneracion() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "regenerarWeb") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("regenerarWeb").timeBased().everyHours(12).create();
}
