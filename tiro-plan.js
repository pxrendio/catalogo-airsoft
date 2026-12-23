/* Entrenador de tiro en seco: qué pasa y cuándo (sin gráficos ni sonido, eso está en tiro.js).
 * crearPlan(ejercicio, opciones, azar) devuelve un guion cerrado: los blancos, los eventos ordenados por segundo y el recorrido
 * de la cámara. Así cada sesión es distinta pero el dibujo solo tiene que seguir el reloj, y se puede comprobar sin navegador.
 * Medidas en metros. La cámara mira hacia -z; los ángulos van en radianes y son positivos hacia la derecha. */

export const NIVELES = ["facil", "medio", "dificil"];
export const DURACIONES = ["corta", "media", "larga"];
export const MINUTOS = { corta: 1, media: 3, larga: 6 }; // lo que dura la sesión, igual en todos los ejercicios y niveles
export const OJOS = 1.6;
export const SALA = { ancho: 7, largo: 7, puerta: 1.1 };

// Un valor por nivel (fácil, medio, difícil). Tiempos en segundos.
const T = {
  distancia: [5, 7, 9],
  desenfunde: [3, 2, 1.4],
  recarga: [5, 3.5, 2.5],
  pistola: [4, 2.8, 2],
  cadencia: [1.5, 1.05, 0.75],
  exposicion: [2.6, 1.7, 1.1]
};
const REPES = { desenfunde: 8, transiciones: 5, reflejos: 15, pistola: 5, recarga: 5, casa: 4 }; // punto de partida: crearPlan las ajusta a los minutos pedidos
export const EJERCICIOS = Object.keys(REPES);

export function crearPlan(id, { nivel = "medio", duracion = "corta", campo = 0.7 } = {}, azar = Math.random) {
  const n = Math.max(0, NIVELES.indexOf(nivel)), meta = 60 * (MINUTOS[duracion] || 1);
  const intento = (reps) => {
    const P = { id, blancos: [], ev: [], cam: [{ t: 0, x: 0, z: 0, a: 0 }], salas: null, reps, dur: 0 };
    P.dur = GUIONES[id]({
      P, n, reps, medio: campo / 2,
      entre: (a, b) => a + (b - a) * azar(),
      suerte: (p) => azar() < p,
      uno: (arr) => arr[Math.floor(azar() * arr.length)],
      pon: (t, k, d) => P.ev.push({ t, k, ...d })
    });
    return P;
  };
  // Cada guion dice cuánto tarda una repetición, y el siguiente lleva las que caben en los minutos pedidos
  let P = intento(REPES[id]);
  for (let k = 0; k < 6 && Math.abs(P.dur / meta - 1) > 0.07; k++) P = intento(Math.max(3, Math.round((P.reps * meta) / P.dur)));
  P.ev.forEach((e, i) => (e.orden = i));
  P.ev.sort((a, b) => a.t - b.t || a.orden - b.orden);
  const subidas = P.ev.filter((e) => e.k === "sube").map((e) => P.blancos[e.i].tipo);
  P.resumen = { tiros: P.ev.filter((e) => e.k === "marca").length || subidas.filter((x) => x !== "no").length, rehenes: subidas.filter((x) => x !== "amenaza").length };
  return P;
}

// Fila de blancos en la galería, repartidos por el ancho de la pantalla y a dos profundidades para que no se tapen
function fila({ P, n, medio, entre }, cuantos, tipo = "amenaza") {
  const base = T.distancia[n], ang = medio * 0.74;
  for (let i = 0; i < cuantos; i++) {
    const a = cuantos === 1 ? 0 : -ang + (2 * ang * i) / (cuantos - 1), d = base * (i % 2 ? 1.3 : 1) + entre(-0.2, 0.2);
    P.blancos.push({ tipo, x: Math.sin(a) * d, z: -Math.cos(a) * d, eje: "gira" });
  }
}

// «Preparado» y espera al azar antes del pitido, como un temporizador de tiro. Devuelve el instante del pitido.
function salida({ pon, entre }, t, rep, postura, cola = 2.4) {
  pon(t, "rep", { n: rep });
  pon(t, "centro", { txt: postura });
  pon(t + cola, "centro", { txt: "preparado" }); pon(t + cola, "voz", { txt: "preparado" });
  const pitido = t + cola + entre(1.4, 3.8);
  pon(pitido, "centro", {}); pon(pitido, "pita", { son: "salida" });
  return pitido;
}

const GUIONES = {
  desenfunde(c) {
    const { n, reps, pon, uno } = c;
    fila(c, 3);
    let t = 0.5;
    for (let r = 1; r <= reps; r++) {
      const i = uno([0, 1, 2]), p = salida(c, t, r, "funda");
      pon(p, "sube", { i });
      const par = p + T.desenfunde[n];
      pon(par, "pita", { son: "par" }); pon(par + 0.15, "baja", { i });
      t = par + 1.2;
    }
    return t;
  },

  // Todos los blancos a la vista: disparas al que se enciende. Los saltos largos salen más que los cortos.
  transiciones(c) {
    const { P, n, reps, pon } = c, cuantos = [3, 4, 5][n], tiros = [4, 6, 8][n];
    fila(c, cuantos);
    let t = 0.5;
    for (let r = 1; r <= reps; r++) {
      let p = salida(c, t, r, "guardia"), ant = -1;
      P.blancos.forEach((_, i) => pon(p - 0.6, "sube", { i, mudo: i > 0 }));
      for (let k = 0; k < tiros; k++) {
        const otros = P.blancos.map((_, i) => i).filter((i) => i !== ant);
        const bolsa = ant < 0 ? otros : otros.flatMap((i) => Array(Math.abs(i - ant)).fill(i));
        const i = c.uno(bolsa);
        pon(p, "marca", { i }); if (k) pon(p, "tic");
        p += T.cadencia[n];
        pon(p, "desmarca", { i });
        ant = i;
      }
      pon(p, "pita", { son: "par" });
      P.blancos.forEach((_, i) => pon(p + 0.3, "baja", { i, mudo: i > 0 }));
      t = p + 1.6;
    }
    return t;
  },

  // Aparecen sin avisar, en cualquier sitio y a veces con un rehén delante. A los blancos blancos no se les tira.
  reflejos(c) {
    const { n, reps, pon, entre, suerte, uno } = c;
    fila(c, 5); fila(c, 5, "no"); fila(c, 5, "rehen");
    let t = salida(c, 0.5, 1, "guardia") + entre(0.8, 2.4), ant = -1;
    for (let r = 1; r <= reps; r++) {
      const hueco = uno([0, 1, 2, 3, 4].filter((h) => h !== ant)); ant = hueco;
      const tipo = suerte([0.12, 0.2, 0.25][n]) ? 5 : suerte([0, 0.15, 0.3][n]) ? 10 : 0;
      const dura = T.exposicion[n] * entre(0.85, 1.15);
      pon(t, "rep", { n: r }); pon(t, "sube", { i: hueco + tipo }); pon(t + dura, "baja", { i: hueco + tipo });
      let fin = t + dura;
      if (suerte([0, 0.2, 0.35][n])) { // doble: otro a la vez en otro hueco
        const otro = uno([0, 1, 2, 3, 4].filter((h) => Math.abs(h - hueco) > 1)), i = otro + (tipo ? 0 : uno([0, 5]));
        pon(t + 0.25, "sube", { i }); pon(t + 0.25 + dura, "baja", { i }); fin += 0.25;
      }
      t = fin + entre(0.7, [2.6, 2.4, 2][n]);
    }
    pon(t, "pita", { son: "par" });
    return t + 1.2;
  },

  // El fusil se queda sin bolas a mitad: hay que soltarlo a la correa y sacar la pistola.
  pistola(c) {
    const { n, reps, pon, entre, suerte, uno } = c;
    fila(c, 5);
    let t = 0.5;
    for (let r = 1; r <= reps; r++) {
      let p = salida(c, t, r, "fusil"), i = uno([0, 1, 2, 3, 4]);
      const antes = 1 + (n && suerte(0.5) ? 1 : 0); // a veces cae al segundo blanco, para que no te lo esperes
      for (let k = 0; k < antes; k++) {
        pon(p, "sube", { i }); p += T.exposicion[n]; pon(p, "baja", { i });
        i = uno([0, 1, 2, 3, 4].filter((x) => x !== i));
        p += entre(0.3, 0.7);
      }
      pon(p, "clic"); pon(p, "aviso", { txt: "pistola" }); pon(p + 0.1, "voz", { txt: "pistola" }); pon(p, "sube", { i });
      const par = p + T.pistola[n];
      pon(par, "pita", { son: "par" }); pon(par, "aviso", {}); pon(par + 0.15, "baja", { i });
      t = par + 1.4;
    }
    return t;
  },

  recarga(c) {
    const { n, reps, pon, uno } = c;
    fila(c, 5);
    let t = 0.5;
    for (let r = 1; r <= reps; r++) {
      let p = salida(c, t, r, "guardia"), i = uno([0, 1, 2, 3, 4]);
      pon(p, "sube", { i }); p += T.exposicion[n] + 0.3; pon(p, "baja", { i });
      i = uno([0, 1, 2, 3, 4].filter((x) => x !== i));
      pon(p, "clic"); pon(p, "aviso", { txt: "recarga" }); pon(p + 0.1, "voz", { txt: "recarga" }); pon(p, "sube", { i });
      const par = p + T.recarga[n];
      pon(par, "pita", { son: "par" }); pon(par, "aviso", {}); pon(par + 0.15, "baja", { i });
      t = par + 1.4;
    }
    return t;
  },

  // Recorrido sala por sala, en primera persona: puerta, entrada, barrer los lados y a la siguiente.
  casa(c) {
    const { P, n, reps, pon, entre, suerte, uno, medio } = c, L = SALA.largo, W = SALA.ancho / 2;
    const puertas = Array.from({ length: reps + 1 }, (_, i) => (i ? entre(-1.7, 1.7) : 0));
    P.salas = { n: reps, puertas, cajas: [] };
    let pos = { x: 0, z: 3.2, a: 0 };
    P.cam = [{ t: 0, ...pos }];
    const ve = (t, q) => { pos = { ...pos, ...q }; P.cam.push({ t, ...pos }); };
    const quieto = (t) => P.cam.push({ t, ...pos });
    let t = salida(c, 0.5, 1, "guardia");
    for (let s = 0; s < reps; s++) {
      const zp = -s * L, x0 = puertas[s];
      // hasta la puerta
      quieto(t);
      const anda = Math.max(1, Math.hypot(pos.x - x0, pos.z - (zp + 1.5)) / [1.7, 2.1, 2.6][n]);
      for (let p = 0.25; p < anda - 0.1; p += 0.5) pon(t + p, "paso");
      t += anda; ve(t, { x: x0, z: zp + 1.5, a: 0 });
      pon(t, "rep", { n: s + 1 }); pon(t - 0.1, "sala", { s });
      t += entre(0.5, [1.2, 1.6, 2][n]);
      pon(t, "puerta", { s }); quieto(t + 0.3);
      t += 1; ve(t, { z: zp - 0.55 });
      // sectores: izquierda y derecha en orden al azar y, a veces, el centro
      const lados = suerte(0.5) ? [-1, 1] : [1, -1];
      if (n && suerte(0.5)) lados.splice(uno([0, 1, 2]), 0, 0);
      const enSala = [];
      lados.forEach((lado, k) => {
        quieto(t);
        const giro = 0.36 + [0, 0.03, 0.06][n]; t += 0.4 - n * 0.05; ve(t, { a: lado * 0.52 });
        // sin bolas a media sala: solo a partir del segundo sector
        const seco = n && k > 0 && suerte(0.3);
        const cuantos = seco ? 1 : 1 + (suerte([0.15, 0.4, 0.6][n]) ? 1 : 0) + (n === 2 && suerte(0.3) ? 1 : 0);
        const puestos = [];
        for (let q = 0; q < cuantos; q++) {
          const b = sitio(c, enSala, pos, zp, medio, W, L); if (!b) break;
          b.tipo = q === 0 && (seco || !suerte([0, 0.1, 0.15][n])) ? "amenaza" : suerte(0.5) ? "no" : n && suerte(0.6) ? "rehen" : "amenaza";
          enSala.push(b); puestos.push(P.blancos.push({ ...b, eje: "abate", s }) - 1);
        }
        const dura = seco ? T.pistola[n] : T.exposicion[n] + 0.45 * (puestos.length - 1);
        if (seco) { pon(t, "clic"); pon(t, "aviso", { txt: "pistola" }); pon(t + 0.1, "voz", { txt: "pistola" }); }
        puestos.forEach((i, q) => { pon(t + q * 0.12, "sube", { i }); pon(t + dura, "baja", { i, mudo: q > 0 }); });
        t += dura; pon(t, "aviso", {}); t += giro;
      });
      quieto(t); t += 0.35; ve(t, { a: 0 });
      cajasDe(c, s, enSala, [x0, zp - 0.55], [puertas[s + 1], zp - L + 1.5], zp, W, L);
      pon(t, "luz", { s: s + 1 });
    }
    pon(t, "pita", { son: "par" });
    return t + 1.2;
  }
};

const separa = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// Un hueco libre dentro de lo que se ve en pantalla en ese momento, sin salirse de la sala ni tapar a otro blanco
function sitio({ entre }, otros, cam, zp, medio, W, L) {
  let mejor = null;
  for (let k = 0; k < 80; k++) {
    const a = cam.a + entre(-1, 1) * medio * 0.7, d = entre(2.4, 5.4);
    const b = { x: cam.x + Math.sin(a) * d, z: cam.z - Math.cos(a) * d };
    if (Math.abs(b.x) > W - 0.4 || b.z < zp - L + 0.5) continue;
    const ang = (q) => Math.atan2(q.x - cam.x, cam.z - q.z);
    if (otros.some((q) => separa(q, b) < 0.7 || Math.abs(ang(q) - a) < 0.55 / Math.min(d, separa(q, cam)))) continue;
    if (!mejor || d > mejor.d) mejor = { ...b, d };
    if (k > 12 && mejor) break;
  }
  return mejor && { x: mejor.x, z: mejor.z, mira: Math.atan2(cam.x - mejor.x, cam.z - mejor.z) };
}

// Bidones, cajas y neumáticos bajos (no tapan el pecho de un blanco), lejos del camino de la cámara y de los blancos
function cajasDe({ P, entre, uno }, s, blancos, desde, hasta, zp, W, L) {
  let puestas = 0;
  for (let k = 0; k < 60 && puestas < 6; k++) {
    const b = { s, x: (entre(0, 1) < 0.5 ? -1 : 1) * entre(W - 1.6, W - 0.5), z: zp - entre(0.9, L - 0.6), que: uno(["bidon", "caja", "caja", "ruedas", "palet"]), giro: entre(-0.4, 0.4) };
    if (distSeg(b, desde, hasta) < 1.1 || blancos.some((q) => separa(q, b) < 0.75) || P.salas.cajas.some((q) => q.s === s && separa(q, b) < 1.15)) continue;
    P.salas.cajas.push(b); puestas++;
  }
}
export function distSeg(p, [ax, az], [bx, bz]) {
  const dx = bx - ax, dz = bz - az, u = Math.max(0, Math.min(1, ((p.x - ax) * dx + (p.z - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(p.x - ax - dx * u, p.z - az - dz * u);
}

// Dónde está la cámara en el segundo t (con arranque y frenada suaves)
export function camaraEn(cam, t) {
  let i = 0; while (i < cam.length - 2 && cam[i + 1].t <= t) i++;
  const a = cam[i], b = cam[i + 1] || a, u = b.t > a.t ? Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))) : 1, s = u * u * (3 - 2 * u);
  return { x: a.x + (b.x - a.x) * s, z: a.z + (b.z - a.z) * s, a: a.a + (b.a - a.a) * s };
}

// Geometría de la pantalla: a esta distancia ocupa 40° de tu vista y los blancos se ven a su tamaño real
export const anchoPantalla = (pulgadas) => pulgadas * 0.0254 * 0.8716; // 16:9
export const distanciaIdeal = (pulgadas) => Math.round((anchoPantalla(pulgadas) / 2 / Math.tan(Math.PI / 9)) * 10) / 10;
export const campoVisual = (pulgadas, metros) => Math.max(0.42, Math.min(1.25, 2 * Math.atan(anchoPantalla(pulgadas) / 2 / metros)));
