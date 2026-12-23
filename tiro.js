/* Entrenador de tiro en seco (/tiro-en-seco/): pinta en 3D y pone sonido al guion que prepara tiro-plan.js.
 * Va suelto, sin el catálogo ni app.js, para que cargue rápido en el navegador de una tele. Todo (blancos, naves, texturas y
 * pitidos) se genera aquí: no hay modelos ni audios que descargar. La idea es la de los ejercicios de ezdryfire.com, con código propio. */
import * as T from "./vendor/three.js";
import { EJERCICIOS, NIVELES, DURACIONES, MINUTOS, OJOS, SALA, crearPlan, camaraEn, distanciaIdeal, campoVisual } from "./tiro-plan.js";

const IDI = document.documentElement.lang || "es", { L, F } = window.Traductor(IDI, (window.IDIOMAS || {})[IDI]); // sin el catálogo: solo datos/idiomas/
const raiz = document.getElementById("tiro");

// ---------- textos ----------
const FICHA = {
  desenfunde: [L("Desenfunde", "Draw"), L("Pitido, sacas la pistola de la funda y apuntas antes del segundo pitido.", "Beep, draw from the holster and get on target before the second beep.")],
  transiciones: [L("Transiciones", "Transitions"), L("Varios blancos a la vez: vas al que se enciende y saltas al siguiente.", "Several targets at once: go to the one that lights up, then jump to the next.")],
  reflejos: [L("Reflejos", "Reflexes"), L("Salen sin avisar y por poco tiempo. A los blancos no se les tira.", "They pop up without warning and don't stay long. Never shoot the white ones.")],
  pistola: [L("De fusil a pistola", "Rifle to pistol"), L("El fusil se queda sin bolas: suéltalo a la correa y saca la pistola.", "Your rifle runs dry: drop it on the sling and draw the pistol.")],
  recarga: [L("Recarga", "Reload"), L("Un blanco, cambio de cargador y otro blanco.", "One target, magazine change, another target.")],
  casa: [L("Casa táctica", "Shoot house"), L("Asalto sala por sala: puerta, esquinas, rehenes y algún cambio a pistola.", "Clear it room by room: doors, corners, hostages and the odd switch to pistol.")]
};
const N_NIVEL = { facil: L("Fácil", "Easy"), medio: L("Medio", "Medium"), dificil: L("Difícil", "Hard") };
const N_DURA = Object.fromEntries(DURACIONES.map((d) => [d, MINUTOS[d] + " min"]));
const CENTRO = {
  funda: [L("ARMA EN LA FUNDA", "HOLSTER"), L("Manos relajadas a los lados", "Hands relaxed at your sides")],
  guardia: [L("GUARDIA BAJA", "LOW READY"), L("Arma en las manos, apuntando al suelo", "Gun in your hands, pointing at the floor")],
  fusil: [L("FUSIL EN LAS MANOS", "RIFLE UP"), L("Pistola en la funda", "Pistol in the holster")],
  preparado: [L("PREPARADO", "STANDBY"), ""]
};
const AVISO = { pistola: L("SIN BOLAS · PISTOLA", "EMPTY · PISTOL"), recarga: L("RECARGA", "RELOAD") };
const VOZ = { preparado: L("Preparado", "Stand by"), pistola: L("¡Pistola!", "Pistol!"), recarga: L("¡Recarga!", "Reload!") };

// ---------- ajustes (se recuerdan en este navegador) ----------
const A = { ej: "desenfunde", nivel: "facil", dura: "corta", luz: "dia", voz: true, pulgadas: 55, metros: null, veces: 0, tiros: 0 };
try {
  const g = JSON.parse(localStorage.getItem("tiro") || "{}");
  for (const k in A) if (k === "metros" ? g[k] === null || g[k] > 0 : typeof g[k] === typeof A[k]) A[k] = g[k];
  if (!FICHA[A.ej]) A.ej = "desenfunde"; if (!NIVELES.includes(A.nivel)) A.nivel = "facil"; if (!DURACIONES.includes(A.dura)) A.dura = "corta";
} catch (e) {}
const guarda = () => { try { localStorage.setItem("tiro", JSON.stringify(A)); } catch (e) {} };
const metros = () => A.metros || distanciaIdeal(A.pulgadas);
const num = (x, d = 1) => x.toFixed(d).replace(".", IDI === "en" ? "." : ",");
const minutos = (s) => (s < 60 ? Math.round(s) + " s" : Math.floor(s / 60) + " min" + (Math.round(s % 60) ? " " + Math.round(s % 60) + " s" : ""));

// ---------- página ----------
const seg = (clave, nombres) => `<div class="segmento tiro-seg" role="group">${Object.entries(nombres).map(([v, t]) => `<button type="button" data-pon="${clave}" data-v="${v}">${t}</button>`).join("")}</div>`;
const paso = (clave, t) => `<div class="fila"><span class="fila-txt"><span class="t">${t}</span><span class="s" data-nota="${clave}"></span></span><span class="tiro-paso"><button type="button" data-paso="${clave}" data-d="-1" aria-label="${L("Menos", "Less")}">−</button><b data-val="${clave}"></b><button type="button" data-paso="${clave}" data-d="1" aria-label="${L("Más", "More")}">+</button></span></div>`;
raiz.innerHTML = `
  <div class="tiro-col">
    <div class="tiro-marco"><div class="tiro-pantalla" id="tiro-pantalla"><canvas></canvas>
      <div class="tiro-hud"><div class="tiro-rep"></div><div class="tiro-marca">reviewairsoft.com</div><div class="tiro-centro"><b></b><span></span></div><div class="tiro-aviso"></div></div>
      <div class="tiro-mandos"><button type="button" data-hace="pausa">${L("Pausa", "Pause")}</button><button type="button" data-hace="salir">${L("Salir", "Exit")}</button></div>
      <div class="tiro-fin" hidden></div>
    </div></div>
    <button type="button" class="boton tiro-empezar" data-hace="empezar">${L("Empezar", "Start")}</button>
    <p class="nota tiro-resumen"></p>
  </div>
  <div class="tiro-col">
    <div class="lista">${EJERCICIOS.map((e) => `<button type="button" class="fila conf-op" data-pon="ej" data-v="${e}"><span class="fila-txt"><span class="t">${FICHA[e][0]}</span><span class="s">${FICHA[e][1]}</span></span><span class="conf-check">✓</span></button>`).join("")}</div>
    <h3 class="tiro-h">${L("Nivel", "Level")}</h3>${seg("nivel", N_NIVEL)}
    <h3 class="tiro-h">${L("Duración", "Duration")}</h3>${seg("dura", N_DURA)}
    <h3 class="tiro-h">${L("Luz", "Light")}</h3>${seg("luz", { dia: L("Encendida", "Lights on"), noche: L("A oscuras, con linterna", "Dark, with torch") })}
    <h3 class="tiro-h">${L("Tu pantalla", "Your screen")}</h3>
    <div class="lista">${paso("pulgadas", L("Tamaño", "Size"))}${paso("metros", L("Te colocas a", "Stand at"))}
      <button type="button" class="fila conf-op" data-pon="voz"><span class="fila-txt"><span class="t">${L("Avisos por voz", "Voice commands")}</span><span class="s">${L("«Preparado», «Pistola», «Recarga»", "“Stand by”, “Pistol”, “Reload”")}</span></span><span class="conf-check">✓</span></button></div>
  </div>`;
const $ = (s) => raiz.querySelector(s), pantalla = $("#tiro-pantalla"), lienzo = $("canvas");
const hud = { rep: $(".tiro-rep"), centro: $(".tiro-centro b"), sub: $(".tiro-centro span"), aviso: $(".tiro-aviso"), fin: $(".tiro-fin") };

function pintaAjustes() {
  raiz.querySelectorAll("[data-pon]").forEach((b) => { const on = b.dataset.pon === "voz" ? A.voz : A[b.dataset.pon] === b.dataset.v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $('[data-val="pulgadas"]').textContent = A.pulgadas + "″"; $('[data-val="metros"]').textContent = num(metros()) + " m";
  $('[data-nota="pulgadas"]').textContent = L("Diagonal de la tele o de la proyección", "TV or projection diagonal");
  $('[data-nota="metros"]').textContent = L(`Ideal para ${A.pulgadas}″: ${num(distanciaIdeal(A.pulgadas))} m`, F`Best for ${A.pulgadas}″: ${num(distanciaIdeal(A.pulgadas))} m`);
}

// ---------- texturas dibujadas ----------
function textura(w, h, dibuja, rx = 0, ry = rx) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; dibuja(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); }
  return t;
}
let semilla = 7; const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647); // siempre las mismas texturas
const manchas = (g, w, h, n, r, color) => { for (let i = 0; i < n; i++) { g.fillStyle = color(); g.beginPath(); g.ellipse(az() * w, az() * h, az() * r + 1, az() * r + 1, az() * 3, 0, 7); g.fill(); } };
const osb = () => textura(512, 512, (g, w, h) => { // tablero de virutas, lo típico de una casa de asalto
  g.fillStyle = "#a38a66"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    g.save(); g.translate(az() * w, az() * h); g.rotate(az() * 3.14); const l = 22 + az() * 46;
    g.fillStyle = `hsla(${29 + az() * 10}, ${22 + az() * 18}%, ${38 + az() * 26}%, .55)`; g.fillRect(-l / 2, -5, l, 5 + az() * 9); g.restore();
  }
  g.fillStyle = "rgba(40,24,10,.75)"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); // junta entre tableros
  for (let y = 24; y < h; y += 116) for (const x of [14, w - 10]) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
}, 1);
const hormigon = () => textura(512, 512, (g, w, h) => {
  g.fillStyle = "#77756f"; g.fillRect(0, 0, w, h);
  manchas(g, w, h, 500, 46, () => `rgba(${az() < 0.5 ? "50,48,45" : "150,147,140"},.05)`);
  manchas(g, w, h, 5000, 1.4, () => `rgba(${az() < 0.5 ? "30,28,26" : "185,182,174"},.35)`);
  g.strokeStyle = "rgba(25,24,22,.6)"; g.lineWidth = 2; g.strokeRect(0, 0, w, h);
}, 1);
const tablas = () => textura(256, 256, (g, w, h) => {
  for (let y = 0; y < 5; y++) { g.fillStyle = `hsl(31,${28 + az() * 10}%,${36 + az() * 12}%)`; g.fillRect(0, y * 52, w, 49); for (let k = 0; k < 14; k++) { g.fillStyle = "rgba(50,30,12,.16)"; g.fillRect(0, y * 52 + az() * 48, w, 1 + az() * 2); } g.fillStyle = "#1c1207"; g.fillRect(0, y * 52 + 49, w, 3); }
  g.fillStyle = "rgba(90,64,36,.95)"; g.fillRect(0, 0, 26, h); g.fillRect(w - 26, 0, 26, h);
});
const rotulo = (txt, color = "#151310") => textura(512, 192, (g, w, h) => { // plantilla de espray
  g.font = "800 120px Impact, 'Arial Narrow', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = color; g.globalAlpha = 0.82; g.fillText(txt, w / 2, h / 2);
  g.globalCompositeOperation = "destination-out"; g.globalAlpha = 1; manchas(g, w, h, 900, 2.4, () => "rgba(0,0,0,.5)"); g.fillRect(w / 2 - 210, h / 2 - 3, 420, 5);
});

// ---------- blancos ----------
const PX = 720, BW = 0.48, BH = 0.78; // el blanco mide 48 × 78 cm con cabeza
const contorno = (() => { const s = new T.Shape(); // hombros inclinados, cabeza cuadrada, base estrecha
  [[-0.15, 0], [0.15, 0], [0.24, 0.13], [0.24, 0.48], [0.14, 0.6], [0.08, 0.6], [0.08, 0.78], [-0.08, 0.78], [-0.08, 0.6], [-0.14, 0.6], [-0.24, 0.48], [-0.24, 0.13]].forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); return s; })();
const caraBlanco = (fondo, tinta, no) => textura(Math.round(PX * BW / BH), PX, (g, w, h) => {
  const e = h / BH, X = (x) => w / 2 + x * e, Y = (y) => h - y * e;
  g.fillStyle = fondo; g.fillRect(0, 0, w, h); manchas(g, w, h, 900, 3, () => `rgba(60,35,10,${no ? 0.03 : 0.07})`);
  if (!no) for (let y = 0; y < h; y += 7) { g.fillStyle = `rgba(60,35,10,${0.03 + az() * 0.05})`; g.fillRect(0, y, w, 2); }
  g.strokeStyle = tinta; g.lineWidth = 4;
  if (no) { // blanco = rehén: no se tira
    g.fillStyle = tinta; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `800 ${Math.round(e * 0.17)}px Arial, sans-serif`; g.fillText("NO", w / 2, Y(0.36));
    g.lineWidth = 12; g.strokeRect(X(-0.17), Y(0.47), 0.34 * e, 0.22 * e); return;
  }
  g.strokeRect(X(-0.08), Y(0.52), 0.16 * e, 0.3 * e); g.strokeRect(X(-0.05), Y(0.73), 0.1 * e, 0.06 * e);
  g.setLineDash([14, 10]); g.beginPath(); [[-0.1, 0.06], [0.1, 0.06], [0.17, 0.16], [0.17, 0.46], [0.1, 0.55], [-0.1, 0.55], [-0.17, 0.46], [-0.17, 0.16]].forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](X(x), Y(y))); g.closePath(); g.stroke();
});

const MAT = {}, GEO = {};
function recursos() {
  const std = (o) => new T.MeshStandardMaterial({ roughness: 0.9, ...o });
  const o = osb();
  MAT.pared = std({ map: o, color: "#a5a3a0" }) /* más oscura que el cartón, para que el blanco destaque */; MAT.suelo = std({ map: hormigon(), roughness: 0.82 }); MAT.tablas = std({ map: tablas() });
  MAT.carton = std({ map: caraBlanco("#c39a63", "rgba(35,20,8,.75)") }); MAT.no = std({ map: caraBlanco("#f1efe9", "#1b1b1d", true) });
  MAT.canto = std({ color: "#8a6a3e" }); MAT.liston = std({ color: "#8d6b41" });
  MAT.chapa = std({ color: "#2f4a63", metalness: 0.35, roughness: 0.55 }); MAT.oxido = std({ color: "#7a3d1e", roughness: 0.75 }); MAT.goma = std({ color: "#17181a", roughness: 0.95 });
  MAT.hierro = std({ color: "#26282b", metalness: 0.5, roughness: 0.6 }); MAT.naranja = std({ color: "#ff6b00", roughness: 0.6 });
  MAT.foco = new T.MeshBasicMaterial({ color: "#fff3dc" }); MAT.led = new T.MeshBasicMaterial({ color: "#ff7a14", toneMapped: false });
  GEO.blanco = new T.ExtrudeGeometry(contorno, { depth: 0.012, bevelEnabled: false });
  const p = GEO.blanco.attributes.position, uv = GEO.blanco.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / BW + 0.5, p.getY(i) / BH);
  GEO.liston = new T.BoxGeometry(0.035, 1.35, 0.02); GEO.pie = new T.BoxGeometry(0.5, 0.05, 0.3);
  GEO.aro = new T.RingGeometry(0.12, 0.185, 40); GEO.punto = new T.CircleGeometry(0.065, 24);
  GEO.bidon = new T.CylinderGeometry(0.29, 0.29, 0.88, 24); GEO.cerco = new T.TorusGeometry(0.293, 0.013, 6, 28); GEO.rueda = new T.TorusGeometry(0.23, 0.1, 10, 24);
}

// Un blanco sobre dos listones. «gira» = de canto hasta que le toca (como los de un campo policial); «abate» = tumbado y se levanta.
function hazBlanco(b) {
  const g = new T.Group(), eje = new T.Group(); g.add(eje);
  g.position.set(b.x, 0, b.z); g.rotation.y = b.mira != null ? b.mira : Math.atan2(-b.x, -b.z);
  const placa = (mat, x, y, z) => { const m = new T.Mesh(GEO.blanco, [mat, MAT.canto]); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; eje.add(m); return m; };
  placa(b.tipo === "no" ? MAT.no : MAT.carton, 0, 0.94, 0);
  if (b.tipo === "rehen") placa(MAT.no, (b.x * 997) % 1 > 0 ? 0.2 : -0.2, 0.8, 0.09); // el rehén tapa medio cuerpo
  for (const x of [-0.12, 0.12]) { const l = new T.Mesh(GEO.liston, MAT.liston); l.position.set(x, 0.675, -0.012); l.castShadow = true; eje.add(l); }
  if (b.eje === "gira") { const p = new T.Mesh(GEO.pie, MAT.hierro); p.position.y = 0.025; p.receiveShadow = true; g.add(p); }
  const luz = new T.Group(); luz.add(new T.Mesh(GEO.aro, MAT.led), new T.Mesh(GEO.punto, MAT.led)); luz.position.set(0, 1.27, 0.02); luz.visible = false; eje.add(luz);
  const o = { b, g, eje, luz, v: 0, meta: 0 };
  colocaBlanco(o); return o;
}
function colocaBlanco(o) {
  const s = o.v * o.v * (3 - 2 * o.v);
  if (o.b.eje === "gira") o.eje.rotation.y = (1 - s) * Math.PI / 2; else { o.eje.rotation.x = -(1 - s) * Math.PI * 0.495; o.g.visible = o.v > 0; }
}

// ---------- escenarios ----------
const caja = (w, h, d, mat, x, y, z, padre, sombra = true) => {
  const g = new T.BoxGeometry(w, h, d);
  if (mat === MAT.pared || mat === MAT.suelo) { // un tablero de 1,22 × 2,44 cada vez, sin estirar la textura
    const uv = g.attributes.uv, nm = g.attributes.normal; for (let i = 0; i < uv.count; i++) { const ny = Math.abs(nm.getY(i)) > 0.5, nx = Math.abs(nm.getX(i)) > 0.5; uv.setXY(i, uv.getX(i) * (nx ? d : w) / 1.22, uv.getY(i) * (ny ? d : h) / 1.22); }
  }
  const m = new T.Mesh(g, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = sombra; padre.add(m); return m;
};
const ALTO = 2.75;
function cartel(txt, x, y, z, ry, padre, ancho = 1.3, color) {
  const m = new T.Mesh(new T.PlaneGeometry(ancho, ancho * 0.375), new T.MeshStandardMaterial({ map: rotulo(txt, color), transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; padre.add(m);
}
function trasto(que, x, z, giro, padre) {
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = giro; padre.add(g);
  const mete = (geo, mat, y, rx = 0) => { const m = new T.Mesh(geo, mat); m.position.y = y; m.rotation.x = rx; m.castShadow = m.receiveShadow = true; g.add(m); };
  if (que === "bidon") { mete(GEO.bidon, giro > 0 ? MAT.chapa : MAT.oxido, 0.44); for (const y of [0.02, 0.3, 0.58, 0.87]) mete(GEO.cerco, giro > 0 ? MAT.chapa : MAT.oxido, y, Math.PI / 2); }
  else if (que === "ruedas") for (let i = 0; i < 3; i++) mete(GEO.rueda, MAT.goma, 0.1 + i * 0.2, Math.PI / 2);
  else if (que === "palet") { caja(1, 0.14, 0.8, MAT.tablas, 0, 0.07, 0, g); caja(1, 0.14, 0.8, MAT.tablas, 0.03, 0.22, 0.02, g); }
  else { caja(0.75, 0.62, 0.6, MAT.tablas, 0, 0.31, 0, g); if (giro > 0.15) caja(0.42, 0.34, 0.4, MAT.tablas, 0.1, 0.79, 0, g); }
}
function lampara(x, z, padre) { caja(1.3, 0.05, 0.16, MAT.hierro, x, 3.3, z, padre, false); caja(1.24, 0.03, 0.1, MAT.foco, x, 3.265, z, padre, false); for (const s of [-0.5, 0.5]) caja(0.012, 1.2, 0.012, MAT.hierro, x + s, 3.9, z, padre, false); }

function galeria(n) { // campo de tiro cubierto
  const g = new T.Group(), W = 4.2, F = -14.5;
  caja(W * 2, 0.1, 20, MAT.suelo, 0, -0.05, -6, g); caja(0.05, 4, 20, MAT.pared, -W, 2, -6, g, false).receiveShadow = true; caja(0.05, 4, 20, MAT.pared, W, 2, -6, g, false).receiveShadow = true;
  caja(W * 2, 4, 0.1, MAT.pared, 0, 2, F, g);
  for (let y = 0; y < 5; y++) for (let x = -7; x <= 7; x++) { const m = new T.Mesh(GEO.rueda, MAT.goma); m.scale.setScalar(0.9); m.position.set(x * 0.58 + (y % 2) * 0.29 - 0.14, 0.3 + y * 0.52, F + 0.16); m.receiveShadow = true; g.add(m); }
  for (const d of [5, 7, 10]) { caja(W * 2, 0.004, 0.05, MAT.naranja, 0, 0.002, -d, g, false); for (const s of [-1, 1]) cartel(d + " M", s * (W - 0.04), 1.75, -d, -s * Math.PI / 2, g, 1.2); }
  for (const [q, x, z, r] of [["bidon", -3.6, -5.8, 0.2], ["bidon", -3.55, -6.55, -0.2], ["ruedas", 3.6, -6.2, 0], ["caja", 3.5, -8.6, 0.25], ["palet", -3.4, -9, 0.1], ["bidon", 3.6, -11.6, 0.3]]) trasto(q, x, z, r, g);
  for (const z of [-3, -7.5, -12]) lampara(0, z, g);
  g.userData.focos = [[-1.3, -n + 3.2], [1.3, -n + 3.2]]; // por delante de los blancos, para que les dé de cara
  return g;
}

function casa(P) { // salas en fila separadas por tabiques con puerta
  const g = new T.Group(), { n, puertas, cajas } = P.salas, LG = SALA.largo, W = SALA.ancho / 2, H = SALA.puerta / 2, fondo = -n * LG;
  caja(SALA.ancho + 0.3, 0.1, n * LG + 12, MAT.suelo, 0, -0.05, fondo / 2 , g);
  for (const s of [-1, 1]) caja(0.1, ALTO, n * LG + 12, MAT.pared, s * (W + 0.05), ALTO / 2, fondo / 2, g);
  g.userData.puertas = [];
  for (let i = 0; i <= n; i++) {
    const z = -i * LG, x = puertas[i], izq = x - H + W, der = W - x - H;
    caja(izq, ALTO, 0.1, MAT.pared, -W + izq / 2, ALTO / 2, z, g); caja(der, ALTO, 0.1, MAT.pared, W - der / 2, ALTO / 2, z, g); caja(H * 2, ALTO - 2.1, 0.1, MAT.pared, x, (ALTO + 2.1) / 2, z, g);
    for (const s of [-1, 1]) caja(0.07, 2.13, 0.16, MAT.liston, x + s * (H - 0.01), 1.065, z, g); caja(H * 2 + 0.06, 0.07, 0.16, MAT.liston, x, 2.12, z, g);
    const hoja = new T.Group(); hoja.position.set(x - H + 0.03, 0, z - 0.02); g.add(hoja); // la hoja gira hacia dentro
    caja(H * 2 - 0.08, 2.05, 0.045, MAT.tablas, H - 0.04, 1.04, 0, hoja); caja(0.03, 0.14, 0.12, MAT.hierro, H * 2 - 0.2, 1.02, 0.02, hoja);
    g.userData.puertas.push({ hoja, v: 0, meta: 0 });
    cartel(i < n ? L("SALA ", "ROOM ") + (i + 1) : L("SALIDA", "EXIT"), x + (x > 0 ? -1 : 1) * (H + 0.85), 1.75, z + 0.06, 0, g, 1.2, i < n ? undefined : "#b23a06");
    if (i < n) lampara(0, z - LG / 2, g);
  }
  lampara(0, 3, g);
  cajas.forEach((c) => trasto(c.que, c.x, c.z, c.giro, g));
  g.userData.focos = [[0, 2.4], [0, -LG / 2]];
  return g;
}

// ---------- motor ----------
let R, escena, cam, hemi, frontal, linterna, focos, mundo = null, blancos = [], plan = null, idx = 0, reloj = 0, estado = "demo", antes = 0, calidad = 2, medidas = [];
function arranca() {
  R = new T.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" });
  R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  escena = new T.Scene(); escena.background = new T.Color("#08090a"); escena.fog = new T.Fog("#08090a", 9, 26);
  cam = new T.PerspectiveCamera(40, 16 / 9, 0.05, 28); cam.rotation.order = "YXZ"; escena.add(cam);
  hemi = new T.HemisphereLight("#fff4e2", "#5b5348", 1); frontal = new T.PointLight("#ffe9cc", 1, 14, 1.4); cam.add(frontal); escena.add(hemi);
  focos = [0, 1].map(() => { const f = new T.SpotLight("#ffe7c2", 1, 16, 1.15, 0.7, 1.4); f.castShadow = true; f.shadow.mapSize.set(1024, 1024); f.shadow.bias = -0.0006; f.shadow.normalBias = 0.03; f.shadow.camera.near = 0.5; escena.add(f, f.target); return f; });
  linterna = new T.SpotLight("#eef4ff", 1, 26, 0.36, 0.55, 1.1); linterna.position.set(0.16, -0.2, 0.1); linterna.target.position.set(0, -0.05, -6); linterna.castShadow = true; linterna.shadow.mapSize.set(1024, 1024); linterna.shadow.bias = -0.0008; linterna.shadow.normalBias = 0.03; cam.add(linterna, linterna.target);
  recursos();
  lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (estado !== "demo") salir(); });
}
const colocaFoco = (f, [x, z]) => { f.position.set(x, 3.25, z); f.target.position.set(x, 0, z - (plan.salas ? 0.6 : 2.6)); };
function luces() {
  const noche = A.luz === "noche";
  hemi.intensity = noche ? 0.07 : 2; frontal.intensity = noche ? 0 : 6; linterna.visible = noche; linterna.intensity = 48;
  focos.forEach((f) => { f.visible = !noche; f.intensity = 46; }); MAT.foco.color.set(noche ? "#1b1b1b" : "#fff3dc");
  R.toneMappingExposure = noche ? 1.15 : plan.salas ? 1.3 : 1;
}
function libera(g) { g.traverse((m) => { if (!m.isMesh) return; if (!Object.values(GEO).includes(m.geometry)) m.geometry.dispose(); [].concat(m.material).forEach((x) => { if (!Object.values(MAT).includes(x)) { if (x.map) x.map.dispose(); x.dispose(); } }); }); escena.remove(g); }
function monta() {
  if (mundo) libera(mundo);
  plan = crearPlan(A.ej, { nivel: A.nivel, duracion: A.dura, campo: campoVisual(A.pulgadas, metros()) });
  mundo = plan.salas ? casa(plan) : galeria([5, 7, 9][NIVELES.indexOf(A.nivel)]);
  blancos = plan.blancos.map((b) => { const o = hazBlanco(b); mundo.add(o.g); return o; });
  if (!plan.salas) blancos.forEach((o, i) => (o.g.visible = i < 5)); // en reflejos hay varios blancos por hueco: solo se ve el que toca
  mundo.userData.focos.forEach((p, i) => colocaFoco(focos[i], p));
  escena.add(mundo); luces(); idx = 0; reloj = 0; hud.rep.textContent = ""; centro(); aviso(); ajusta();
  $(".tiro-resumen").textContent = L(`${plan.salas ? plan.reps + " salas" : plan.resumen.tiros + " blancos"} en ${minutos(plan.dur)} · te pones a ${num(metros())} m de la pantalla`, F`${plan.salas ? L("", "Rooms") + ": " + plan.reps : L("", "Targets") + ": " + plan.resumen.tiros} · ${minutos(plan.dur)} · stand ${num(metros())} m from the screen`) + (A.veces ? L(` · llevas ${A.veces} ${A.veces === 1 ? "entrenamiento" : "entrenamientos"} y ${A.tiros} blancos`, F` · so far: sessions ${A.veces}, targets ${A.tiros}`) : "");
}
function ajusta() {
  const w = pantalla.clientWidth || 1, h = pantalla.clientHeight || 1; pantalla.style.fontSize = Math.min(w, h * 1.78) / 100 + "px";
  R.setPixelRatio([0.6, 1, Math.min(window.devicePixelRatio || 1, 1.75)][calidad]); R.setSize(w, h, false);
  cam.aspect = w / h; cam.fov = T.MathUtils.radToDeg(2 * Math.atan(Math.tan(campoVisual(A.pulgadas, metros()) / 2) / cam.aspect)); cam.updateProjectionMatrix();
}
// Si la tele va a tirones se bajan primero las sombras y la nitidez, y luego la resolución
function vigila(ms) {
  medidas.push(ms); if (medidas.length < 45) return;
  const media = medidas.sort((a, b) => a - b)[22]; medidas = [];
  if (media > 30 && calidad) { calidad--; R.shadowMap.enabled = false; [...focos, linterna].forEach((l) => (l.castShadow = false)); escena.traverse((m) => m.isMesh && [].concat(m.material).forEach((x) => (x.needsUpdate = true))); ajusta(); }
}

const centro = (k) => { const [a, b] = CENTRO[k] || ["", ""]; hud.centro.textContent = a; hud.sub.textContent = b; };
const aviso = (k) => { hud.aviso.textContent = AVISO[k] || ""; hud.aviso.classList.toggle("on", !!k); };
const HACE = {
  rep: (e) => (hud.rep.textContent = (plan.salas ? L("SALA ", "ROOM ") : "") + e.n + " / " + plan.reps),
  centro: (e) => centro(e.txt), aviso: (e) => aviso(e.txt), voz: (e) => habla(VOZ[e.txt]),
  pita: (e) => (e.son === "salida" ? pitido(1950, 0.32) : (pitido(1300, 0.13), pitido(1300, 0.13, 0.2))),
  sube: (e) => { const o = blancos[e.i]; if (!plan.salas && plan.blancos.length > 5) blancos.forEach((q, j) => { if (j % 5 === e.i % 5) q.g.visible = q === o; }); o.meta = 1; if (!e.mudo) golpe(1500, 0.07, 0.5); },
  baja: (e) => { blancos[e.i].meta = 0; if (!e.mudo) golpe(900, 0.05, 0.25); },
  marca: (e) => (blancos[e.i].luz.visible = true), desmarca: (e) => (blancos[e.i].luz.visible = false),
  tic: () => pitido(900, 0.05), clic: () => { golpe(3500, 0.02, 0.8); golpe(2600, 0.025, 0.6, 0.09); }, paso: () => golpe(130, 0.09, 0.5),
  puerta: (e) => { mundo.userData.puertas[e.s].meta = 1; golpe(220, 0.22, 1.4); golpe(1200, 0.08, 0.5); },
  sala: (e) => colocaFoco(focos[e.s % 2 ? 0 : 1], [0, -e.s * SALA.largo - SALA.largo / 2]), luz: () => {}
};
const suave = (o, dt, seg) => { const p = o.v; o.v = o.meta > o.v ? Math.min(o.meta, o.v + dt / seg) : Math.max(o.meta, o.v - dt / seg); return p !== o.v; };

function paso1(dt) {
  reloj += dt;
  while (idx < plan.ev.length && plan.ev[idx].t <= reloj) { const e = plan.ev[idx++]; HACE[e.k](e); }
  blancos.forEach((o) => { if (suave(o, dt, 0.16)) colocaBlanco(o); });
  (mundo.userData.puertas || []).forEach((p) => { if (suave(p, dt, 0.4)) p.hoja.rotation.y = 1.75 * (1 - (1 - p.v) ** 3); });
  if (reloj >= plan.dur) { if (estado === "juega") termina(); else monta(); }
}
function bucle(ahora) {
  requestAnimationFrame(bucle);
  const dt = Math.min(0.25, Math.max(0, (ahora - antes) / 1000)); antes = ahora;
  if (document.hidden || (estado === "demo" && !aLaVista)) return;
  if (estado === "cuenta") cuentaAtras(dt); else if (estado === "demo" || estado === "juega") paso1(dt);
  const c = camaraEn(plan.cam, reloj), anda = plan.salas ? Math.sin(reloj * 12.5) * 0.012 * Math.min(1, Math.abs(c.z - (cam.userData.z ?? c.z)) / Math.max(dt, 0.001)) : 0;
  cam.userData.z = c.z; cam.position.set(c.x, OJOS + anda, c.z); cam.rotation.set(plan.salas ? -0.035 : -0.045, -c.a, 0);
  R.render(escena, cam);
  if (estado === "juega" && dt) vigila(dt * 1000);
}
let aLaVista = true;

// ---------- sonido ----------
let ac = null, ruido = null;
function sonido() {
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  if (!ac) { ac = new C(); ruido = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (ac.state !== "running") ac.resume();
}
const suena = () => ac && estado !== "demo"; // la demostración de la página va muda
function pitido(hz, dura, tras = 0) {
  if (!suena()) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + tras;
  o.type = "square"; o.frequency.value = hz; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.32, t + 0.004); g.gain.setValueAtTime(0.32, t + dura - 0.01); g.gain.linearRampToValueAtTime(0, t + dura);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dura + 0.02);
}
function golpe(hz, dura, vol, tras = 0) {
  if (!suena()) return; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + tras;
  s.buffer = ruido; f.type = "bandpass"; f.frequency.value = hz; f.Q.value = 0.8; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dura * 2);
  s.connect(f).connect(g).connect(ac.destination); s.start(t, Math.random() * 0.2, dura * 2 + 0.02);
}
function habla(txt) {
  if (estado === "demo" || !A.voz || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(txt); u.lang = ((window.IDIOMAS_LISTA || []).find((x) => x[0] === IDI) || [0, 0, "es-ES"])[2]; u.rate = 1.15; speechSynthesis.cancel(); speechSynthesis.speak(u);
}

// ---------- sesión ----------
let falta = 0, bloqueo = null, previo = "juega";
async function despierta() { try { bloqueo = await navigator.wakeLock.request("screen"); } catch (e) {} }
function empezar() {
  sonido(); hud.fin.hidden = true; pantalla.classList.add("jugando"); document.documentElement.classList.add("tiro-quieto");
  const pide = pantalla.requestFullscreen || pantalla.webkitRequestFullscreen;
  if (pide && !(document.fullscreenElement || document.webkitFullscreenElement)) try { const p = pide.call(pantalla); if (p && p.catch) p.catch(() => {}); } catch (e) {}
  despierta(); estado = "demo"; monta(); medidas = []; falta = 10; estado = "cuenta"; pantalla.classList.remove("en-pausa"); muestraMandos(); botonPausa();
}
function cuentaAtras(dt) {
  const a = Math.ceil(falta); falta -= dt; const b = Math.ceil(falta);
  if (b < a && b < 4 && b > 0) pitido(700, 0.06);
  hud.centro.textContent = L(`COLÓCATE A ${num(metros())} m`, F`STAND AT ${num(metros())} m`);
  hud.sub.textContent = L(`Sin bolas y sin cargador · nunca dispares a la pantalla · ${Math.max(1, b)}`, F`No BBs, no magazine · never fire at the screen · ${Math.max(1, b)}`);
  if (falta <= 0) { centro(); estado = "juega"; }
}
const botonPausa = () => ($('[data-hace="pausa"]').textContent = estado === "pausa" ? L("Seguir", "Resume") : L("Pausa", "Pause"));
function pausa() {
  if (estado === "pausa") { estado = previo; antes = performance.now(); sonido(); } else if (estado === "juega" || estado === "cuenta") { previo = estado; estado = "pausa"; } else return;
  pantalla.classList.toggle("en-pausa", estado === "pausa"); botonPausa(); muestraMandos();
}
function termina() {
  estado = "fin"; A.veces++; A.tiros += plan.resumen.tiros; guarda();
  const sube = NIVELES[NIVELES.indexOf(A.nivel) + 1], d = [[plan.resumen.tiros, L("blancos", "targets")], ...(plan.resumen.rehenes ? [[plan.resumen.rehenes, L("rehenes", "hostages")]] : []), [minutos(plan.dur), L("de ejercicio", "of drill")]];
  hud.fin.innerHTML = `<b>${L("HECHO", "DONE")}</b><p>${FICHA[A.ej][0]} · ${N_NIVEL[A.nivel]}</p><div class="tiro-datos">${d.map(([n, t]) => `<span><b>${n}</b>${t}</span>`).join("")}</div>
    <div class="tiro-fin-bot"><button type="button" data-hace="empezar">${L("Repetir", "Again")}</button>${sube ? `<button type="button" data-hace="subir">${L("Subir a ", "Move up to ")}${N_NIVEL[sube].toLowerCase()}</button>` : ""}<button type="button" data-hace="salir">${L("Menú", "Menu")}</button></div>`;
  hud.fin.hidden = false; hud.fin.querySelector("button").focus({ preventScroll: true });
}
function salir() {
  if (estado === "demo") return;
  estado = "demo"; pantalla.classList.remove("jugando", "en-pausa", "con-mandos"); document.documentElement.classList.remove("tiro-quieto"); hud.fin.hidden = true;
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (bloqueo) { bloqueo.release().catch(() => {}); bloqueo = null; }
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
  monta(); $(".tiro-empezar").focus({ preventScroll: true });
}
let quita = 0;
function muestraMandos() { pantalla.classList.add("con-mandos"); clearTimeout(quita); quita = setTimeout(() => { if (estado !== "pausa") pantalla.classList.remove("con-mandos"); }, 3000); }

raiz.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const { hace, pon, v, paso: p, d } = b.dataset;
  if (hace === "empezar") return empezar(); if (hace === "pausa") return pausa(); if (hace === "salir") return salir();
  if (hace === "subir") { A.nivel = NIVELES[NIVELES.indexOf(A.nivel) + 1]; guarda(); pintaAjustes(); return empezar(); }
  if (pon === "voz") A.voz = !A.voz; else if (pon) A[pon] = v;
  if (p === "pulgadas") { A.pulgadas = Math.max(24, Math.min(200, A.pulgadas + d * (A.pulgadas >= 100 && !(A.pulgadas === 100 && d < 0) ? 10 : 1))); A.metros = null; }
  if (p === "metros") A.metros = Math.max(0.6, Math.min(8, Math.round((metros() + d * 0.1) * 10) / 10));
  guarda(); pintaAjustes(); if (pon === "luz") luces(); else if (pon !== "voz") monta();
});
pantalla.addEventListener("pointermove", () => estado !== "demo" && muestraMandos());
pantalla.addEventListener("pointerdown", () => estado !== "demo" && muestraMandos());

// Teclado y mando a distancia: OK/espacio = pausa, atrás = salir (10009 Samsung, 461 LG), flechas = moverse entre botones
document.addEventListener("keydown", (e) => {
  const atras = ["Escape", "Backspace", "GoBack", "BrowserBack", "XF86Back"].includes(e.key) || e.keyCode === 10009 || e.keyCode === 461;
  if (estado !== "demo") {
    if (atras) { e.preventDefault(); return salir(); }
    if ((e.key === "Enter" || e.key === " " || e.key === "MediaPlayPause") && estado !== "fin") { e.preventDefault(); return pausa(); }
  }
  const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], act = document.activeElement;
  if (!dir || !act || !raiz.contains(act)) return;
  const c = (r) => [r.left + r.width / 2, r.top + r.height / 2], [x, y] = c(act.getBoundingClientRect());
  const zona = estado === "fin" ? hud.fin : raiz; let mejor = null;
  zona.querySelectorAll("button").forEach((b) => {
    const r = b.getBoundingClientRect(); if (b === act || !r.width || (estado === "demo" && pantalla.contains(b))) return;
    const [bx, by] = c(r), av = (bx - x) * dir[0] + (by - y) * dir[1], lado = Math.abs((bx - x) * dir[1]) + Math.abs((by - y) * dir[0]);
    if (av > 4 && (!mejor || av + lado * 2 < mejor.p)) mejor = { b, p: av + lado * 2 };
  });
  if (mejor) { e.preventDefault(); mejor.b.focus(); }
});
const cambiaPleno = () => { if (!document.fullscreenElement && !document.webkitFullscreenElement && estado !== "demo") salir(); };
document.addEventListener("fullscreenchange", cambiaPleno); document.addEventListener("webkitfullscreenchange", cambiaPleno);
document.addEventListener("visibilitychange", () => { if (document.hidden) { if (estado === "juega" || estado === "cuenta") pausa(); } else if (estado !== "demo") despierta(); });

// Botón de modo claro / noche de la cabecera (en el resto de páginas lo lleva app.js, que aquí no se carga)
document.addEventListener("click", (e) => {
  if (!e.target.closest || !e.target.closest(".tema")) return;
  const claro = document.documentElement.classList.toggle("claro"); try { localStorage.setItem("tema", claro ? "claro" : "noche"); } catch (err) {}
});

// ---------- arranque ----------
pintaAjustes();
try {
  arranca(); monta();
  new ResizeObserver(ajusta).observe(pantalla);
  if (window.IntersectionObserver) new IntersectionObserver((e) => (aLaVista = e[0].isIntersecting)).observe(pantalla);
  requestAnimationFrame((t) => { antes = t; bucle(t); });
  if (/TV|Tizen|Web0S|webOS|BRAVIA|AFT|CrKey/.test(navigator.userAgent)) $(".tiro-empezar").focus({ preventScroll: true });
} catch (e) {
  console.warn(e);
  raiz.innerHTML = `<div class="lista"><div class="fila"><span class="fila-txt"><span class="t">${L("Este navegador no puede con el 3D", "This browser can't run the 3D")}</span><span class="s">${L("Abre esta página en el móvil o el ordenador y pásala a la tele por HDMI o compartiendo pantalla.", "Open this page on your phone or computer and send it to the TV over HDMI or by sharing the screen.")}</span></span></div></div>`;
}
