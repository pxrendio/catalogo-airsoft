/* Configurador 3D (base M4). Modelo hecho con piezas 3D sencillas; cada opción puede cargar un .glb propio
 * (campo glb) cuando haya modelos con licencia libre. Las piezas enlazan a su ficha del catálogo (campo cat). */
import * as T from "./vendor/three.js";

const CFG = window.CONFIG || {};
const N = window.CatalogoNucleo.crear(CFG, window.CATALOGO_BASE);
N.construir(null);
const L = N.L, esc = window.CatalogoNucleo.esc;
const raiz = document.getElementById("conf");

// ---------- opciones (añadir aquí más piezas) ----------
const HUECOS = [
  { id: "mira", t: ["Mira", "Optic"], foco: [12, 6], ops: [
    { id: "no", t: ["Sin mira", "No optic"] },
    { id: "t1", t: ["Punto rojo tipo T1", "T1-style red dot"], cat: "aim-o-replica-aimpoint-t1-t2", extra: [["pts-unity-tactical-fast-mrds-mount", ["Montura alta: apuntas más cómodo con máscara.", "Tall mount: easier to aim with a mask on."]]] },
    { id: "eotech", t: ["Holográfica tipo EOTech", "EOTech-style holo"], cat: "aim-o-replica-eotech-552" },
    { id: "visor", t: ["Visor 1-4x", "1-4x scope"], cat: "vector-optics-visor-1-4x24" }] },
  { id: "culata", t: ["Culata", "Stock"], foco: [-14, 0], ops: [
    { id: "m4", t: ["M4 de serie", "Stock M4"], serie: 1 },
    { id: "ctr", t: ["Magpul CTR", "Magpul CTR"], cat: "magpul-culata-ctr-moe" },
    { id: "eps", t: ["PTS EPS", "PTS EPS"], cat: "pts-culata-eps-enhanced-polymer-stock" }] },
  { id: "bocacha", t: ["Bocacha", "Muzzle"], foco: [56, 2], ops: [
    { id: "a2", t: ["Apagallamas de serie", "Stock flash hider"], serie: 1 },
    { id: "sil", t: ["Silenciador 14 mm CCW", "14 mm CCW suppressor"], cat: "varios-silenciador-14-mm-ccw" },
    { id: "tracer", t: ["Trazadora Acetech", "Acetech tracer"], cat: "acetech-lighter-bt" }] },
  { id: "luz", t: ["Linterna", "Light"], foco: [42, 2], ops: [
    { id: "no", t: ["Sin linterna", "No light"] },
    { id: "m300", t: ["Linterna tipo M300", "M300-style light"], cat: "element-linterna-m300-m600-replica" },
    { id: "peq", t: ["PEQ-15 con láser", "PEQ-15 with laser"], cat: "wadsn-peq-15-con-laser" }] },
  { id: "acabado", t: ["Color de las piezas", "Furniture colour"], foco: [10, -2], ops: [
    { id: "negro", t: ["Negro", "Black"] }, { id: "tan", t: ["Tan (FDE)", "Tan (FDE)"] }] }
];
const sel = {};
HUECOS.forEach((h) => (sel[h.id] = h.ops[0].id));
(location.hash.match(/c=([\w.-]+)/) || [, ""])[1].split(".").forEach((v, i) => { const h = HUECOS[i]; if (h && h.ops.some((o) => o.id === v)) sel[h.id] = v; });
let hueco = HUECOS[0].id;

// ---------- escena ----------
raiz.innerHTML = `<div class="conf-vista"><canvas aria-label="${L("Réplica en 3D: arrastra para girarla", "3D replica: drag to rotate")}"></canvas>
  <button type="button" class="conf-centrar">${L("Centrar", "Reset view")}</button><span class="conf-ayuda">${L("Arrastra para girar · pellizca para acercar", "Drag to rotate · pinch to zoom")}</span></div>
  <div class="conf-panel"><div class="conf-huecos" role="tablist"></div><div class="lista conf-ops"></div>
  <section class="conf-compra"></section></div>`;
const canvas = raiz.querySelector("canvas");
const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.toneMapping = T.ACESFilmicToneMapping;
const escena = new T.Scene();
escena.environment = new T.PMREMGenerator(R).fromScene(new T.RoomEnvironment(), 0.04).texture;
const cam = new T.PerspectiveCamera(30, 1, 1, 1000);
const ctl = new T.OrbitControls(cam, canvas);
ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 25; ctl.maxDistance = 320;
const VISTA = { pos: new T.Vector3(24, 30, 190), obj: new T.Vector3(24, -4, 0) };

const M = {
  metal: new T.MeshStandardMaterial({ color: 0x1b1b1d, metalness: 0.75, roughness: 0.42 }),
  canon: new T.MeshStandardMaterial({ color: 0x2a2a2c, metalness: 0.9, roughness: 0.3 }),
  poli: new T.MeshStandardMaterial({ color: 0x1e1e20, metalness: 0.05, roughness: 0.75 }),
  oscuro: new T.MeshStandardMaterial({ color: 0x0c0c0d, metalness: 0.3, roughness: 0.6 }),
  cristal: new T.MeshStandardMaterial({ color: 0x3a6a9a, metalness: 1, roughness: 0.05, transparent: true, opacity: 0.55 }),
  luz: new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 1.4 }),
  rojo: new T.MeshStandardMaterial({ color: 0xff2200, emissive: 0xff2200, emissiveIntensity: 3 }),
  naranja: new T.MeshStandardMaterial({ color: 0xff6b00, roughness: 0.5 })
};

// ---------- ayudas de geometría (cm; X = hacia la boca, Y = arriba, Z = lado derecho) ----------
function perfil(pts) { // polígono con esquinas redondeadas: [x, y, radio]
  const s = new T.Shape(), n = pts.length, V = (p) => new T.Vector2(p[0], p[1]);
  pts.forEach((p, i) => {
    const v = V(p), r = p[2] || 0.25, a = V(pts[(i + n - 1) % n]).sub(v), b = V(pts[(i + 1) % n]).sub(v);
    const ra = Math.min(r, a.length() / 2), rb = Math.min(r, b.length() / 2);
    const p1 = v.clone().add(a.normalize().multiplyScalar(ra)), p2 = v.clone().add(b.normalize().multiplyScalar(rb));
    i ? s.lineTo(p1.x, p1.y) : s.moveTo(p1.x, p1.y); s.quadraticCurveTo(v.x, v.y, p2.x, p2.y);
  });
  return s;
}
function lado(pts, ancho, mat, z) { // pieza vista de lado, extruida a lo ancho
  const b = Math.min(0.2, ancho / 4);
  const g = new T.ExtrudeGeometry(perfil(pts), { depth: ancho - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -(ancho - 2 * b) / 2 + (z || 0));
  return new T.Mesh(g, mat);
}
function tubo(r1, r2, x0, x1, y, mat, seg) {
  const g = new T.CylinderGeometry(r2, r1, x1 - x0, seg || 32); g.rotateZ(-Math.PI / 2); g.translate((x0 + x1) / 2, y, 0);
  return new T.Mesh(g, mat);
}
function caja(x0, x1, y0, y1, ancho, mat, z) { const m = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, ancho), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, z || 0); return m; }
function rail(x0, x1, y) { // raíl Picatinny con sus ranuras
  const gs = [new T.BoxGeometry(x1 - x0, 0.35, 1.55).translate((x0 + x1) / 2, y + 0.175, 0)];
  for (let x = x0 + 0.5; x < x1 - 0.3; x += 1) gs.push(new T.BoxGeometry(0.53, 0.32, 2.1).translate(x, y + 0.5, 0));
  return new T.Mesh(T.mergeGeometries(gs), M.metal);
}
const grupo = (...hijos) => { const g = new T.Group(); hijos.forEach((h) => g.add(h)); return g; };

// ---------- piezas fijas de la M4 ----------
const RT = 4.2; // altura del raíl superior
function base(muebles) {
  return grupo(
    lado([[0, 0], [18, 0], [18, RT], [0.6, RT], [0, 3.5]], 2.4, M.metal),                                   // cajón superior
    lado([[0.6, 0], [17.5, 0], [17.5, -1.2], [16.8, -4.4], [10, -4.4], [9.6, -3.6], [3.5, -3.6], [2, -2.6], [0.6, -1.6]], 2.2, M.metal), // inferior
    lado([[10, -4.2], [16.9, -4.2], [16.6, -6.8], [10.6, -6.8], [10, -6]], 2.6, M.metal),                // brocal
    lado([[10.7, -6], [16.3, -6], [16.7, -12], [18, -19.6, 0.5], [12, -20.6, 0.5], [11.2, -12]], 2.2, muebles),     // cargador
    lado([[1, -2.4], [4.2, -3.6], [3.4, -6], [2.6, -11.2, 0.7], [-0.6, -11.4, 0.7], [-1.6, -6, 1.5], [0.2, -3.2]], 2.6, muebles), // pistolete
    lado([[3.6, -3.5], [10, -3.5], [9.6, -6.2, 0.6], [4.4, -6.2, 0.6], [3.6, -4.6]], 0.8, M.metal),       // guardamonte
    caja(6, 12, 1, 3, 0.1, M.oscuro, 1.22),                                                                // ventana de expulsión
    caja(-1.2, 0.6, 3.3, 4, 1.8, M.metal),                                                                 // palanca de carga
    tubo(1.5, 1.5, -19, 0.6, 1.7, M.metal), tubo(1.8, 1.8, 0.2, 0.8, 1.7, M.metal),                         // tubo de culata
    rail(0.4, 17.6, RT),
    lado([[18, -0.4], [43, -0.4], [43, RT - 0.1], [18, RT - 0.1]], 4.6, M.poli),                           // guardamanos
    rail(18.2, 42.8, RT), tubo(0.75, 0.75, 43, 55, 1.9, M.canon), tubo(0.9, 0.9, 43, 45, 1.9, M.metal)    // cañón
  );
}
function guardamanosRanuras() { const g = new T.Group();
  for (let x = 21; x < 41; x += 4) [2.31, -2.31].forEach((z) => g.add(caja(x, x + 3.2, 0.6, 1.4, 0.02, M.oscuro, z)));
  return g; }

// ---------- piezas intercambiables ----------
const PIEZAS = {
  mira: {
    no: () => grupo(lado([[1, RT + 0.3], [3, RT + 0.3], [2.8, RT + 1.8], [1.4, RT + 1.8]], 1.6, M.metal), lado([[40.5, RT + 0.3], [42.5, RT + 0.3], [41.8, RT + 2.2], [41.3, RT + 2.2]], 1.4, M.metal)),
    t1: (mu, extra) => { const y = RT + (extra ? 3.4 : 2.2);
      return grupo(caja(9, 13, RT + 0.3, y - 0.8, 2.4, M.metal), tubo(1.25, 1.25, 9.3, 12.8, y, M.metal), tubo(1.4, 1.4, 12.2, 13, y, M.metal),
        caja(10.4, 11.6, y + 1, y + 1.8, 1, M.metal), caja(10.4, 11.4, y - 0.4, y + 0.4, 1, M.metal, 1.3), (() => { const d = new T.Mesh(new T.SphereGeometry(0.12), M.rojo); d.position.set(12.9, y, 0); return d; })()); },
    eotech: () => { const ven = new T.Shape(); [[-1.7, 0], [1.7, 0], [1.7, 3.2], [-1.7, 3.2]].forEach(([a, b], i) => i ? ven.lineTo(a, b) : ven.moveTo(a, b));
      const h = new T.Path(); [[-1.3, 0.6], [1.3, 0.6], [1.3, 2.8], [-1.3, 2.8]].forEach(([a, b], i) => i ? h.lineTo(a, b) : h.moveTo(a, b)); ven.holes.push(h);
      const cap = new T.Mesh(new T.ExtrudeGeometry(ven, { depth: 3.6, bevelEnabled: false }), M.metal); cap.rotation.y = Math.PI / 2; cap.position.set(9, RT + 1.6, 0);
      const vidrio = caja(10.6, 10.7, RT + 2.2, RT + 4.4, 2.6, M.cristal);
      return grupo(caja(6, 15, RT + 0.3, RT + 1.7, 3.2, M.metal), cap, vidrio, tubo(1, 1, 5.6, 9, RT + 1.2, M.metal, 16), caja(13, 15, RT + 1.7, RT + 2.6, 2.4, M.metal)); },
    visor: () => { const y = RT + 3.6;
      return grupo(caja(5, 7, RT + 0.3, y - 1.2, 2, M.metal), caja(15, 17, RT + 0.3, y - 1.2, 2, M.metal), tubo(1.55, 1.55, 2, 24, y, M.metal), tubo(1.55, 2.1, 20, 25, y, M.metal),
        tubo(2.2, 2.2, 25, 28, y, M.metal), tubo(2.1, 1.55, 0, 2.5, y, M.metal), tubo(2.1, 2.1, -3.5, 0.5, y, M.poli), caja(10.4, 11.8, y, y + 2.6, 1.6, M.metal), caja(10.4, 11.8, y - 0.7, y + 0.7, 4.4, M.metal)); }
  },
  culata: {
    m4: (mu) => grupo(lado([[-21.5, 3.6], [-11, 3.6], [-9.5, 2.8], [-9.5, -0.2], [-13, -0.8], [-21.5, -6.4]], 4, mu), caja(-22.3, -21.4, -6.2, 3.4, 4, M.oscuro)),
    ctr: (mu) => grupo(lado([[-22, 3.8, 0.6], [-11, 3.8], [-9, 2.9], [-9, -0.4], [-14.5, -1.6], [-20.5, -7.2], [-22, -7.2]], 4.2, mu), caja(-22.6, -21.8, -7, 3.6, 4.2, M.oscuro)),
    eps: (mu) => grupo(lado([[-22.5, 4.8, 1], [-13, 4.8, 1.6], [-9, 3], [-9, -0.6], [-15, -2.2], [-20.8, -7.6], [-22.5, -7.6]], 4.6, mu), caja(-23.2, -22.4, -7.4, 4.6, 4.6, M.oscuro))
  },
  bocacha: {
    a2: () => grupo(tubo(0.85, 0.85, 55, 60, 1.9, M.metal), ...[0, 1, 2].map((i) => caja(57, 59.6, 1.75, 2.05, 1.9, M.oscuro, 0).rotateX(i * Math.PI / 3))),
    sil: () => grupo(tubo(1.9, 1.9, 55, 71, 1.9, M.metal), tubo(1.7, 1.2, 71, 71.8, 1.9, M.metal), tubo(1.95, 1.95, 55, 56.2, 1.9, M.oscuro)),
    tracer: () => grupo(tubo(1.8, 1.8, 55, 64, 1.9, M.metal), tubo(1.85, 1.85, 63.2, 63.6, 1.9, M.naranja), tubo(1.85, 1.85, 55.6, 56, 1.9, M.oscuro))
  },
  luz: {
    no: () => new T.Group(),
    m300: () => grupo(caja(36, 39, 0.8, 2.6, 1.4, M.metal, -1), tubo(1, 1, 32, 39.5, 1.7, M.metal, 24), tubo(1.3, 1.3, 39.5, 42, 1.7, M.metal, 24), tubo(1.1, 1.1, 41.9, 42.05, 1.7, M.luz, 24)).translateZ(3.6),
    peq: () => grupo(caja(32, 41.5, RT + 0.5, RT + 3.6, 4.6, M.metal), caja(41.5, 41.7, RT + 1.2, RT + 3, 3.4, M.cristal), caja(30.5, 32, RT + 1, RT + 3.2, 2, M.oscuro))
  },
  acabado: { negro: () => new T.Group(), tan: () => new T.Group() }
};

const MUEBLES = { negro: M.poli, tan: new T.MeshStandardMaterial({ color: 0xa48a63, metalness: 0.05, roughness: 0.8 }) };
const arma = new T.Group(); escena.add(arma);


function montar() {
  arma.clear();
  const mu = MUEBLES[sel.acabado];
  arma.add(base(mu), guardamanosRanuras());
  HUECOS.forEach((h) => { const op = h.ops.find((o) => o.id === sel[h.id]); const p = PIEZAS[h.id][op.id](mu, !!op.extra); p.userData.hueco = h.id; p.traverse((o) => (o.userData.hueco = h.id)); arma.add(p); });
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
  const d = Math.max(150, 52 / (Math.tan(Math.PI / 12) * cam.aspect)); VISTA.pos.sub(VISTA.obj).setLength(d).add(VISTA.obj); cam.position.copy(VISTA.pos); ctl.target.copy(VISTA.obj); cam.updateProjectionMatrix(); pedir(); }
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
  const h = ray.intersectObject(arma, true).find((x) => x.object.userData.hueco);
  if (h) elegirHueco(h.object.userData.hueco, true);
});

// ---------- panel ----------
const nombre = (o) => L(...o.t);
const ficha = (id) => N.datos.porId[id];
function elegirHueco(id, volarA) {
  hueco = id; panel();
  const h = HUECOS.find((x) => x.id === id);
  if (volarA) volar(new T.Vector3(h.foco[0], h.foco[1], 0), 70);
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
