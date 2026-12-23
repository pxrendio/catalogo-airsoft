/**
 * CATÁLOGO AIRSOFT — "base de datos" en una Hoja de Google.
 *
 * Cómo funciona:
 *  - Cada envío de la web (producto, review, opinión, tienda, compatibilidad, build)
 *    entra como una fila nueva con la casilla "aprobado" SIN marcar.
 *  - Tú marcas la casilla y en ~1 minuto sale publicado en la web.
 *  - Para borrar spam, borra la fila.
 *  - Si quien envía una review u opinión deja su correo, recibe un aviso (uno solo) unos 10 minutos después de que la apruebes.
 *    Los correos están en la pestaña «avisos», que nunca se envía a la web. No compartas esta hoja con enlace público.
 *  - Lo aprobado se traduce solo a los idiomas de la web (unos 10 minutos después) con el traductor de Google, gratis.
 *    Las traducciones están en la pestaña «traducciones»: puedes corregir cualquiera a mano y el script respeta tu cambio.
 *    Lo que escribió la gente no se toca nunca.
 *
 * Instalación: ver LEEME.md (pegar este código, ejecutar "configurar" e implementar como App web).
 */

const AVISAR_POR_EMAIL = true;   // te manda un correo (como mucho 1 cada 30 min) cuando hay envíos nuevos
const MAX_ENVIOS_POR_MINUTO = 20; // freno anti-spam global
const SITIO = "https://reviewairsoft.com";
const CON_AVISO = ["reviews", "opiniones"]; // envíos que pueden pedir «avísame cuando se publique»
const CAB_AVISOS = ["ref", "fecha", "tipo", "producto", "nombre", "correo", "idioma", "estado", "enviado"];
const DIAS_TRAS_AVISAR = 30;    // el correo se borra solo a los 30 días de mandar el aviso…
const DIAS_SIN_PUBLICAR = 180;  // …o a los 180 si no se ha publicado (lo dice la página /privacidad/: si cambias esto, cámbialo allí)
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

// Idiomas de la web (los mismos que datos/idiomas/lista.js) y su código en el traductor. Uno nuevo: añádelo aquí, ejecuta «configurar» y publica versión nueva
const IDIOMAS_TR = { es: "es", en: "en", fr: "fr", de: "de", it: "it", pt: "pt-PT", pl: "pl" };
const CON_TRADUCCION = { opiniones: ["pros", "contras", "texto"], guias: ["titulo", "problema", "solucion"], builds: ["nota"], compatibilidades: ["nota"], productos: ["descripcion"] };

/** Columnas de cada pestaña. «ref» une la fila con su aviso; es un código al azar, sin datos de nadie. */
function cabeceraDe(nombre) { return ["aprobado", "fecha"].concat(HOJAS[nombre], CON_AVISO.indexOf(nombre) >= 0 ? ["ref"] : []); }

/** Ejecuta esto desde el editor (botón ▶ con "configurar" elegido). Se puede repetir sin perder nada:
 *  crea las pestañas que falten, compacta los envíos para que queden arriba, uno por fila, activa los avisos por correo
 *  y las traducciones, y traduce lo que ya esté aprobado. */
function configurar() {
  const cerrojo = LockService.getScriptLock();
  cerrojo.waitLock(30000); // que no entre ningún envío ni salga ningún aviso a medias
  try { prepararHojas(); } finally { SpreadsheetApp.flush(); cerrojo.releaseLock(); }
  const cada10 = ["avisarPublicadas", "traducirPublicadas"];
  ScriptApp.getProjectTriggers().forEach(function (t) { if (cada10.indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t); });
  cada10.forEach(function (f) { ScriptApp.newTrigger(f).timeBased().everyMinutes(10).create(); });
  PropertiesService.getScriptProperties().setProperty("avisos", "si"); // desde ahora la web enseña el campo del correo
  olvidarDatos();
  traducirPublicadas(); // lo que ya estaba aprobado
}

function prepararHojas() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HOJAS).forEach(function (nombre) {
    let hoja = libro.getSheetByName(nombre) || libro.insertSheet(nombre);
    const cabecera = cabeceraDe(nombre);
    // Guardar los envíos que ya haya (filas con fecha), estén donde estén
    const filas = hoja.getLastRow() > 1 ? hoja.getRange(2, 1, hoja.getLastRow() - 1, cabecera.length).getValues().filter(function (f) { return f[1] !== ""; })
      .map(function (f) { return f.map(function (x) { return typeof x === "string" && /^[=+\-@']/.test(x) ? "'" + x : x; }); }) : []; // que un texto que empieza por «=» no se vuelva fórmula al recolocarlo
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
  // Correos de quien pidió el aviso. Privada: doGet no la lee
  const avisos = libro.getSheetByName("avisos") || libro.insertSheet("avisos");
  avisos.getRange(1, 1, 1, CAB_AVISOS.length).setValues([CAB_AVISOS]).setFontWeight("bold").setBackground("#ffe8d6");
  avisos.setFrozenRows(1);
  // Traducciones: una fila por texto. Si falta la columna de un idioma, se añade al final
  const tr = libro.getSheetByName("traducciones") || libro.insertSheet("traducciones");
  const hay = tr.getLastColumn() ? tr.getRange(1, 1, 1, tr.getLastColumn()).getValues()[0].map(String).filter(String) : [];
  const cabTr = hay.concat(["original"].concat(Object.keys(IDIOMAS_TR)).filter(function (c) { return hay.indexOf(c) < 0; }));
  tr.getRange(1, 1, 1, cabTr.length).setValues([cabTr]).setFontWeight("bold").setBackground("#ffe8d6");
  tr.setFrozenRows(1);
  const sobrante = libro.getSheetByName("Hoja 1") || libro.getSheetByName("Sheet1");
  if (sobrante && libro.getSheets().length > 1) libro.deleteSheet(sobrante);
}

/** La web pide aquí todo lo aprobado. Con «&idioma=fr», cada fila lleva además «tr» con sus textos en francés (solo los traducidos). */
function doGet(e) {
  const pedido = String(e && e.parameter && e.parameter.idioma || "");
  const idioma = Object.prototype.hasOwnProperty.call(IDIOMAS_TR, pedido) ? pedido : "";
  const cache = CacheService.getScriptCache();
  let json = cache.get("datos" + idioma);
  if (!json) {
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const traducido = idioma ? leerTraducciones(libro).filas : {};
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
        // Solo salen las columnas públicas: cualquier otra que haya en la hoja se queda aquí
        cab.forEach(function (c, i) { if (c === "fecha" || HOJAS[nombre].indexOf(c) >= 0) o[c] = f[i] instanceof Date ? f[i].toISOString() : f[i]; });
        (CON_TRADUCCION[nombre] || []).forEach(function (c) {
          const t = (traducido[textoTr(o[c])] || {})[idioma];
          if (t && !mismoTexto(t, o[c])) (o.tr = o.tr || {})[c] = t; // si ya estaba en ese idioma, no hay nada que traducir
        });
        salida[nombre].push(o);
      });
    });
    salida.avisos = PropertiesService.getScriptProperties().getProperty("avisos") === "si"; // ¿se puede pedir aviso por correo?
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
    try { cache.put("datos" + idioma, json, 60); } catch (err) { /* demasiado grande para la caché: no pasa nada */ }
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
  let aviso = null;
  if (CON_AVISO.indexOf(cuerpo.tipo) >= 0) {
    const ref = Utilities.getUuid();
    fila.push(ref);
    aviso = filaAviso(ref, cuerpo.tipo, datos.producto, cuerpo.aviso);
  }

  const cerrojo = LockService.getScriptLock();
  cerrojo.waitLock(10000);
  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(cuerpo.tipo);
    const n = hoja.getLastRow() + 1;
    hoja.getRange(n, 1, 1, fila.length).setValues([fila]);
    hoja.getRange(n, 1).insertCheckboxes();
    const ha = aviso && SpreadsheetApp.getActiveSpreadsheet().getSheetByName("avisos");
    if (ha) ha.getRange(ha.getLastRow() + 1, 1, 1, aviso.length).setValues([aviso]);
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

/* ---------- Avisos «tu review ya está publicada» ---------- */

/** Fila para la pestaña «avisos», o null si no hay un correo válido (la review entra igual). */
function filaAviso(ref, tipo, producto, a) {
  if (!a || typeof a !== "object") return null;
  const correo = String(a.correo || "").trim().toLowerCase();
  if (correo.length > 254 || !/^[a-z0-9][a-z0-9._%+\-]*@[a-z0-9][a-z0-9.\-]*\.[a-z]{2,24}$/.test(correo)) return null;
  if (!/^[a-z0-9-]{2,200}$/.test(producto)) return null;
  // El nombre viene del navegador: solo vale si es de verdad el de esa ficha
  let nombre = String(a.nombre || "").replace(/\s+/g, " ").trim().slice(0, 200);
  const id = nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (id !== producto || /^[=+\-@]/.test(nombre)) nombre = "";
  const idioma = Object.prototype.hasOwnProperty.call(TEXTOS_AVISO, a.idioma) ? a.idioma : "es";
  return [ref, new Date(), tipo, producto, nombre, correo, idioma, "", ""];
}

/** Se ejecuta sola cada 10 minutos (la programa «configurar»). Avisa de lo que ya has aprobado, una vez por review, y borra los correos que ya no hacen falta. */
function avisarPublicadas() {
  const libro = SpreadsheetApp.getActiveSpreadsheet(), hoja = libro.getSheetByName("avisos");
  if (!hoja || hoja.getLastRow() < 2) return;
  const E = CAB_AVISOS.indexOf("estado"), cerrojo = LockService.getScriptLock(), tanda = [];

  // 1) Con la hoja bloqueada: borrar lo que sobra y apuntarse los que toca avisar
  if (!cerrojo.tryLock(10000)) return;
  try {
    const aprobado = {}; // ref → true / false. Si una ref no está, es que borraste la fila
    CON_AVISO.forEach(function (nombre) {
      const h = libro.getSheetByName(nombre), v = h.getDataRange().getValues(), c = v[0].indexOf("ref");
      if (c < 0) throw new Error("Falta la columna «ref» en " + nombre + ": ejecuta «configurar»");
      v.slice(1).forEach(function (f) { if (f[c]) aprobado[f[c]] = f[0] === true; });
    });
    const dias = function (d) { return d instanceof Date ? (Date.now() - d.getTime()) / 864e5 : 0; };
    let quedan = Math.min(20, MailApp.getRemainingDailyQuota() - 5); // 5 de reserva para los avisos que te llegan a ti
    const filas = hoja.getRange(2, 1, hoja.getLastRow() - 1, CAB_AVISOS.length).getValues(), borrar = [];
    filas.forEach(function (f, i) {
      const estado = String(f[E]);
      if (!(f[0] in aprobado) || dias(f[E + 1]) > DIAS_TRAS_AVISAR || dias(f[1]) > DIAS_SIN_PUBLICAR) { borrar.push(i + 2); return; }
      if (!aprobado[f[0]] || !/^(|reintento [12])$/.test(estado) || quedan <= 0) return;
      quedan--;
      hoja.getRange(i + 2, E + 1).setValue("enviando"); // apuntado antes de enviar: así nunca sale dos veces
      tanda.push({ ref: f[0], producto: f[3], nombre: f[4], correo: f[5], idioma: f[6], intento: Number(estado.slice(-1)) || 0 });
    });
    borrar.reverse().forEach(function (n) { hoja.deleteRow(n); });
    SpreadsheetApp.flush();
  } finally { cerrojo.releaseLock(); }
  if (!tanda.length) return;

  // 2) Enviar sin bloquear la hoja, para que sigan entrando reviews
  olvidarDatos(); // que la review se vea ya al abrir el enlace
  tanda.forEach(function (a) {
    try {
      const m = textoAviso(a);
      MailApp.sendEmail(a.correo, m.asunto, m.cuerpo, { name: "Review Airsoft" });
      a.estado = "enviado";
    } catch (err) { a.estado = a.intento < 2 ? "reintento " + (a.intento + 1) : "error"; }
  });

  // 3) Apuntar el resultado (se busca por ref: las filas pueden haberse movido)
  cerrojo.waitLock(30000);
  try {
    const refs = hoja.getRange(1, 1, hoja.getLastRow(), 1).getValues().map(function (f) { return f[0]; });
    tanda.forEach(function (a) {
      const n = refs.indexOf(a.ref);
      if (n > 0) hoja.getRange(n + 1, E + 1, 1, 2).setValues([[a.estado, a.estado === "enviado" ? new Date() : ""]]);
    });
  } finally { cerrojo.releaseLock(); }
}

function textoAviso(a) {
  const t = TEXTOS_AVISO[a.idioma] || TEXTOS_AVISO.es, de = a.nombre ? t.de + a.nombre : "";
  const url = SITIO + (a.idioma === "es" ? "" : "/" + a.idioma) + "/p/" + a.producto + "/";
  return { asunto: t.asunto + (a.nombre ? ": " + a.nombre : ""),
    cuerpo: [t.hola, t.ya.replace("{de}", de) + "\n" + url, t.gracias, "Review Airsoft", "--\n" + t.nota.replace("{dias}", DIAS_TRAS_AVISAR)].join("\n\n") };
}

const TEXTOS_AVISO = {
  es: { asunto: "Tu review ya está publicada", hola: "Hola:", de: " de ", ya: "Ya hemos publicado tu review{de}. Puedes verla aquí:",
    gracias: "Gracias por contarlo. Le servirá a quien se lo esté pensando.",
    nota: "Te escribimos una sola vez, porque pediste este aviso. Tu correo se borra solo en {dias} días. Si quieres que lo borremos antes, responde a este mensaje." },
  en: { asunto: "Your review is live", hola: "Hi,", de: " of the ", ya: "Your review{de} is now live. You can see it here:",
    gracias: "Thanks for sharing it. It will help anyone thinking of buying one.",
    nota: "This is a one-off email because you asked us to let you know. Your address is deleted automatically in {dias} days. If you want it gone sooner, just reply." },
  fr: { asunto: "Votre avis est en ligne", hola: "Bonjour,", de: " sur ", ya: "Votre avis{de} est publié. Vous pouvez le voir ici :",
    gracias: "Merci de l'avoir partagé. Il aidera ceux qui hésitent à acheter.",
    nota: "Vous recevez cet e-mail une seule fois, car vous avez demandé à être prévenu. Votre adresse est supprimée automatiquement dans {dias} jours. Pour la faire supprimer avant, répondez à ce message." },
  de: { asunto: "Deine Bewertung ist online", hola: "Hallo,", de: " zu ", ya: "deine Bewertung{de} ist jetzt online. Hier kannst du sie sehen:",
    gracias: "Danke dafür. Sie hilft allen, die über einen Kauf nachdenken.",
    nota: "Du bekommst diese E-Mail nur einmal, weil du um diese Nachricht gebeten hast. Deine Adresse wird in {dias} Tagen automatisch gelöscht. Wenn es schneller gehen soll, antworte einfach auf diese E-Mail." },
  it: { asunto: "La tua recensione è online", hola: "Ciao,", de: " su ", ya: "la tua recensione{de} è stata pubblicata. Puoi vederla qui:",
    gracias: "Grazie per averla condivisa. Sarà utile a chi sta pensando all'acquisto.",
    nota: "Ricevi questa e-mail una sola volta, perché hai chiesto di essere avvisato. Il tuo indirizzo viene cancellato automaticamente tra {dias} giorni. Se vuoi che lo cancelliamo prima, rispondi a questo messaggio." },
  pt: { asunto: "A tua review já está publicada", hola: "Olá,", de: " sobre ", ya: "A tua review{de} já está publicada. Podes vê-la aqui:",
    gracias: "Obrigado por a partilhares. Vai ajudar quem está a pensar comprar.",
    nota: "Recebes este e-mail uma única vez, porque pediste este aviso. O teu endereço é apagado automaticamente daqui a {dias} dias. Se quiseres que o apaguemos antes, responde a esta mensagem." },
  pl: { asunto: "Twoja recenzja jest już opublikowana", hola: "Cześć,", de: " produktu ", ya: "Twoja recenzja{de} jest już na stronie. Możesz ją zobaczyć tutaj:",
    gracias: "Dzięki za podzielenie się opinią. Pomoże osobom, które myślą o zakupie.",
    nota: "Wysyłamy tę wiadomość tylko raz, bo poproszono nas o to powiadomienie. Adres usuniemy automatycznie za {dias} dni. Aby usunąć go wcześniej, wystarczy odpowiedzieć na tę wiadomość." }
};

/* ---------- Traducciones ---------- */

function textoTr(v) { return v instanceof Date ? "" : String(v == null ? "" : v).trim(); }
function mismoTexto(a, b) { const f = function (s) { return textoTr(s).toLowerCase().replace(/[\s.,;:!?¡¿'"«»()-]+/g, ""); }; return f(a) === f(b); }

/** Pestaña «traducciones»: { cab: [columnas], filas: { texto original: { n: nº de fila, en: "…", fr: "…" } } } */
function leerTraducciones(libro) {
  const hoja = libro.getSheetByName("traducciones"), r = { hoja: hoja, cab: [], filas: {} };
  if (!hoja || !hoja.getLastRow()) return r;
  const v = hoja.getDataRange().getValues(); r.cab = v[0].map(String);
  const c = r.cab.indexOf("original"); if (c < 0) return r;
  v.slice(1).forEach(function (f, i) {
    const k = textoTr(f[c]); if (!k || Object.prototype.hasOwnProperty.call(r.filas, k)) return;
    const o = r.filas[k] = { n: i + 2 };
    Object.keys(IDIOMAS_TR).forEach(function (id) { const j = r.cab.indexOf(id); o[id] = j < 0 ? "" : textoTr(f[j]); });
  });
  return r;
}

/** Se ejecuta sola cada 10 minutos (la programa «configurar»). Traduce lo aprobado que aún no tenga traducción, sin tocar el original.
 *  Google permite 5.000 traducciones al día en una cuenta de Gmail; una opinión gasta 7, una por idioma. */
function traducirPublicadas() {
  const inicio = Date.now(), libro = SpreadsheetApp.getActiveSpreadsheet(), cache = CacheService.getScriptCache();
  const antes = leerTraducciones(libro); if (!antes.hoja || antes.cab.indexOf("original") < 0) return; // falta «configurar»
  const enUso = {}, pendientes = [];
  Object.keys(CON_TRADUCCION).forEach(function (nombre) {
    const hoja = libro.getSheetByName(nombre); if (!hoja || hoja.getLastRow() < 2) return;
    const v = hoja.getDataRange().getValues(), cab = v[0].map(String);
    v.slice(1).forEach(function (f) {
      // Los textos de un mismo envío van juntos: con más contexto, Google acierta mejor el idioma
      const textos = CON_TRADUCCION[nombre].map(function (c) { return textoTr(f[cab.indexOf(c)]); }).filter(function (t) { return /[a-zA-Z\u00C0-\uFFFF]{2}/.test(t); });
      textos.forEach(function (t) { enUso[t] = true; });
      if (f[0] !== true) return;
      Object.keys(IDIOMAS_TR).forEach(function (id) {
        const faltan = textos.filter(function (t) { return !(antes.filas[t] || {})[id]; });
        if (faltan.length) pendientes.push({ id: id, textos: faltan });
      });
    });
  });

  // 1) Traducir, sin bloquear la hoja. Lo que falle se deja para dentro de unas horas y mientras sale el original
  const nuevas = {}; let fallos = 0;
  for (let i = 0; i < pendientes.length && fallos < 3 && Date.now() - inicio < 180000; i++) {
    const p = pendientes[i], marca = "tr" + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, p.id + p.textos.join("\n"), Utilities.Charset.UTF_8));
    if (cache.get(marca)) continue;
    try {
      traducirJuntos(p.textos, p.id).forEach(function (t, j) { if (t) (nuevas[p.textos[j]] = nuevas[p.textos[j]] || {})[p.id] = t; });
    } catch (err) { fallos++; cache.put(marca, "1", 14400); console.warn("Sin traducir (" + p.id + "): " + err); }
  }
  const sobran = Object.keys(antes.filas).some(function (t) { return !enUso[t]; });
  if (!Object.keys(nuevas).length && !sobran) return;

  // 2) Guardar. Nunca se pisa una celda que ya tenga algo: puede ser una corrección tuya
  const cerrojo = LockService.getScriptLock(); cerrojo.waitLock(30000);
  try {
    const t = leerTraducciones(libro), alta = [];
    const celda = function (s) { return s ? "'" + s : ""; }; // el apóstrofo la deja como texto: ni fórmulas, ni fechas, ni números
    Object.keys(nuevas).forEach(function (original) {
      const ya = t.filas[original];
      if (!ya) { alta.push(t.cab.map(function (c) { return celda(c === "original" ? original : nuevas[original][c]); })); return; }
      Object.keys(nuevas[original]).forEach(function (id) { const c = t.cab.indexOf(id); if (c >= 0 && !ya[id]) t.hoja.getRange(ya.n, c + 1).setValue(celda(nuevas[original][id])); });
    });
    if (alta.length) t.hoja.getRange(t.hoja.getLastRow() + 1, 1, alta.length, t.cab.length).setValues(alta);
    // Si borras una opinión (o cambias su texto), su traducción antigua también se va
    Object.keys(t.filas).filter(function (o) { return !enUso[o] && !nuevas[o]; }).map(function (o) { return t.filas[o].n; })
      .sort(function (a, b) { return b - a; }).forEach(function (n) { t.hoja.deleteRow(n); });
    SpreadsheetApp.flush();
  } finally { cerrojo.releaseLock(); }
  olvidarDatos();
}

/** Traduce varios textos en una sola llamada, uno por línea. Si no vuelven las mismas líneas, los traduce de uno en uno. */
function traducirJuntos(textos, id) {
  const lineas = textos.map(function (t) { return t.split(/\s*\n\s*/); }), total = lineas.reduce(function (n, l) { return n + l.length; }, 0);
  const r = traducir(lineas.map(function (l) { return l.join("\n"); }).join("\n"), id).split("\n");
  if (r.length !== total || r.some(function (x) { return !x.trim(); })) return textos.map(function (t) { return traducir(t, id); });
  return lineas.map(function (l) { return r.splice(0, l.length).join("\n").trim(); });
}

function traducir(texto, id) {
  const s = jerga(texto, id); let r;
  try { r = LanguageApp.translate(s, "", IDIOMAS_TR[id]); } // origen vacío: Google detecta el idioma
  catch (err) { if (IDIOMAS_TR[id] === id) throw err; r = LanguageApp.translate(s, "", id); } // «pt-PT» → «pt»
  r = String(r || "").trim();
  if (id === "en") r = r.replace(/ammunition magazine/g, "magazine").replace(/Ammunition magazine/g, "Magazine");
  if (id === "de") r = r.replace(/Munitionsmagazin/g, "Magazin");
  if (id === "it" && /cargador/i.test(texto) && !/bater/i.test(texto)) r = r.replace(/caricabatterie/g, "caricatori").replace(/Caricabatterie/g, "Caricatori");
  return r;
}

/** Palabras de airsoft que Google confunde: cargador → «charger» (el del móvil), muelle → «dock», hop → «salto». */
function jerga(s, id) {
  if (id === "es") return s;
  s = s.replace(/\bhop\b(?![\s-]*up)/gi, "hop-up").replace(/\bmuelle\b/gi, "resorte").replace(/\bmuelles\b/gi, "resortes").replace(/\b(bolas|bbs)\b/gi, "BBs");
  if (["en", "de", "pl"].indexOf(id) >= 0) s = s.replace(/\b(cargador(?:es)?)\b(?!\s+(?:de|para)\s+(?:las?\s+)?(?:bater|lipo|munici))/gi, "$1 de munición");
  return s;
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
function onEdit() { olvidarDatos(); }

/** Que la web lea la hoja de nuevo en vez de la copia de hace un minuto. */
function olvidarDatos() { CacheService.getScriptCache().removeAll([""].concat(Object.keys(IDIOMAS_TR)).map(function (i) { return "datos" + i; })); }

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
