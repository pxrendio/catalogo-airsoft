/* Configurador 3D (base M4) con modelos reales de Sketchfab (licencia CC BY, créditos en CREDITOS y en la página).
 * Los .glb están en modelos/ ya recortados y con texturas reducidas. Las piezas enlazan a su ficha (campo cat). */
import * as T from "./vendor/three.js";

const CFG = window.CONFIG || {};
const N = window.CatalogoNucleo.crear(CFG, window.CATALOGO_BASE);
N.construir(null);
const L = N.L, esc = window.CatalogoNucleo.esc;
const raiz = document.getElementById("conf");

// ---------- modelos y créditos ----------
const SF = "https://sketchfab.com/3d-models/";
const CREDITOS = [
  ["Low-Poly M4a1", "TastyTony", SF + "low-poly-m4a1-8cab1cbeb82c4396a154f9fc8771417b"],
  ["Low-Poly Trijicon ACOG scope & RMR reflex sight", "notcplkerry", SF + "low-poly-trijicon-acog-scope-rmr-reflex-sight-bdc3487c2b5b40148347e1f68c2f1c86"],
  ["EoTech EXPS3-0 Holographic Weapon Sight Lowpoly", "valterjherson1", SF + "eotech-exps3-0-holographic-weapon-sight-lowpoly-45e4fcdfb1b34756ab9e866564a12f66"],
  ["AR15 M4 M16 Sniper Rifle Stock", "Socksthecat", SF + "ar15-m4-m16-sniper-rifle-stock-98cda92940374da49c55d62f3b2f5a2a"],
  ["Weapon lights", "shirioko", SF + "weapon-lights-d8315946217a40b38808353a7ce81520"],
  ["Silencers Pack 1", "Pedro Belthori", SF + "silencers-pack-1-e96a019757a6440390edfef888f0867e"]
];
// Medidas en unidades del modelo de la M4 (cañón hacia +x). RAIL = altura del raíl superior.
const RAIL = 14.4, EJE = 8.6;
// Cada pieza: archivo, giro en Y para ponerla a lo largo del arma, largo final y dónde empieza (x), apoya (y) y centro (z).
const P = {
  rmr: { glb: "rmr", giro: 1, largo: 10, x: -10, y: RAIL, z: 0 },
  eotech: { glb: "eotech", giro: 1, largo: 19, x: -14, y: RAIL - 0.5, z: 0 },
  acog: { glb: "acog", giro: 1, largo: 24, x: -22, y: RAIL - 0.3, z: 0 },
  culata: { glb: "culata", giro: 1, largo: 40, x: -88, ytop: 12, z: 0 },
  sil: { glb: "silenciador", giro: 1, largo: 34, x: 84, yc: EJE, z: 0 },
  m300: { glb: "m300", giro: 1, largo: 17, x: 38, yc: EJE - 1, z: 12 },
  m600: { glb: "m600", giro: 1, largo: 17, x: 38, yc: EJE - 1, z: 12 }
};

// ---------- opciones (añadir aquí más piezas) ----------
const HUECOS = [
  { id: "mira", t: ["Mira", "Optic"], foco: [-5, 18], ops: [
    { id: "no", t: ["Alza de serie", "Iron sights"], serie: 1 },
    { id: "rmr", t: ["Punto rojo compacto", "Compact red dot"], pieza: "rmr", cat: "aim-o-replica-aimpoint-t1-t2", extra: [["pts-unity-tactical-fast-mrds-mount", ["Montura alta: apuntas más cómodo con máscara.", "Tall mount: easier to aim with a mask on."]]] },
    { id: "eotech", t: ["Holográfica tipo EOTech", "EOTech-style holo"], pieza: "eotech", cat: "aim-o-replica-eotech-552" },
    { id: "acog", t: ["Visor 4x tipo ACOG", "ACOG-style 4x scope"], pieza: "acog", cat: "vector-optics-visor-1-4x24" }] },
  { id: "culata", t: ["Culata", "Stock"], foco: [-65, 2], ops: [
    { id: "m4", t: ["M4 de serie", "Stock M4"], serie: 1 },
    { id: "fija", t: ["Culata ajustable de tirador", "Adjustable marksman stock"], pieza: "culata", cat: "pts-culata-eps-enhanced-polymer-stock" }] },
  { id: "bocacha", t: ["Bocacha", "Muzzle"], foco: [95, 8], ops: [
    { id: "a2", t: ["Apagallamas de serie", "Stock flash hider"], serie: 1 },
    { id: "sil", t: ["Silenciador 14 mm CCW", "14 mm CCW suppressor"], pieza: "sil", cat: "varios-silenciador-14-mm-ccw" }] },
  { id: "luz", t: ["Linterna", "Light"], foco: [45, 8], ops: [
    { id: "no", t: ["Sin linterna", "No light"] },
    { id: "m300", t: ["Linterna tipo M300", "M300-style light"], pieza: "m300", cat: "element-linterna-m300-m600-replica" },
    { id: "m600", t: ["Linterna tipo M600", "M600-style light"], pieza: "m600", cat: "element-linterna-m300-m600-replica" }] }
];
const sel = {};
HUECOS.forEach((h) => (sel[h.id] = h.ops[0].id));
(location.hash.match(/c=([\w.-]+)/) || [, ""])[1].split(".").forEach((v, i) => { const h = HUECOS[i]; if (h && h.ops.some((o) => o.id === v)) sel[h.id] = v; });
let hueco = HUECOS[0].id;

// ---------- escena ----------
raiz.innerHTML = `<div class="conf-vista"><canvas aria-label="${L("Réplica en 3D: arrastra para girarla", "3D replica: drag to rotate")}"></canvas>
  <button type="button" class="conf-centrar">${L("Centrar", "Reset view")}</button><span class="conf-ayuda">${L("Arrastra para girar · pellizca para acercar", "Drag to rotate · pinch to zoom")}</span></div>
  <div class="conf-panel"><div class="conf-huecos" role="tablist"></div><div class="lista conf-ops"></div>
  <section class="conf-compra"></section>
  <p class="nota conf-creditos">${L("Modelos 3D de Sketchfab (licencia CC BY 4.0, recortados y adaptados):", "3D models from Sketchfab (CC BY 4.0 licence, trimmed and adapted):")}
  ${CREDITOS.map(([n, a, u]) => `<a href="${u}" rel="noopener" target="_blank">${esc(n)}</a> (${esc(a)})`).join(" · ")}</p></div>`;
const canvas = raiz.querySelector("canvas");
const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.toneMapping = T.ACESFilmicToneMapping;
const escena = new T.Scene();
escena.environment = new T.PMREMGenerator(R).fromScene(new T.RoomEnvironment(), 0.04).texture;
const sol = new T.DirectionalLight(0xffffff, 1.6); sol.position.set(30, 80, 60); escena.add(sol);
const cam = new T.PerspectiveCamera(30, 1, 1, 1000);
const ctl = new T.OrbitControls(cam, canvas);
ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 25; ctl.maxDistance = 320;
const ESC = 0.5; // la M4 mide ~190 unidades: a la mitad para que la cámara quede como antes
const VISTA = { pos: new T.Vector3(3, 30, 190), obj: new T.Vector3(3, 2, 0) };
const arma = new T.Group(); arma.scale.setScalar(ESC); escena.add(arma);

// ---------- carga de modelos ----------
const cargador = new T.GLTFLoader(), cache = {};
// pasa cada modelo a mallas fijas (algunos vienen con esqueleto) en las coordenadas del modelo: así se pueden clonar y recortar
function plano(raizM) {
  raizM.updateMatrixWorld(true); const g = new T.Group(), v = new T.Vector3();
  raizM.traverse((m) => { if (!m.isMesh) return;
    const a = m.geometry.attributes, pos = new Float32Array(a.position.count * 3), geo = new T.BufferGeometry();
    for (let i = 0; i < a.position.count; i++) { m.getVertexPosition(i, v).applyMatrix4(m.matrixWorld); v.toArray(pos, i * 3); }
    geo.setAttribute("position", new T.BufferAttribute(pos, 3));
    if (a.uv) geo.setAttribute("uv", a.uv.clone ? new T.BufferAttribute(Float32Array.from({ length: a.uv.count * 2 }, (_, k) => k % 2 ? a.uv.getY(k >> 1) : a.uv.getX(k >> 1)), 2) : a.uv);
    if (m.geometry.index) geo.setIndex([...m.geometry.index.array]);
    geo.computeVertexNormals(); g.add(new T.Mesh(geo, m.material)); });
  return g;
}
const cargar = (f) => (cache[f] ||= new Promise((ok, mal) => cargador.load(`${N.recurso("modelos/" + f + ".glb")}`, (g) => ok(plano(g.scene)), undefined, mal)));
async function pieza(id) {
  const c = P[id], g = new T.Group(), m = (await cargar(c.glb)).clone(true);
  m.rotation.y = c.giro * Math.PI / 2; g.add(m); g.updateMatrixWorld(true);
  let b = new T.Box3().setFromObject(g, true); g.scale.setScalar(c.largo / (b.max.x - b.min.x)); g.updateMatrixWorld(true);
  b = new T.Box3().setFromObject(g, true);
  g.position.set(c.x - b.min.x, c.yc != null ? c.yc - (b.min.y + b.max.y) / 2 : c.ytop != null ? c.ytop - b.max.y : c.y - b.min.y, c.z - (b.min.z + b.max.z) / 2);
  return g;
}
// quita de la M4 los triángulos que cumplan fuera(x, y) (coordenadas del modelo): así cambiamos culata o quitamos el alza
function recortar(obj, fuera) {
  obj.traverse((m) => { if (!m.isMesh) return;
    const g = m.geometry = m.geometry.clone(), p = g.attributes.position, idx = g.index ? g.index.array : [...Array(p.count).keys()], keep = [];
    const xy = (i) => [p.getX(i), p.getY(i)];
    for (let i = 0; i < idx.length; i += 3) { let cx = 0, cy = 0; for (let k = 0; k < 3; k++) { const [x, y] = xy(idx[i + k]); cx += x / 3; cy += y / 3; }
      if (!fuera(cx, cy)) keep.push(idx[i], idx[i + 1], idx[i + 2]); }
    g.setIndex(keep); });
}

let turno = 0;
async function montar() {
  const yo = ++turno;
  const base = (await cargar("m4")).clone(true), extra = [];
  for (const h of HUECOS) { const op = h.ops.find((o) => o.id === sel[h.id]); if (op.pieza) { const p = await pieza(op.pieza); p.traverse((o) => (o.userData.hueco = h.id)); extra.push(p); } }
  if (yo !== turno) return;
  arma.clear(); arma.add(base);
  recortar(base, (x, y) => (sel.culata !== "m4" && x < -52 && y > -14) || (sel.mira !== "no" && x > -34 && x < -15 && y > RAIL + 0.3));
  extra.forEach((p) => arma.add(p));
  pedir();
}

// ---------- cámara y pintado bajo demanda ----------
let anim = null, pendiente = false;
function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }
function pintar() {
  pendiente = false;
  if (anim) { const k = Math.min(1, (performance.now() - anim.t0) / 600), e = 1 - Math.pow(1 - k, 3);
    cam.position.lerpVectors(anim.p0, anim.p1, e); ctl.target.lerpVectors(anim.o0, anim.o1, e); if (k >= 1) anim = null; }
  if (ctl.update() || anim) pedir();
  R.render(escena, cam);
}
function volar(obj, dist) {
  const dir = cam.position.clone().sub(ctl.target).normalize();
  anim = { t0: performance.now(), p0: cam.position.clone(), o0: ctl.target.clone(), o1: obj.clone(), p1: obj.clone().add(dir.multiplyScalar(dist)) }; pedir();
}
function centrar() { anim = { t0: performance.now(), p0: cam.position.clone(), o0: ctl.target.clone(), p1: VISTA.pos.clone(), o1: VISTA.obj.clone() }; pedir(); }
function tamano() { const w = canvas.clientWidth, h = canvas.clientHeight; R.setSize(w, h, false); cam.aspect = w / h;
  const d = Math.max(150, 66 / (Math.tan(Math.PI / 12) * cam.aspect)); VISTA.pos.sub(VISTA.obj).setLength(d).add(VISTA.obj); cam.position.copy(VISTA.pos); ctl.target.copy(VISTA.obj); cam.updateProjectionMatrix(); pedir(); }
cam.position.copy(VISTA.pos); ctl.target.copy(VISTA.obj);
ctl.addEventListener("change", pedir);
new ResizeObserver(tamano).observe(canvas);
raiz.querySelector(".conf-centrar").onclick = centrar;

// tocar una pieza abre sus opciones
const ray = new T.Raycaster(); let abajo = null;
canvas.addEventListener("pointerdown", (e) => (abajo = [e.clientX, e.clientY]));
canvas.addEventListener("pointerup", (e) => {
  if (!abajo || Math.hypot(e.clientX - abajo[0], e.clientY - abajo[1]) > 5) return;
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
  const h = ray.intersectObject(arma, true)[0]; if (!h) return;
  const x = arma.worldToLocal(h.point.clone()).x; // en la M4 de serie, la zona tocada dice la pieza
  elegirHueco(h.object.userData.hueco || (x < -40 ? "culata" : x > 85 ? "bocacha" : x > 20 ? "luz" : "mira"), true);
});

// ---------- panel ----------
const nombre = (o) => L(...o.t);
const ficha = (id) => N.datos.porId[id];
function elegirHueco(id, volarA) {
  hueco = id; panel();
  const h = HUECOS.find((x) => x.id === id);
  if (volarA) volar(new T.Vector3(h.foco[0] * ESC, h.foco[1] * ESC, 0), 70);
}
function panel() {
  raiz.querySelector(".conf-huecos").innerHTML = HUECOS.map((h) => `<button type="button" role="tab" aria-selected="${h.id === hueco}" data-h="${h.id}"><span class="s">${esc(L(...h.t))}</span><span class="t">${esc(nombre(h.ops.find((o) => o.id === sel[h.id])))}</span></button>`).join("");
  const h = HUECOS.find((x) => x.id === hueco);
  raiz.querySelector(".conf-ops").innerHTML = h.ops.map((o) => { const p = o.cat && ficha(o.cat);
    return `<button type="button" class="fila conf-op${sel[h.id] === o.id ? " on" : ""}" data-o="${o.id}"><span class="fila-txt"><span class="t">${esc(nombre(o))}</span>${p ? `<span class="s">${esc(p.nombre)}</span>` : o.serie ? `<span class="s">${L("Viene con la réplica", "Comes with the replica")}</span>` : ""}</span><span class="conf-check">✓</span></button>`; }).join("");
  raiz.querySelectorAll(".conf-huecos button").forEach((b) => (b.onclick = () => elegirHueco(b.dataset.h, true)));
  raiz.querySelectorAll(".conf-op").forEach((b) => (b.onclick = () => { sel[hueco] = b.dataset.o; history.replaceState(null, "", "#c=" + HUECOS.map((x) => sel[x.id]).join(".")); montar(); panel(); }));
  compra();
}
function compra() {
  const items = [];
  HUECOS.forEach((h) => { const o = h.ops.find((x) => x.id === sel[h.id]); if (o.cat) items.push([o.cat, L(...h.t)]); (o.extra || []).forEach(([id, txt]) => items.push([id, L(...txt)])); });
  const filas = items.filter(([id]) => ficha(id)).map(([id, por]) => { const p = ficha(id);
    return `<a class="fila" href="${N.href("p/" + id + "/")}">${N.icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span><span class="s">${esc(por)}</span></span><span class="chev">›</span></a>`; }).join("");
  const bases = N.datos.productos.filter((p) => p.plataformas.includes("m4-aeg") && p.plataformas.includes("rail-picatinny") && p.categoria === "Fusiles de asalto")
    .sort((a, b) => b.reviews.length - a.reviews.length || b.opiniones.length - a.opiniones.length).slice(0, 4);
  raiz.querySelector(".conf-compra").innerHTML = `<h2>${L("Qué comprar", "What to buy")}</h2>
    ${filas ? `<div class="lista">${filas}</div>` : `<p class="nota">${L("Elige alguna pieza y aquí te sale la lista.", "Pick some parts and your list shows up here.")}</p>`}
    ${sel.bocacha !== "a2" ? `<p class="nota">${L("Comprueba que tu réplica tiene rosca de 14 mm a izquierdas (CCW), la de casi todas las M4.", "Check your replica has a 14 mm counter-clockwise (CCW) thread, like almost every M4.")}</p>` : ""}
    <h3>${L("Réplicas M4 donde encaja todo", "M4 replicas it all fits on")}</h3>
    <div class="lista">${bases.map((p) => `<a class="fila" href="${N.href("p/" + p.id + "/")}">${N.icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span></span><span class="chev">›</span></a>`).join("")}</div>
    <div class="conf-botones"><button type="button" class="pill grande conf-copiar">${L("Copiar enlace de mi configuración", "Copy link to my build")}</button></div>`;
  raiz.querySelector(".conf-copiar").onclick = (e) => navigator.clipboard.writeText(location.href).then(() => (e.target.textContent = L("Enlace copiado", "Link copied")));
}

montar(); panel();
