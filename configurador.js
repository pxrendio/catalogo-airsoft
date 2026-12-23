/* Configurador 3D (base AR-15/M4). Fusil y piezas en 3D de EZ Dryfire (ezdryfire.com/loadout), cedidos a Saul a cambio de
 * créditos visibles. Funciona como su web: UN fusil base (modelos/ar15.glb) con cada pieza como malla con nombre; cada pieza
 * alternativa es otro .glb ya modelado en su sitio exacto (modelos/ez/<id>-<tipo>.glb). Cambiar una pieza = ocultar las mallas
 * de serie de ese hueco (grupos) y añadir el .glb elegido; el resto del fusil no cambia. Todo girado (boca hacia +x), a escala ~190
 * y con texturas 1K webp (se preparan con herramientas/preparar-modelo.mjs). Las opciones enlazan a su ficha del catálogo (campo cat). */
import * as T from "./vendor/three.js";
import { aplicarAcabado, prepararEscena } from "./configurador-aspecto.js";

const CFG = window.CONFIG || {};
const N = window.CatalogoNucleo.crear(CFG, window.CATALOGO_BASE);
N.construir(null);
const L = N.L, F = N.F, esc = window.CatalogoNucleo.esc;
const raiz = document.getElementById("conf");

// ---------- créditos ----------

// ---------- puntos de montaje y compatibilidades ----------
// El guardamanos elegido dice qué tipo de raíl hay (Picatinny, M-LOK o KeyMod) y cada pieza dice qué tipo usa.
// Si coinciden, encaja. Si no, se busca un ADAPTADOR (que entra en «Qué comprar»). Si tampoco hay, la opción sale como «No encaja».
// CHOQUES: piezas que no caben juntas aunque cada una encaje sola (la web de referencia tiene una lista así a mano).
const TIPOS = { picatinny: ["Picatinny", "Picatinny"], mlok: ["M-LOK", "M-LOK"], keymod: ["KeyMod", "KeyMod"], liso: ["liso (sin raíles)", "smooth (no rails)"] };
const PLAT = { picatinny: "rail-picatinny", mlok: "mlok", keymod: "keymod" }; // etiqueta del catálogo para sugerir réplicas
const ADAPTA = {
  "picatinny>mlok": { cat: "varios-rail-m-lok-a-picatinny", t: ["Tramo de raíl para montar piezas Picatinny en el M-LOK.", "Rail section to mount Picatinny parts on M-LOK."] },
  "picatinny>keymod": { cat: "varios-rail-keymod-a-picatinny", t: ["Tramo de raíl para montar piezas Picatinny en el KeyMod.", "Rail section to mount Picatinny parts on KeyMod."] }
};
const CHOQUES = []; // se rellena con los choques medidos (encaje.json). Formato: [[hueco, id], [hueco, id], [texto es, en]]. p. ej. [["mira", "fg-061"], ["luz", "ar-474"], ["Por qué no caben", "Why they clash"]]

// ---------- huecos y opciones ----------
// grupos: mallas de serie del hueco (por nombre). Opción: glb = pieza nueva; muestra = grupos de serie que se ven (por defecto: todos
// si es «serie», ninguno si no); monta = tipo de raíl que usa (se compara con el guardamanos); tipo = raíl que trae (solo guardamanos).
const HUECOS = [
  { id: "guarda", t: ["Guardamanos", "Handguard"], foco: [60, 31], grupos: { g: /^(Rail_low|Plank|Bolt\.?00[45]_low)/ }, ops: [
    { id: "base", t: ["M-LOK (de serie)", "M-LOK (stock)"], serie: 1, tipo: "mlok" },
    { id: "fg-021", t: ["BCM MCMR-8 · M-LOK", "BCM MCMR-8 · M-LOK"], glb: "fg-021-guard", tipo: "mlok" },
    { id: "ar-079", t: ["Daniel Defense RIS II · Picatinny", "Daniel Defense RIS II · Picatinny"], glb: "ar-079-guard", tipo: "picatinny" },
    { id: "ar-113", t: ["KAC RAS 4 raíles · Picatinny", "KAC RAS quad rail · Picatinny"], glb: "ar-113-guard", tipo: "picatinny" },
    { id: "ar-827", t: ["BCM KMR · KeyMod", "BCM KMR · KeyMod"], glb: "ar-827-guard", tipo: "keymod" }] },
  { id: "mira", t: ["Mira", "Optic"], foco: [0, 45], grupos: { holo: /^(EOTech_Sight|Bolt\.?003_low)/, lupa: /^(Scope|Glass_scope|Switch_scope)/ }, ops: [
    { id: "exps3", t: ["Holográfica EXPS3 (de serie)", "EXPS3 holographic (stock)"], muestra: ["holo"], cat: "aim-o-replica-eotech-552" },
    { id: "base", t: ["Holográfica + lupa G33", "Holo + G33 magnifier"], serie: 1, cat: "aim-o-replica-eotech-552", extra: [["sightmark-magnificador-3x", ["Lupa 3x detrás de la holográfica.", "3x magnifier behind the holo."]]] },
    { id: "ar-323", t: ["Punto rojo RMR", "RMR red dot"], glb: "ar-323-optic", cat: "aim-o-replica-aimpoint-t1-t2", extra: [["pts-unity-tactical-fast-mrds-mount", ["Montura alta: apuntas más cómodo con máscara.", "Tall mount: easier to aim with a mask on."]]] },
    { id: "ar-301", t: ["Punto rojo Trijicon MRO", "Trijicon MRO red dot"], glb: "ar-301-optic" },
    { id: "ar-299", t: ["Punto rojo Aimpoint PRO", "Aimpoint PRO red dot"], glb: "ar-299-optic" },
    { id: "fg-061", t: ["Visor ACOG 3,5x", "ACOG 3.5x scope"], glb: "fg-061-optic", cat: "vector-optics-visor-1-4x24" },
    { id: "none", t: ["Sin mira", "No optic"] }] },
  { id: "bocacha", t: ["Bocacha", "Muzzle"], foco: [110, 31], grupos: { s: /^Suppressor_low/ }, ops: [
    { id: "base", t: ["Silenciador (de serie)", "Suppressor (stock)"], serie: 1, cat: "varios-silenciador-14-mm-ccw" },
    { id: "ar-595", t: ["Silenciador SureFire SOCOM", "SureFire SOCOM suppressor"], glb: "ar-595-muzzle", cat: "varios-silenciador-14-mm-ccw" },
    { id: "ar-558", t: ["Apagallamas A2", "A2 flash hider"], glb: "ar-558-muzzle" },
    { id: "ar-562", t: ["Apagallamas Daniel Defense", "Daniel Defense flash hider"], glb: "ar-562-muzzle" },
    { id: "none", t: ["Sin bocacha", "No muzzle device"] }] },
  { id: "culata", t: ["Culata", "Stock"], foco: [-70, 30], grupos: { c: /^(Stock|Buttpad|Bolt\.?00[12]_low)/, tubo: /^(Buffer_tube|Castle_nut|Bolt_low)/ } /* las culatas de EZ traen su tubo: el de serie se oculta (si no, se funden) */, ops: [
    { id: "base", t: ["De serie", "Factory part"], serie: 1 },
    { id: "ar-196", t: ["Magpul CTR", "Magpul CTR"], glb: "ar-196-stock", cat: "magpul-culata-ctr-moe" },
    { id: "ar-197", t: ["Magpul MOE", "Magpul MOE"], glb: "ar-197-stock", cat: "magpul-culata-ctr-moe" },
    { id: "fg-025", t: ["Daniel Defense esqueleto", "Daniel Defense skeleton"], glb: "fg-025-stock" },
    { id: "ar-935", t: ["M4 de 6 posiciones", "M4 six-position"], glb: "ar-935-stock" }] },
  { id: "agarre", t: ["Empuñadura", "Foregrip"], foco: [60, 15], grupos: { a: /^Handle_low/ }, ops: [
    { id: "base", t: ["Angulada (de serie)", "Angled (stock)"], serie: 1, monta: "mlok" },
    { id: "ar-274", t: ["Magpul AFG M-LOK", "Magpul AFG M-LOK"], glb: "ar-274-foregrip", monta: "mlok" },
    { id: "ar-272", t: ["Vertical Daniel Defense M-LOK", "Daniel Defense vertical M-LOK"], glb: "ar-272-foregrip", monta: "mlok", cat: "magpul-empunadura-vertical-rvg-m-lok" },
    { id: "ar-284", t: ["Vertical Magpul RVG Picatinny", "Magpul RVG Picatinny vertical"], glb: "ar-284-foregrip", monta: "picatinny", cat: "varios-empunadura-vertical-picatinny" },
    { id: "none", t: ["Sin empuñadura", "No foregrip"] }] },
  { id: "luz", t: ["Linterna", "Light"], foco: [80, 30, -1], ops: [
    { id: "none", t: ["Sin linterna", "No light"] },
    { id: "ar-474", t: ["SureFire M600DF", "SureFire M600DF"], glb: "ar-474-light", monta: "picatinny", cat: "element-linterna-m300-m600-replica" },
    { id: "fg-088", t: ["SureFire X300", "SureFire X300"], glb: "fg-088-light", monta: "picatinny" }] },
  { id: "laser", t: ["Láser", "Laser"], foco: [70, 40], ops: [{ id: "none", t: ["Sin láser", "No laser"] }] },
  { id: "alzas", t: ["Alzas", "Iron sights"], foco: [20, 42], ops: [{ id: "none", t: ["Sin alzas", "No iron sights"] }] },
  { id: "tope", t: ["Tope de mano", "Hand stop"], foco: [70, 18], ops: [{ id: "none", t: ["Sin tope", "No hand stop"] }] },
  { id: "bipode", t: ["Bípode", "Bipod"], foco: [80, 18], ops: [{ id: "none", t: ["Sin bípode", "No bipod"] }] },
  { id: "canon", t: ["Cañón", "Barrel"], foco: [80, 31], grupos: { b: /^(barrel_low|Gas_block|Gas_tube)/ }, ops: [{ id: "base", t: ["De serie", "Factory part"], serie: 1 }] },
  { id: "cargador", t: ["Cargador", "Magazine"], foco: [5, 10], grupos: { m: /^Mag_low/ }, ops: [{ id: "base", t: ["De serie", "Factory part"], serie: 1 }] },
  { id: "pistolete", t: ["Pistolete", "Pistol grip"], foco: [-15, 15], grupos: { p: /^Grip_low/ }, ops: [{ id: "base", t: ["De serie", "Factory part"], serie: 1 }] },
  { id: "gatillo", t: ["Gatillo", "Trigger"], foco: [-5, 20], grupos: { t: /^Trigger_low/ }, ops: [{ id: "base", t: ["De serie", "Factory part"], serie: 1 }] },
  { id: "superior", t: ["Cajón superior", "Upper receiver"], foco: [0, 33], grupos: { u: /^(Upper_low|Charging|Shutter_low)/ }, ops: [{ id: "base", t: ["De serie", "Factory part"], serie: 1 }] },
  { id: "inferior", t: ["Cajón inferior", "Lower receiver"], foco: [-5, 22], grupos: { l: /^(Frame_low|Switch_low|Pin_|Mag_Button|Mag_Ejection|boltrelease)/ }, ops: [{ id: "base", t: ["De serie", "Factory part"], serie: 1 }] }
];
// El resto de piezas de EZ Dryfire (modelos/ez/catalogo.json) entra sola en su hueco, detrás de las elegidas a mano.
// Raíl del guardamanos y montaje de cada accesorio: se deducen del nombre (M-LOK / KeyMod / raíles Picatinny).
const CAT_EZ = { guarda: "handguard", mira: "optic", bocacha: "muzzle", culata: "stock", agarre: "foregrip", luz: "light", laser: "laser", alzas: "sights",
  tope: "handstop", bipode: "bipod", canon: "barrel", cargador: "magazine", pistolete: "grip", gatillo: "trigger", superior: "upper", inferior: "lower" };
const ACABADO = { ...CAT_EZ, guarda: "guard" }; // categoría para el acabado (configurador-aspecto.js)
const railDe = (n) => /keymod/i.test(n) ? "keymod" : /RIS|RAS|quad|Omega|LMT MRP|Combat Rail(?! M-LOK)/i.test(n) ? "picatinny" : /Colt M4 handguard|retro/i.test(n) ? "liso" : "mlok";
const montaDe = (n) => /M-LOK/i.test(n) ? "mlok" : /keymod/i.test(n) ? "keymod" : "picatinny";
const MONTA = new Set(["agarre", "luz", "laser", "tope", "bipode"]);
const ENCAJE = await fetch(N.recurso("modelos/ez/encaje.json")).then((r) => r.json()).catch(() => ({ aj: {}, choques: [] }));
const EZ = await fetch(N.recurso("modelos/ez/catalogo.json")).then((r) => r.json()).catch(() => []);
for (const h of HUECOS) for (const p of EZ) {
  if (p.cat !== CAT_EZ[h.id] || p.hidden || h.ops.some((o) => o.id === p.id)) continue;
  const o = { id: p.id, t: [p.en, p.en], glb: p.file.replace(/\.glb$/, "") };
  if (h.id === "guarda") o.tipo = railDe(p.en);
  if (MONTA.has(h.id)) o.monta = montaDe(p.en);
  if (h.id === "alzas") o.glb2 = p.id + "-sightsfront";
  h.ops.push(o);
}
// choques medidos con la geometría (herramientas/medir-choques.mjs): [[hueco, id], [hueco, id]] en los dos sentidos
const nombreEn = (h, id) => { const x = HUECOS.find((y) => y.id === h), o = x?.ops.find((y) => y.id === id);
  return o && (o.serie || id === "exps3" ? L(x.t[0].toLowerCase() + " de serie", F`stock ${L(...x.t).toLowerCase()}`) : L(...o.t)); };
for (const [[ha, a], [hb, b]] of ENCAJE.choques) { const na = nombreEn(ha, a), nb = nombreEn(hb, b);
  if (na && nb) CHOQUES.push([[ha, a], [hb, b], ["choca con " + nb, F`clashes with ${nb}`]], [[hb, b], [ha, a], ["choca con " + na, F`clashes with ${na}`]]); }
const op = (h, id = sel[h.id]) => h.ops.find((o) => o.id === id);
const sel = {};
HUECOS.forEach((h) => (sel[h.id] = h.ops[0].id));
(location.hash.match(/c=([\w.-]+)/) || [, ""])[1].split(".").forEach((v, i) => { const h = HUECOS[i]; if (h && h.ops.some((o) => o.id === v)) sel[h.id] = v; });
const rail = () => op(HUECOS[0]).tipo; // tipo de raíl del guardamanos elegido
// ¿encaja la opción o? → { ok, adaptador, motivo }
function encaje(h, o) {
  for (const [[ha, oa], [hb, ob], txt] of CHOQUES) {
    const otro = ha === h.id && oa === o.id ? [hb, ob] : null; // cada choque está en los dos sentidos
    if (otro && sel[otro[0]] === otro[1]) return { ok: false, motivo: L(...txt) };
  }
  if (!o.monta || o.monta === rail()) return { ok: true };
  const a = ADAPTA[o.monta + ">" + rail()];
  if (a) return { ok: true, adaptador: a };
  return { ok: false, motivo: L("el guardamanos es ", "the handguard is ") + L(...TIPOS[rail()]) + L(" y esta pieza es ", " and this part is ") + L(...TIPOS[o.monta]) };
}
// si al cambiar de guardamanos algo deja de encajar, se quita (o vuelve a lo de serie)
function sanear() { HUECOS.forEach((h) => { if (!encaje(h, op(h)).ok) sel[h.id] = (h.ops.find((o) => o.id === "none" || encaje(h, o).ok) || h.ops[0]).id; }); }
sanear();
const guardar = () => history.replaceState(null, "", "#c=" + HUECOS.map((x) => sel[x.id]).join("."));
let hueco = HUECOS[0].id;

// ---------- escena ----------
raiz.innerHTML = `<div class="conf-vista"><canvas aria-label="${L("Réplica en 3D: arrastra para girarla", "3D replica: drag to rotate")}"></canvas>
  <span class="conf-marca" aria-hidden="true">${esc((CFG.urlSitio || "https://reviewairsoft.com").replace(/^https?:\/\/(www\.)?/, ""))}</span><span class="conf-carga">${L("Cargando modelo 3D…", "Loading 3D model…")}</span><button type="button" class="conf-centrar">${L("Centrar", "Reset view")}</button><span class="conf-ayuda">${L("Arrastra para girar · pellizca para acercar", "Drag to rotate · pinch to zoom")}</span></div>
  <div class="conf-panel"><div class="conf-huecos" role="tablist"></div><div class="lista conf-ops"></div>
  <section class="conf-compra"></section>
</div>`; // créditos de los modelos: en Instagram (lo pidió Saul)
const canvas = raiz.querySelector("canvas");
const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
// Aspecto como la web de referencia (configurador-aspecto.js): estudio PMREM, foco con sombra PCF y luces que siguen a la cámara,
// tono AgX y acabados por zona (anodizado, polímero, fosfatado...). U = unidades de la escena por metro (fusil ×277, grupo ×0,5).
const escena = new T.Scene();
const ESC = 0.5; // el fusil mide ~190 unidades (250 con silenciador): a la mitad
const luces = prepararEscena(R, escena, { U: (190 / 0.685) * ESC, suelo: -13 });
const cam = new T.PerspectiveCamera(30, 1, 1, 1000);
const ctl = new T.OrbitControls(cam, canvas);
ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 25; ctl.maxDistance = 320;
const VISTA = { pos: new T.Vector3(14, 40, 200), obj: new T.Vector3(14, 7, 0) };
const arma = new T.Group(); arma.scale.setScalar(ESC); escena.add(arma);

// ---------- carga de modelos ----------
const cargador = new T.GLTFLoader(), cache = {};
// pasa cada modelo a mallas fijas (algunos vienen con esqueleto) en las coordenadas del modelo: así se pueden clonar y colocar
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
    const malla = new T.Mesh(geo, m.material); malla.name = m.name; malla.castShadow = true; g.add(malla); });
  return g;
}
const cargar = (f, cat) => (cache[f] ||= new Promise((ok, mal) => cargador.load(`${N.recurso("modelos/" + f + ".glb")}`, (g) => {
  const p = plano(g.scene); p.traverse((m) => aplicarAcabado(m, cat));
  if (GIRADAS.some((id) => f.includes(id))) { // modelada al revés: media vuelta sobre su eje vertical (la web de referencia hace lo mismo)
    const b = new T.Box3().setFromObject(p), m = new T.Matrix4().makeRotationY(Math.PI).setPosition(b.min.x + b.max.x, 0, b.min.z + b.max.z);
    p.traverse((o) => o.isMesh && (o.geometry.applyMatrix4(m), o.geometry.computeBoundingSphere())); }
  ok(p); }, undefined, mal)));
const GIRADAS = ["ar-277"]; // empuñadura Strike Industries LINK (también en herramientas/geometria.mjs)
let turno = 0;
async function montar() {
  const yo = ++turno, carga = raiz.querySelector(".conf-carga");
  carga.hidden = false;
  // todo se pide a la vez; cada pieza nueva se marca con su hueco para poder tocarla
  const pide = HUECOS.flatMap((h) => [op(h).glb, op(h).glb2].filter(Boolean).map((f) => cargar("ez/" + f, ACABADO[h.id]).then((g) => {
    const p = g.clone(true); p.traverse((o) => (o.userData.hueco = h.id)); return p; })));
  const fusil = (await cargar("ar15")).clone(true), extra = await Promise.all(pide);
  if (yo !== turno) return;
  carga.hidden = true;
  arma.clear(); arma.add(fusil);
  // mallas de serie: se ven solo los grupos que la opción elegida deja ver
  fusil.traverse((m) => { if (!m.isMesh) return;
    for (const h of HUECOS) for (const [g, re] of Object.entries(h.grupos || {})) if (re.test(m.name)) {
      const o = op(h); m.userData.hueco = h.id; m.visible = (o.muestra || (o.serie ? Object.keys(h.grupos) : [])).includes(g); } });
  extra.forEach((p) => arma.add(p));
  colocar(fusil, extra);
  luces.asentar(arma);
  pedir();
}

// Las piezas vienen modeladas para el guardamanos y el cañón de serie. Si cambian, se recolocan por medidas (cajas):
// la bocacha va a la punta del cañón (o del guardamanos si es más largo); linterna, láser, empuñadura, tope y bípode siguen
// la cara del guardamanos donde van (lado, arriba o abajo) y no pasan de su frente.
let REF = null;
function caja(objs) { const b = new T.Box3(); for (const o of objs) o.traverse((m) => { if (m.isMesh && m.visible && m.parent?.visible !== false) b.expandByObject(m); }); return b; }
function colocar(fusil, extra) {
  arma.updateMatrixWorld(true); // si no, las cajas de las piezas recién añadidas salen sin la escala del grupo
  const mallas = []; fusil.traverse((m) => m.isMesh && mallas.push(m));
  const de = (id) => [...mallas.filter((m) => m.userData.hueco === id), ...extra.filter((p) => p.userData.hueco === id)];
  const serie = (re) => { const b = new T.Box3(); mallas.filter((m) => re.test(m.name)).forEach((m) => b.expandByObject(m)); return b; };
  if (!REF) REF = { guarda: serie(HUECOS[0].grupos.g), canon: serie(/^barrel_low/) };
  const g = caja(de("guarda")), c = caja(de("canon").filter((o) => !o.isMesh || /^barrel_low/.test(o.name)));
  if (g.isEmpty()) return;
  const k = 1 / ESC, punta = Math.max(c.isEmpty() ? REF.canon.max.x : c.max.x, g.max.x + 4.6 * ESC); // la bocacha entra 4 u. en el cañón: que no se meta en el guardamanos
  de("bocacha").forEach((o) => (o.position.x += (punta - REF.canon.max.x) * k));
  // cañón de serie bajo un guardamanos más largo: se alarga hasta la bocacha (como hace la web de referencia)
  const cs = mallas.find((m) => /^barrel_low/.test(m.name) && m.visible);
  if (cs && punta > REF.canon.max.x) { const x0 = REF.canon.min.x * k, f = (punta - REF.canon.min.x) / (REF.canon.max.x - REF.canon.min.x);
    cs.scale.x = f; cs.position.x = x0 * (1 - f); }
  // accesorios: medidos con la geometría real (herramientas/medir-encaje.mjs → modelos/ez/encaje.json); si falta, por cajas
  const t = ENCAJE.aj[sel.guarda];
  for (const id of MONTA) for (const o of de(id)) {
    if (t && !o.isMesh) { const d = t[sel[id]] || [0, 0, 0]; o.position.set(...d); continue; }
    const b = caja([o]); if (b.isEmpty()) continue;
    const cy = (b.min.y + b.max.y) / 2, cz = (b.min.z + b.max.z) / 2;
    if (Math.abs(cz) > (REF.guarda.max.z - REF.guarda.min.z) / 4) o.position.z += (cz < 0 ? g.min.z - REF.guarda.min.z : g.max.z - REF.guarda.max.z) * k;
    else o.position.y += (cy > (REF.guarda.min.y + REF.guarda.max.y) / 2 ? g.max.y - REF.guarda.max.y : g.min.y - REF.guarda.min.y) * k;
    if (b.max.x > g.max.x + 2 / k && id !== "bipode") o.position.x -= (b.max.x - g.max.x) * k;
  }
}

// ---------- cámara y pintado bajo demanda ----------
let anim = null, pendiente = false;
function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } }
function pintar() {
  pendiente = false;
  if (anim) { const k = Math.min(1, (performance.now() - anim.t0) / 600), e = 1 - Math.pow(1 - k, 3);
    cam.position.lerpVectors(anim.p0, anim.p1, e); ctl.target.lerpVectors(anim.o0, anim.o1, e); if (k >= 1) anim = null; }
  if (ctl.update() || anim) pedir();
  luces.actualizar(cam, ctl.target);
  R.render(escena, cam);
}
function volar(obj, dist, lado) { // lado -1: mirar desde el lado izquierdo del fusil (donde van las linternas)
  const dir = cam.position.clone().sub(ctl.target).normalize();
  if (lado && Math.sign(dir.z) !== Math.sign(lado)) dir.set(0.25, 0.3, lado).normalize();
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
  elegirHueco(h.object.userData.hueco || (x < -30 ? "culata" : x > 95 ? "bocacha" : x > 28 ? "guarda" : "mira"), true);
});

// ---------- panel ----------
const nombre = (o) => L(...o.t);
const ficha = (id) => N.datos.porId[id];
function elegirHueco(id, volarA) {
  hueco = id; panel();
  const h = HUECOS.find((x) => x.id === id);
  if (volarA) volar(new T.Vector3(h.foco[0] * ESC, h.foco[1] * ESC, 0), 70, h.foco[2]);
}
function panel() {
  raiz.querySelector(".conf-huecos").innerHTML = HUECOS.map((h) => `<button type="button" role="tab" aria-selected="${h.id === hueco}" data-h="${h.id}"><span class="s">${esc(L(...h.t))}</span><span class="t">${esc(nombre(h.ops.find((o) => o.id === sel[h.id])))}</span></button>`).join("");
  const h = HUECOS.find((x) => x.id === hueco);
  raiz.querySelector(".conf-ops").innerHTML = h.ops.map((o) => { const p = o.cat && ficha(o.cat), e = encaje(h, o);
    const sub = !e.ok ? `<span class="s conf-no">${L("No encaja", "Doesn't fit")}: ${esc(e.motivo)}</span>` : e.adaptador ? `<span class="s">${L("Encaja con adaptador", "Fits with an adapter")}${p ? " · " + esc(p.nombre) : ""}</span>`
      : p ? `<span class="s">${esc(p.nombre)}${o.monta ? " · " + esc(L(...TIPOS[o.monta])) : ""}</span>` : o.serie ? `<span class="s">${L("Viene con la réplica", "Comes with the replica")}</span>` : "";
    return `<button type="button" class="fila conf-op${sel[h.id] === o.id ? " on" : ""}" data-o="${o.id}"${e.ok ? "" : " aria-disabled=\"true\""}><span class="fila-txt"><span class="t">${esc(nombre(o))}</span>${sub}</span><span class="conf-check">✓</span></button>`; }).join("");
  raiz.querySelectorAll(".conf-huecos button").forEach((b) => (b.onclick = () => elegirHueco(b.dataset.h, true)));
  raiz.querySelectorAll(".conf-op:not([aria-disabled])").forEach((b) => (b.onclick = () => { sel[hueco] = b.dataset.o; if (hueco === "guarda") sanear(); guardar(); montar(); panel(); }));
  compra();
}
function compra() {
  const items = [];
  HUECOS.forEach((h) => { const o = h.ops.find((x) => x.id === sel[h.id]), e = encaje(h, o); if (o.cat) items.push([o.cat, L(...h.t)]);
    if (e.adaptador) items.push([e.adaptador.cat, L(...e.adaptador.t)]); (o.extra || []).forEach(([id, txt]) => items.push([id, L(...txt)])); });
  const filas = items.filter(([id]) => ficha(id)).map(([id, por]) => { const p = ficha(id);
    return `<a class="fila" href="${N.href("p/" + id + "/")}">${N.icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span><span class="s">${esc(por)}</span></span><span class="chev">›</span></a>`; }).join("");
  const bases = N.datos.productos.filter((p) => p.plataformas.includes("m4-aeg") && p.plataformas.includes(PLAT[rail()]) && p.categoria === "Fusiles de asalto")
    .sort((a, b) => b.reviews.length - a.reviews.length || b.opiniones.length - a.opiniones.length).slice(0, 4);
  raiz.querySelector(".conf-compra").innerHTML = `<h2>${L("Qué comprar", "What to buy")}</h2>
    ${filas ? `<div class="lista">${filas}</div>` : `<p class="nota">${L("Elige alguna pieza y aquí te sale la lista.", "Pick some parts and your list shows up here.")}</p>`}
    ${sel.bocacha !== "none" ? `<p class="nota">${L("Comprueba que tu réplica tiene rosca de 14 mm a izquierdas (CCW), la de casi todas las M4.", "Check your replica has a 14 mm counter-clockwise (CCW) thread, like almost every M4.")}</p>` : ""}
    <h3>${L("Réplicas como la tuya", "Replicas like yours")} (${L("guardamanos", "handguard")} ${esc(L(...TIPOS[rail()]))})</h3>
    <div class="lista">${bases.map((p) => `<a class="fila" href="${N.href("p/" + p.id + "/")}">${N.icono(p.categoria)}<span class="fila-txt"><span class="t">${esc(p.nombre)}</span></span><span class="chev">›</span></a>`).join("")}</div>
    <div class="conf-botones"><button type="button" class="pill grande conf-foto">${L("Compartir foto de mi réplica", "Share a photo of my build")}</button>
    <button type="button" class="pill grande conf-copiar">${L("Copiar enlace de mi configuración", "Copy link to my build")}</button></div>`;
  raiz.querySelector(".conf-foto").onclick = (e) => compartirFoto(e.currentTarget);
  raiz.querySelector(".conf-copiar").onclick = (e) => navigator.clipboard.writeText(location.href).then(() => (e.target.textContent = L("Enlace copiado", "Link copied")));
}

// ---------- foto para compartir (historia de Instagram, WhatsApp...) ----------
// Imagen vertical 1080×1920: la réplica tal como la ves (renderizada a 1080 px), las piezas elegidas y una marca de agua
// discreta con la web. En el móvil abre el menú de compartir del sistema; si no se puede, se descarga el PNG.
const MARCA = (CFG.urlSitio || "https://reviewairsoft.com").replace(/^https?:\/\/(www\.)?/, "");
function fotoBuild() {
  const W = 1080, H = 1920, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), fondo = g.createRadialGradient(W / 2, H * 0.42, 50, W / 2, H * 0.42, H * 0.75);
  fondo.addColorStop(0, "#3a3a3c"); fondo.addColorStop(1, "#0d0d0f"); g.fillStyle = fondo; g.fillRect(0, 0, W, H);
  // render a 1080×1080 con la cámara actual y vuelta al tamaño de la pantalla
  const aspecto = cam.aspect; R.setPixelRatio(1); R.setSize(W, W, false); cam.aspect = 1; cam.updateProjectionMatrix();
  const antes = cam.position.clone(); cam.position.sub(ctl.target).multiplyScalar(1.3).add(ctl.target); // un poco más lejos: que quepa entera
  luces.actualizar(cam, ctl.target); R.render(escena, cam); g.drawImage(canvas, 0, 330, W, W); cam.position.copy(antes);
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(canvas.clientWidth, canvas.clientHeight, false); cam.aspect = aspecto; cam.updateProjectionMatrix();
  const fuente = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  g.fillStyle = "#fff"; g.font = `700 76px ${fuente}`; g.fillText(L("Mi M4", "My M4"), 80, 210);
  g.fillStyle = "#ff7a1a"; g.font = `600 34px ${fuente}`; g.fillText(L("Montada en el configurador 3D", "Built in the 3D configurator"), 80, 268);
  const piezas = HUECOS.filter((h) => !op(h).serie && sel[h.id] !== "none").map((h) => [L(...h.t), nombre(op(h))]).slice(0, 7);
  let y = 1480;
  for (const [k, v] of piezas) { g.fillStyle = "#9a9a9f"; g.font = `500 30px ${fuente}`; g.fillText(k, 80, y);
    g.fillStyle = "#fff"; g.font = `600 34px ${fuente}`; const t = v.length > 34 ? v.slice(0, 33) + "…" : v; g.fillText(t, 380, y); y += 56; }
  g.globalAlpha = 0.75; g.fillStyle = "#fff"; g.font = `700 34px ${fuente}`; g.textAlign = "center"; g.fillText(MARCA, W / 2, H - 70); g.globalAlpha = 1;
  return new Promise((ok) => c.toBlob(ok, "image/png"));
}
async function compartirFoto(boton) {
  const txt = boton.textContent; boton.textContent = L("Preparando foto…", "Preparing photo…");
  try {
    const blob = await fotoBuild(), file = new File([blob], "mi-replica-reviewairsoft.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: L("Mi réplica", "My build"), text: location.href });
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  } catch (e) { if (e.name !== "AbortError") console.error(e); }
  boton.textContent = txt; pedir();
}

montar(); panel();
