/* Aspecto del fusil 3D (materiales, acabados, luces y render), reimplementado a partir del estudio de la web de referencia.
 * Ideas clave de su receta:
 *  - Todo se pinta como dieléctrico (metalness 0) y el «metal» sale de un IOR alto (1,6-1,95) + rugosidad baja: brillo
 *    nítido sin que el metal se vuelva espejo negro.
 *  - El canal azul del mapa metalness del GLB separa zonas metal / plástico de cada malla; cada zona recibe su acabado
 *    (color sRGB objetivo, rugosidad, IOR) y el color de la textura se recoloca conservando su detalle.
 *  - Microrrelieve procedural en espacio mundo (facetas del anodizado, granulado del polímero) que se apaga de lejos.
 *  - Entorno de estudio por PMREM (caja oscura + paneles emisivos), foco con sombra PCF (radius 4) y dos direccionales
 *    que siguen a la cámara, tono AgX con exposición 1,1.
 * Uso: prepararEscena(R, escena, { U, mallas }) una vez; aplicarAcabado(malla, categoria) a cada malla cargada;
 *      luces.actualizar(camara, centro) antes de cada render. */
import * as T from "./vendor/three.js";

// ---------- tabla de acabados (valores medidos en su código) ----------
// srgb: color objetivo 0-255 (null = respeta el color de la textura); rough: rugosidad; ior: índice de refracción;
// relieve: [tipo, tamaño de celda en mm, pendiente] tipo 1 facetas, 2 hoyuelos, 3 granos
const FACETAS = [1, 0.08, 0.22], GRANOS = [3, 0.15, 0.4];
export const ACABADOS = {
  receiver:     { srgb: [46, 46, 48], rough: 0.6,  ior: 1.62, relieve: FACETAS },
  blackAnodize: { srgb: [46, 46, 48], rough: 0.58, ior: 1.62, relieve: FACETAS },
  phosphate:    { srgb: [52, 52, 51], rough: 0.7,  ior: 1.5,  relieve: [1, 0.07, 0.25] },
  blackOxide:   { srgb: [34, 34, 35], rough: 0.42, ior: 1.5,  relieve: null },
  cerakote:     { srgb: [44, 45, 46], rough: 0.66, ior: 1.5,  relieve: [2, 0.1, 0.25] },
  fde:          { srgb: null,         rough: 0.55, ior: 1.53, relieve: GRANOS },
  polymer:      { srgb: [40, 40, 41], rough: 0.55, ior: 1.53, relieve: GRANOS },
  rubber:       { srgb: [42, 42, 42], rough: 0.7,  ior: 1.52, relieve: [3, 0.2, 0.35] },
  steel:        { srgb: [58, 58, 60], rough: 0.45, ior: 1.9,  relieve: null } // no está en su tabla: acero visto
};
// acabado por defecto si una pieza trae materiales sin nombre de acabado
const POR_CATEGORIA = { guard: "blackAnodize", upper: "receiver", lower: "receiver", stock: "polymer", grip: "polymer",
  foregrip: "polymer", muzzle: "phosphate", optic: "blackAnodize", mount: "blackAnodize", light: "blackAnodize", mag: "polymer" };

// ---------- fusil de serie: acabado según el nombre de la malla ----------
// devuelve { metal, poli, texMetal, texPoli }: acabado de cada zona y el color «medio» que tiene la textura en esa zona
export function acabadoBase(nombre) {
  const tierra = /^(Stock_low|Stock002|Grip|Mag_low|Handle)/.test(nombre); // piezas FDE (tierra) del modelo base
  const texMetal = /^(Upper|Frame|Rail|Plank|Suppressor|Buffer_tube|Scope|Switch_scope)/.test(nombre) ? [52, 52, 52] : [38, 38, 40];
  const texPoli = tierra ? [122, 103, 86] : nombre.startsWith("Gas_tube") ? [47, 47, 47] : [24, 24, 24];
  let metal = "phosphate";
  if (/^(Upper|Frame|Buffer_tube)/.test(nombre)) metal = "receiver";
  else if (/^(Rail|Plank|Charging|EOTech|Scope|Switch_scope)/.test(nombre)) metal = "blackAnodize";
  else if (nombre.startsWith("Suppressor")) metal = "cerakote";
  else if (/^(Bolt|Handle)/.test(nombre)) metal = "blackOxide";
  let poli = "polymer";
  if (tierra) poli = "fde";
  else if (/^(Buttpad|EOTech_Sight_ArrowButtons|EOTech_Sight_Circle_Buttons)/.test(nombre)) poli = "rubber";
  else if (/^(EOTech|Scope|Switch_scope)/.test(nombre)) poli = "blackAnodize";
  else if (nombre.startsWith("Gas_tube")) poli = "phosphate";
  return { metal, poli, texMetal, texPoli };
}

const lin = (c) => new T.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, T.SRGBColorSpace);
let UNIDADES = 277; // unidades de la escena por metro (lo fija prepararEscena)

// ---------- material de acabado: MeshPhysical + parche de shader ----------
const cacheMat = new Map();
function materialAcabado(orig, a) {
  const clave = orig.uuid + "|" + a.metal + "|" + a.poli + "|" + a.texMetal + "|" + a.texPoli;
  if (cacheMat.has(clave)) return cacheMat.get(clave);
  const m = new T.MeshPhysicalMaterial();
  T.MeshStandardMaterial.prototype.copy.call(m, orig); // conserva texturas, normal map, AO...
  m.defines = { STANDARD: "", PHYSICAL: "" };
  const M = ACABADOS[a.metal], P = ACABADOS[a.poli];
  const rel = (f) => f.relieve ? new T.Vector3(f.relieve[0], f.relieve[1] / 1000, f.relieve[2] * 0.4) : new T.Vector3(0, 0, 0);
  const u = {
    agTexM: { value: lin(a.texMetal) }, agTexP: { value: lin(a.texPoli) },
    agColM: { value: lin(M.srgb ?? a.texMetal) }, agColP: { value: lin(P.srgb ?? a.texPoli) },
    agRough: { value: new T.Vector2(P.rough, M.rough) }, agIor: { value: new T.Vector2(P.ior, M.ior) },
    agRelM: { value: rel(M) }, agRelP: { value: rel(P) }, agUnid: { value: UNIDADES }
  };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 agPos;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nagPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 agPos;
uniform vec3 agTexM, agTexP, agColM, agColP, agRelM, agRelP;
uniform vec2 agRough, agIor;
uniform float agUnid;
float agEsMetal;
vec3 agHash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
// microrrelieve tipo Voronoi: facetas con inclinación aleatoria (1), hoyuelos (2) o granos (3)
vec3 agRelieve(vec3 p, float tipo, float pend){
  vec3 ip = floor(p), fp = p - ip, toC = vec3(0.), id = vec3(0.); float best = 9.;
  for (int z=-1; z<=1; z++) for (int y=-1; y<=1; y++) for (int x=-1; x<=1; x++) {
    vec3 o = vec3(float(x), float(y), float(z)), d = o + agHash(ip + o) - fp; float dd = dot(d, d);
    if (dd < best) { best = dd; toC = d; id = ip + o; } }
  if (tipo < 1.5) return (agHash(id + 17.) * 2. - 1.) * pend;
  if (best > .25) return vec3(0.);
  vec3 g = -toC * 2. * pend; return tipo < 2.5 ? g : -g;
}`)
      // zona metal/plástico por el canal azul del mapa metalness; recoloca la textura hacia el color del acabado
      .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
agEsMetal = smoothstep(0.3, 0.7, texelMetalness.b);
vec3 agTex = mix(agTexP, agTexM, agEsMetal), agCol = mix(agColP, agColM, agEsMetal), agD = diffuseColor.rgb - agTex;
diffuseColor.rgb = max(agCol + max(agD, 0.) + min(agD, 0.) * agCol / max(agTex, vec3(.002)), 0.);
roughnessFactor = mix(agRough.x, agRough.y, agEsMetal);
metalnessFactor = 0.0;`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
{ vec3 r = agEsMetal > .5 ? agRelM : agRelP;
  float celda = r.y * agUnid, pie = length(fwidth(agPos));          // tamaño de celda y de píxel (en unidades)
  float ver = 1. - smoothstep(.35, 1., pie / max(celda, 1e-6));      // de lejos el relieve se apaga (sin moiré)
  if (r.x > 0. && ver > 0.) { vec3 g = agRelieve(agPos / celda, r.x, r.z) * ver;
    g = (viewMatrix * vec4(g, 0.)).xyz; g -= dot(g, normal) * normal; normal = normalize(normal - g); } }`)
      .replace("#include <lights_physical_fragment>", T.ShaderChunk.lights_physical_fragment
        .replace("material.ior = ior;", "material.ior = mix(agIor.x, agIor.y, agEsMetal);"));
  };
  m.customProgramCacheKey = () => "aspecto-acabado-v1";
  cacheMat.set(clave, m);
  return m;
}

// ---------- cristales ----------
const cristales = {};
export function cristal(tipo) { // "eotech" (ventana holográfica) o "lente" (lente oscura con tratamiento)
  return (cristales[tipo] ||= tipo === "eotech"
    ? new T.MeshPhysicalMaterial({ color: "#c9ddd6", metalness: 0, roughness: 0.03, transparent: true, opacity: 0.22,
        envMapIntensity: 1.6, iridescence: 0.35, iridescenceIOR: 1.35, iridescenceThicknessRange: [180, 420],
        side: T.DoubleSide, depthWrite: false })
    : new T.MeshPhysicalMaterial({ color: "#06080a", metalness: 0, roughness: 0.02, clearcoat: 1, clearcoatRoughness: 0.02,
        envMapIntensity: 1.8, iridescence: 0.8, iridescenceIOR: 1.3, iridescenceThicknessRange: [250, 520] }));
}

// ---------- aplicar acabado a una malla ----------
// Sin categoria: malla del fusil de serie (se decide por su nombre). Con categoria: malla de una pieza; las piezas de la
// referencia traen el acabado en el nombre del material (receiver, polymer, glass...), si no se usa el de la categoría.
export function aplicarAcabado(malla, categoria) {
  if (!malla.isMesh || Array.isArray(malla.material)) return;
  const mat = malla.material, nm = mat.name || "";
  malla.castShadow = true; malla.receiveShadow = true;
  if (/Glass/.test(malla.name) || nm === "glass" || nm === "lens") {
    malla.material = cristal(/EOTech/.test(malla.name) || nm === "glass" ? "eotech" : "lente"); malla.castShadow = false; return;
  }
  if (!mat.isMeshStandardMaterial || !mat.metalnessMap) return; // materiales lisos (ópticas, emisores): se dejan tal cual
  let a;
  if (!categoria) a = acabadoBase(malla.name);
  else {
    const f = ACABADOS[nm] ? nm : POR_CATEGORIA[categoria] || "polymer", c = ACABADOS[f].srgb ?? [128, 128, 128];
    a = { metal: f, poli: f, texMetal: c, texPoli: c };
  }
  malla.material = materialAcabado(mat, a);
}

// ---------- entorno de estudio (PMREM) ----------
function estudio(R) {
  const e = new T.Scene(), basico = (c, lado) => new T.MeshBasicMaterial({ color: c, side: lado });
  const caja = new T.Mesh(new T.BoxGeometry(12, 8, 12), basico("#262625", T.BackSide)); caja.position.y = 2; e.add(caja);
  const suelo = new T.Mesh(new T.PlaneGeometry(12, 12), basico("#161615")); suelo.rotation.x = -Math.PI / 2; suelo.position.y = -1.9; e.add(suelo);
  // paneles emisivos [ancho, alto, intensidad, posición]: techo grande, tiras delante/detrás, recorte y relleno bajo
  for (const [w, h, k, p] of [[5, 3, 8, [-1.5, 4.5, 0]], [0.8, 4, 4, [-4.5, 1.2, 3.5]], [0.8, 4, 2.5, [-4.5, 1.2, -3.5]],
    [4, 1.2, 5, [5, 2.5, 0]], [3, 1.5, 0.25, [-5.5, -0.6, 0]]]) {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), basico(new T.Color(1, 1, 1).multiplyScalar(k), T.DoubleSide));
    m.position.set(...p); m.lookAt(0, 0, 0); e.add(m);
  }
  const g = new T.PMREMGenerator(R), t = g.fromScene(e, 0.02).texture; g.dispose(); return t;
}

// ---------- renderer, entorno y luces ----------
// opciones: U = unidades por metro de la escena (277 por defecto; si el fusil va dentro de un grupo escalado, multiplica
// por esa escala), suelo = altura del suelo de sombras (opcional).
export function prepararEscena(R, escena, { U = 277, suelo = null } = {}) {
  UNIDADES = U;
  const movil = matchMedia("(pointer: coarse)").matches;
  R.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.75 : 2.5));
  R.setClearColor(0x000000, 0);
  R.toneMapping = T.AgXToneMapping; R.toneMappingExposure = 1.1;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; // la referencia usa PCF (tipo 1) con radius 4
  escena.environment = estudio(R);

  // foco principal (intensidad 7, cono 0,55 rad, penumbra 0,8, caída física 2): con unidades ≠ metros se escala por U²
  const foco = new T.SpotLight(0xffffff, 7 * U * U, 0, 0.55, 0.8, 2);
  foco.castShadow = true; foco.shadow.mapSize.setScalar(2048); foco.shadow.radius = 4;
  foco.shadow.bias = -2e-4; foco.shadow.normalBias = 6e-4 * U;
  foco.shadow.camera.near = 0.5 * U; foco.shadow.camera.far = 4 * U;
  const relleno = new T.DirectionalLight(0xffffff, 0.12), recorte = new T.DirectionalLight(0xffffff, 1.6);
  escena.add(foco, foco.target, relleno, relleno.target, recorte, recorte.target);

  const sombra = new T.Mesh(new T.PlaneGeometry(6 * U, 6 * U), new T.ShadowMaterial({ opacity: 0.22 }));
  sombra.rotation.x = -Math.PI / 2; sombra.receiveShadow = true; if (suelo != null) sombra.position.y = suelo; escena.add(sombra);

  // las luces van atadas a la cámara: el foco llega desde arriba (50°) y 35° a la izquierda de la vista, el recorte
  // desde detrás-arriba y el relleno tenue desde delante-abajo; así el fusil siempre está bien iluminado al girarlo
  const dir = new T.Vector3(), AZ = T.MathUtils.degToRad(-35), EL = T.MathUtils.degToRad(50);
  function actualizar(camara, centro) {
    const q = camara.quaternion;
    dir.set(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL)).applyQuaternion(q);
    foco.position.copy(centro).addScaledVector(dir, 1.6 * U); foco.target.position.copy(centro);
    relleno.position.copy(centro).addScaledVector(dir.set(-0.6, -0.2, 1).applyQuaternion(q), 2 * U); relleno.target.position.copy(centro);
    recorte.position.copy(centro).addScaledVector(dir.set(0.3, 0.6, -1).normalize().applyQuaternion(q), 2 * U); recorte.target.position.copy(centro);
  }
  // coloca el suelo de sombras justo bajo el objeto (caja del fusil ya montado)
  const asentar = (obj) => { const b = new T.Box3().setFromObject(obj); sombra.position.y = b.min.y - 0.002 * U; };
  return { foco, relleno, recorte, sombra, actualizar, asentar, camara: { fov: 24, near: 0.005 * U, far: 30 * U } };
}
