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
  ["Colt M4A1 Carbine", "haoliu95", SF + "colt-m4a1-carbine-fa4a73faf4234e5db4066335074a7655"],
  ["Advanced Combat Optical Gunsight | Game Ready", "Argentavisss", SF + "advanced-combat-optical-gunsight-game-ready-4675fc83ccc54c018d4d03ee1709e8f5"],
  ["Crimson Trace CTS-1550 Red Dot Sight", "TalhaHelvaci", SF + "crimson-trace-cts-1550-red-dot-sight-a29f7326e13c454a9de1a027c74dd8ae"],
  ["SureFire M600DF Game Ready Flashlight", "mbvisuals1", SF + "surefire-m600df-game-ready-flashlight-c04c7a9b2f8346bd90c3938b0af8024a"],
  ["M-LOK Handguard", "RendyK", SF + "m-lok-handguard-3480e73f33f2499c856cc04de88ae305"],
  ["EoTech EXPS3-0 Holographic Weapon Sight Lowpoly", "valterjherson1", SF + "eotech-exps3-0-holographic-weapon-sight-lowpoly-45e4fcdfb1b34756ab9e866564a12f66"],
  ["Low-Poly Mk18 Mod0 (solo la culata)", "notcplkerry", SF + "low-poly-mk18-mod0-740cef42430643c59d0f183683e07112"],
  ["Silencers Pack 1", "Pedro Belthori", SF + "silencers-pack-1-e96a019757a6440390edfef888f0867e"]
];
// Medidas en unidades del modelo de la M4 (cañón hacia +x, mide ~190; m4.glb ya viene enderezado, a esta escala, cuantizado y con texturas 1K webp).
// Piezas: giro = cuartos de vuelta en Y para que miren hacia la boca; rx = cuartos de vuelta en X; negro = pinta la pieza negra manteniendo su relieve.
// RAIL = altura del raíl superior, EJE = altura del cañón. La cara del raíl lateral (z) va en BASES[].lado.
const RAIL = 39, EJE = 33.8;
const CULATA = { largo: 36, x: -89, ytop: 36.4, corte: -54 }; // culata tipo CTR sobre el tubo de la M4 (se quita la de serie a partir de x < corte)
// Cada pieza: archivo, giro en Y para ponerla a lo largo del arma, largo final y dónde empieza (x), apoya (y) y centro (z).
const P = {
  rmr: { glb: "puntorojo", giro: 1, largo: 10, x: -12, y: RAIL - 0.6, z: 0 },
  eotech: { glb: "eotech", giro: 1, largo: 19, x: -20, y: RAIL - 0.5, z: 0 },
  acog: { glb: "acog", giro: -1, largo: 24, x: -26, y: RAIL - 1, z: 0 },
  culata: { glb: "culata-m4", color: 0x111111, giro: 1, largo: CULATA.largo, x: CULATA.x, ytop: CULATA.ytop, z: 0 },
  sil: { glb: "silenciador", giro: 1, largo: 34, x: 89, yc: EJE, z: 0 },
  m600: { glb: "m600", giro: 2, rx: -1, largo: 17, x: 26, yc: EJE, z: () => base().lado + 2.4 },
  mlok: { glb: "guardamanos-mlok", giro: 1, negro: 1, largo: 46, x: 4, yc: EJE + 1.2, z: 0 }
};

// ---------- puntos de montaje y compatibilidades ----------
// Igual que la web de referencia: la réplica tiene huecos con un TIPO de montaje y cada pieza dice qué tipo usa.
// Si coinciden, encaja. Si no, se busca un ADAPTADOR (que entra en «Qué comprar»). Si tampoco hay, la opción sale como «No encaja».
// CHOQUES: piezas que no caben juntas aunque cada una encaje sola (la web de referencia tiene una lista así a mano).
const TIPOS = {
  picatinny: ["Raíl Picatinny", "Picatinny rail"], mlok: ["M-LOK", "M-LOK"], keymod: ["KeyMod", "KeyMod"],
  "rosca-14-ccw": ["Rosca 14 mm a izquierdas (CCW)", "14 mm CCW thread"], "tubo-m4": ["Tubo de culata M4", "M4 buffer tube"]
};
// Réplica base: qué tipo tiene cada punto. La etiqueta coincide con «plataformas» del catálogo para sugerir réplicas reales.
const BASES = [
  { id: "ris", t: ["M4 con raíles RIS (Picatinny)", "M4 with RIS rails (Picatinny)"], plat: "rail-picatinny", lado: 6.8, puntos: { arriba: "picatinny", lado: "picatinny", boca: "rosca-14-ccw", tubo: "tubo-m4" } },
  { id: "mlok", t: ["M4 con guardamanos M-LOK", "M4 with M-LOK handguard"], plat: "mlok", lado: 4.2, guardamanos: "mlok", puntos: { arriba: "picatinny", lado: "mlok", boca: "rosca-14-ccw", tubo: "tubo-m4" } },
];
// tipo de la pieza → tipo del hueco: ficha del adaptador
const ADAPTA = {
  "picatinny>mlok": { cat: "varios-rail-m-lok-a-picatinny", t: ["Tramo de raíl para poner la linterna en el M-LOK.", "Rail section to put the light on the M-LOK."] },
  "picatinny>keymod": { cat: "varios-rail-keymod-a-picatinny", t: ["Tramo de raíl para poner la linterna en el KeyMod.", "Rail section to put the light on the KeyMod."] }
};
const CHOQUES = []; // p. ej. [["mira", "acog"], ["luz", "m600"], ["Por qué no caben", "Why they clash"]]

// ---------- opciones (añadir aquí más piezas: punto del hueco + monta = tipo que usa la pieza) ----------
const HUECOS = [
  { id: "mira", t: ["Mira", "Optic"], punto: "arriba", foco: [-12, 44], ops: [
    { id: "no", t: ["Alza de serie", "Iron sights"], serie: 1 },
    { id: "rmr", t: ["Punto rojo compacto", "Compact red dot"], monta: "picatinny", pieza: "rmr", cat: "aim-o-replica-aimpoint-t1-t2", extra: [["pts-unity-tactical-fast-mrds-mount", ["Montura alta: apuntas más cómodo con máscara.", "Tall mount: easier to aim with a mask on."]]] },
    { id: "eotech", t: ["Holográfica tipo EOTech", "EOTech-style holo"], monta: "picatinny", pieza: "eotech", cat: "aim-o-replica-eotech-552" },
    { id: "acog", t: ["Visor 4x tipo ACOG", "ACOG-style 4x scope"], monta: "picatinny", pieza: "acog", cat: "vector-optics-visor-1-4x24" }] },
  { id: "culata", t: ["Culata", "Stock"], punto: "tubo", foco: [-68, 24], ops: [
    { id: "m4", t: ["M4 de serie", "Stock M4"], serie: 1 },
    { id: "ctr", t: ["Culata tipo CTR / MOE", "CTR / MOE-style stock"], monta: "tubo-m4", pieza: "culata", cat: "magpul-culata-ctr-moe" }] },
  { id: "bocacha", t: ["Bocacha", "Muzzle"], punto: "boca", foco: [95, 34], ops: [
    { id: "a2", t: ["Apagallamas de serie", "Stock flash hider"], serie: 1 },
    { id: "sil", t: ["Silenciador 14 mm CCW", "14 mm CCW suppressor"], monta: "rosca-14-ccw", pieza: "sil", cat: "varios-silenciador-14-mm-ccw" }] },
  { id: "luz", t: ["Linterna", "Light"], punto: "lado", foco: [32, 32], ops: [
    { id: "no", t: ["Sin linterna", "No light"] },
    { id: "m600", t: ["Linterna tipo M600", "M600-style light"], monta: "picatinny", pieza: "m600", cat: "element-linterna-m300-m600-replica" }] }
];
const sel = { base: BASES[0].id };
HUECOS.forEach((h) => (sel[h.id] = h.ops[0].id));
const enlace = (location.hash.match(/c=([\w.-]+)/) || [, ""])[1].split(".");
if (BASES.some((b) => b.id === enlace[0])) sel.base = enlace.shift();
enlace.forEach((v, i) => { const h = HUECOS[i]; if (h && h.ops.some((o) => o.id === v)) sel[h.id] = v; });
const base = () => BASES.find((b) => b.id === sel.base);
// ¿encaja la opción o en la réplica elegida? → { ok, adaptador, motivo }
function encaje(h, o) {
  if (!o.monta) return { ok: true };
  const hay = base().puntos[h.punto];
  for (const [[ha, oa], [hb, ob], txt] of CHOQUES) {
    const otro = ha === h.id && oa === o.id ? [hb, ob] : hb === h.id && ob === o.id ? [ha, oa] : null;
    if (otro && sel[otro[0]] === otro[1]) return { ok: false, motivo: L(...txt) };
  }
  if (hay === o.monta) return { ok: true };
  const a = ADAPTA[o.monta + ">" + hay];
  if (a) return { ok: true, adaptador: a };
  return { ok: false, motivo: L("Tu réplica tiene ", "Your replica has ") + L(...TIPOS[hay]) + L(" y esta pieza usa ", " and this part uses ") + L(...TIPOS[o.monta]) };
}
// si al cambiar de réplica algo deja de encajar, vuelve a lo de serie
function sanear() { HUECOS.forEach((h) => { const o = h.ops.find((x) => x.id === sel[h.id]); if (!encaje(h, o).ok) sel[h.id] = h.ops[0].id; }); }
sanear();
const guardar = () => history.replaceState(null, "", "#c=" + [sel.base, ...HUECOS.map((x) => sel[x.id])].join("."));
let hueco = HUECOS[0].id;

// ---------- escena ----------
raiz.innerHTML = `<div class="conf-vista"><canvas aria-label="${L("Réplica en 3D: arrastra para girarla", "3D replica: drag to rotate")}"></canvas>
  <span class="conf-carga">${L("Cargando modelo 3D…", "Loading 3D model…")}</span><button type="button" class="conf-centrar">${L("Centrar", "Reset view")}</button><span class="conf-ayuda">${L("Arrastra para girar · pellizca para acercar", "Drag to rotate · pinch to zoom")}</span></div>
  <div class="conf-panel"><div class="conf-base"></div><div class="conf-huecos" role="tablist"></div><div class="lista conf-ops"></div>
  <section class="conf-compra"></section>
  <p class="nota conf-creditos">${L("Modelos 3D de Sketchfab (licencia CC BY 4.0, recortados y adaptados):", "3D models from Sketchfab (CC BY 4.0 licence, trimmed and adapted):")}
  ${CREDITOS.map(([n, a, u]) => `<a href="${u}" rel="noopener" target="_blank">${esc(n)}</a> (${esc(a)})`).join(" · ")}</p></div>`;
const canvas = raiz.querySelector("canvas");
const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
// Luz como la web de referencia: «estudio» hecho por código (esfera oscura + paneles de luz que se reflejan en el metal),
// un foco principal con sombra suave sobre un suelo invisible y tono AgX (colores más naturales que ACES).
R.toneMapping = T.AgXToneMapping; R.toneMappingExposure = 1.1;
R.shadowMap.enabled = true; R.shadowMap.type = T.VSMShadowMap;
const escena = new T.Scene();
function estudio() {
  const e = new T.Scene(), fondo = new T.Mesh(new T.SphereGeometry(10, 32, 16), new T.MeshBasicMaterial({ color: new T.Color(0.05, 0.05, 0.052), side: T.BackSide }));
  e.add(fondo);
  // [dirección, ancho, alto, intensidad]: luz grande arriba, recorte por detrás, relleno suave a los lados
  for (const [d, w, h, k] of [[[0.2, 1, 0.3], 6, 3, 4], [[-0.8, 0.4, -0.6], 3, 6, 2.2], [[0.9, 0.2, 0.5], 2.5, 5, 1.4], [[0, 0.2, 1], 7, 1.2, 1], [[-0.3, -0.6, 0.7], 5, 1, 0.5]]) {
    const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(1, 1, 1).multiplyScalar(k), side: T.DoubleSide }));
    p.position.set(...d).normalize().multiplyScalar(5); p.lookAt(0, 0, 0); e.add(p);
  }
  const g = new T.PMREMGenerator(R), t = g.fromScene(e, 0.02).texture; g.dispose(); return t;
}
escena.environment = estudio();
const sol = new T.SpotLight(0xffffff, 6, 0, 0.55, 0.8, 0); sol.position.set(20, 160, 60); sol.castShadow = true;
sol.shadow.mapSize.setScalar(2048); sol.shadow.radius = 6; sol.shadow.blurSamples = 16; sol.shadow.bias = -0.0004; sol.shadow.camera.near = 50; sol.shadow.camera.far = 400;
escena.add(sol);
const suelo = new T.Mesh(new T.PlaneGeometry(800, 800), new T.ShadowMaterial({ opacity: 0.35 }));
suelo.rotation.x = -Math.PI / 2; suelo.position.y = -6; suelo.receiveShadow = true; escena.add(suelo);
const cam = new T.PerspectiveCamera(30, 1, 1, 1000);
const ctl = new T.OrbitControls(cam, canvas);
ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 25; ctl.maxDistance = 320;
const ESC = 0.5; // la M4 mide ~190 unidades: a la mitad para que la cámara quede como antes
const VISTA = { pos: new T.Vector3(5, 45, 190), obj: new T.Vector3(5, 12, 0) };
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
    if (a.normal && !m.isSkinnedMesh) { const nm = new T.Matrix3().getNormalMatrix(m.matrixWorld), nor = new Float32Array(a.normal.count * 3);
      for (let i = 0; i < a.normal.count; i++) v.fromBufferAttribute(a.normal, i).applyMatrix3(nm).normalize().toArray(nor, i * 3);
      geo.setAttribute("normal", new T.BufferAttribute(nor, 3)); }
    if (a.uv) geo.setAttribute("uv", a.uv.clone ? new T.BufferAttribute(Float32Array.from({ length: a.uv.count * 2 }, (_, k) => k % 2 ? a.uv.getY(k >> 1) : a.uv.getX(k >> 1)), 2) : a.uv);
    if (m.geometry.index) geo.setIndex([...m.geometry.index.array]);
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const malla = new T.Mesh(geo, m.material); malla.castShadow = true; g.add(malla); });
  return g;
}
const cargar = (f) => (cache[f] ||= new Promise((ok, mal) => cargador.load(`${N.recurso("modelos/" + f + ".glb")}`, (g) => ok(plano(g.scene)), undefined, mal)));
async function pieza(id) {
  const c = P[id], g = new T.Group(), m = (await cargar(c.glb)).clone(true);
  if (c.negro) m.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.map = null; o.material.color.set(0x161616); } });
  if (c.color) m.traverse((o) => { if (o.isMesh) o.material = new T.MeshStandardMaterial({ color: c.color, roughness: 0.8, metalness: 0 }); }); // polímero negro mate
  m.rotation.set((c.rx || 0) * Math.PI / 2, c.giro * Math.PI / 2, 0, "YXZ"); g.add(m); g.updateMatrixWorld(true);
  let b = new T.Box3().setFromObject(g, true); g.scale.setScalar(c.largo / (b.max.x - b.min.x)); g.updateMatrixWorld(true);
  b = new T.Box3().setFromObject(g, true);
  g.position.set(c.x - b.min.x, c.yc != null ? c.yc - (b.min.y + b.max.y) / 2 : c.ytop != null ? c.ytop - b.max.y : c.y - b.min.y, (typeof c.z === "function" ? c.z() : c.z) - (b.min.z + b.max.z) / 2);
  return g;
}
// quita de la M4 los triángulos que cumplan fuera(x, y, z) (centro del triángulo, coordenadas del modelo): así quitamos el RIS de serie.
// tope = { x, y }: corta la M4 por el plano x = tope.x (solo lo que está por encima de tope.y). Los triángulos que cruzan el plano se
// recortan en vez de quitarse, así el tubo de culata acaba limpio dentro de la culata nueva (como en la real, que entra en el tubo).
function recortar(obj, fuera, tope) {
  obj.traverse((m) => { if (!m.isMesh) return;
    const g = m.geometry = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), p = g.attributes.position, keep = [];
    for (let i = 0; i < p.count; i += 3) { let cx = 0, cy = 0, cz = 0, mx = -Infinity;
      for (let k = 0; k < 3; k++) { cx += p.getX(i + k) / 3; cy += p.getY(i + k) / 3; cz += p.getZ(i + k) / 3; mx = Math.max(mx, p.getX(i + k)); }
      if (fuera(cx, cy, cz)) continue;
      if (tope && cy > tope.y && mx < tope.x) continue;
      if (tope && cy > tope.y) for (let k = 0; k < 3; k++) if (p.getX(i + k) < tope.x) p.setX(i + k, tope.x);
      keep.push(i, i + 1, i + 2); }
    g.setIndex(keep); });
}

let turno = 0;
async function montar() {
  const yo = ++turno;
  // todo se pide a la vez (antes iba pieza a pieza) y el aviso de carga se quita al terminar
  const pide = HUECOS.map((h) => { const op = h.ops.find((o) => o.id === sel[h.id]);
    return op.pieza && pieza(op.pieza).then((p) => { p.traverse((o) => (o.userData.hueco = h.id)); return p; }); });
  if (base().guardamanos) pide.push(pieza(base().guardamanos));
  const m4 = (await cargar("m4")).clone(true), extra = (await Promise.all(pide)).filter(Boolean);
  if (yo !== turno) return;
  raiz.querySelector(".conf-carga").hidden = true;
  arma.clear(); arma.add(m4);
  // con mira se quita el alza trasera (es un material aparte en este modelo); con culata nueva se corta la de serie
  m4.traverse((o) => { if (o.isMesh && /rear_sight/.test(o.material.name)) o.visible = sel.mira === "no"; });
  // con guardamanos M-LOK se quita el RIS de serie (todo lo que rodea al cañón entre el cajón y el punto de mira)
  const sinRis = !!base().guardamanos;
  if (sel.culata !== "m4" || sinRis) recortar(m4, (x, y, z) => sinRis && x > 4 && x < 49 && Math.hypot(y - EJE, z) > 2.9, sel.culata !== "m4" && { x: CULATA.corte, y: -10 });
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
  elegirHueco(h.object.userData.hueco || (x < -48 ? "culata" : x > 85 ? "bocacha" : x > 5 ? "luz" : "mira"), true);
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
  raiz.querySelector(".conf-base").innerHTML = `<label>${L("Tu réplica", "Your replica")} <select>${BASES.map((b) => `<option value="${b.id}"${b.id === sel.base ? " selected" : ""}>${esc(L(...b.t))}</option>`).join("")}</select></label>`;
  raiz.querySelector(".conf-base select").onchange = (e) => { sel.base = e.target.value; sanear(); guardar(); montar(); panel(); };
  raiz.querySelector(".conf-huecos").innerHTML = HUECOS.map((h) => `<button type="button" role="tab" aria-selected="${h.id === hueco}" data-h="${h.id}"><span class="s">${esc(L(...h.t))}</span><span class="t">${esc(nombre(h.ops.find((o) => o.id === sel[h.id])))}</span></button>`).join("");
  const h = HUECOS.find((x) => x.id === hueco);
  raiz.querySelector(".conf-ops").innerHTML = h.ops.map((o) => { const p = o.cat && ficha(o.cat), e = encaje(h, o);
    const sub = !e.ok ? `<span class="s conf-no">${L("No encaja", "Doesn't fit")}: ${esc(e.motivo)}</span>` : e.adaptador ? `<span class="s">${L("Encaja con adaptador", "Fits with an adapter")} · ${esc(p ? p.nombre : "")}</span>`
      : p ? `<span class="s">${esc(p.nombre)}${o.monta ? " · " + esc(L(...TIPOS[o.monta])) : ""}</span>` : o.serie ? `<span class="s">${L("Viene con la réplica", "Comes with the replica")}</span>` : "";
    return `<button type="button" class="fila conf-op${sel[h.id] === o.id ? " on" : ""}" data-o="${o.id}"${e.ok ? "" : " aria-disabled=\"true\""}><span class="fila-txt"><span class="t">${esc(nombre(o))}</span>${sub}</span><span class="conf-check">✓</span></button>`; }).join("");
  raiz.querySelectorAll(".conf-huecos button").forEach((b) => (b.onclick = () => elegirHueco(b.dataset.h, true)));
  raiz.querySelectorAll(".conf-op:not([aria-disabled])").forEach((b) => (b.onclick = () => { sel[hueco] = b.dataset.o; guardar(); montar(); panel(); }));
  compra();
}
function compra() {
  const items = [];
  HUECOS.forEach((h) => { const o = h.ops.find((x) => x.id === sel[h.id]), e = encaje(h, o); if (o.cat) items.push([o.cat, L(...h.t)]);
    if (e.adaptador) items.push([e.adaptador.cat, L(...e.adaptador.t)]); (o.extra || []).forEach(([id, txt]) => items.push([id, L(...txt)])); });
  const filas = items.filter(([id]) => ficha(id)).map(([id, por]) => { const p = ficha(id);
    return `<a class="fila" href="${N.href("p/" + id + "/")}">${N.icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span><span class="s">${esc(por)}</span></span><span class="chev">›</span></a>`; }).join("");
  const bases = N.datos.productos.filter((p) => p.plataformas.includes("m4-aeg") && p.plataformas.includes(base().plat) && p.categoria === "Fusiles de asalto")
    .sort((a, b) => b.reviews.length - a.reviews.length || b.opiniones.length - a.opiniones.length).slice(0, 4);
  raiz.querySelector(".conf-compra").innerHTML = `<h2>${L("Qué comprar", "What to buy")}</h2>
    ${filas ? `<div class="lista">${filas}</div>` : `<p class="nota">${L("Elige alguna pieza y aquí te sale la lista.", "Pick some parts and your list shows up here.")}</p>`}
    ${sel.bocacha !== "a2" ? `<p class="nota">${L("Comprueba que tu réplica tiene rosca de 14 mm a izquierdas (CCW), la de casi todas las M4.", "Check your replica has a 14 mm counter-clockwise (CCW) thread, like almost every M4.")}</p>` : ""}
    <h3>${L("Réplicas como la tuya", "Replicas like yours")} (${esc(L(...base().t))})</h3>
    <div class="lista">${bases.map((p) => `<a class="fila" href="${N.href("p/" + p.id + "/")}">${N.icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span></span><span class="chev">›</span></a>`).join("")}</div>
    <div class="conf-botones"><button type="button" class="pill grande conf-copiar">${L("Copiar enlace de mi configuración", "Copy link to my build")}</button></div>`;
  raiz.querySelector(".conf-copiar").onclick = (e) => navigator.clipboard.writeText(location.href).then(() => (e.target.textContent = L("Enlace copiado", "Link copied")));
}

montar(); panel();
