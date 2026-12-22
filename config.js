// ===================================================================
//  CONFIGURACIÓN DEL CATÁLOGO  (lo único que normalmente tocarás)
// ===================================================================
window.CONFIG = {
  nombreWeb: "Review Airsoft",
  lema: "Todas las réplicas, accesorios y equipo con sus reviews en vídeo",
  // redes: otras cuentas del canal (Instagram, TikTok…). Google y las IA las usan para saber que la web es de Aprende Airsoft.
  canal: { nombre: "Aprende Airsoft", youtube: "https://www.youtube.com/@airsoftspoficial",
    redes: ["https://www.instagram.com/airsoftsp/", "https://www.instagram.com/aprendeairsoft/", "https://www.tiktok.com/@airsoftsp"] },

  // Votación de la semana (portada): parejas de ids de ficha. Cambia sola cada lunes y, al acabar la lista, vuelve a empezar.
  votaciones: [
    ["g-g-sr25-s-e2-apc-m-lok", "ares-sr-25"],
    ["tokyo-marui-mp5a5-next-gen", "krytac-kriss-vector"],
    ["novritsch-ssg24", "tokyo-marui-vsr-10-pro-sniper"],
    ["akriva-t56", "tokyo-marui-akm-gbbr"],
    ["tokyo-marui-hk416d-next-gen", "vfc-hk416a5"],
    ["novritsch-ssp28", "tokyo-marui-glock-17-gen-4"],
    ["action-army-aap-01-assassin", "tokyo-marui-hi-capa-5-1"],
    ["tokyo-marui-mp7a1", "asg-cz-scorpion-evo-3-a1"]
  ],

  // SEO: las fichas que solo traen datos de tienda (sin review, opinión ni compatibilidad) NO salen en Google
  // hasta que tengan contenido propio (entran solas en la siguiente publicación). Pon true para indexarlas todas.
  indexarFichasVacias: false,

  // Dirección pública de la web (para Google: sitemap, enlaces canónicos…).
  // Cámbiala cuando tengas dominio propio, p. ej. "https://www.tudominio.com"
  urlSitio: "https://reviewairsoft.com",
  rutaBase: "/",

  // URL de la "App web" de Google Apps Script (ver LEEME.md, paso 2).
  // Mientras esté vacía, la web funciona con el catálogo base y los
  // formularios avisan de que aún no se pueden enviar propuestas.
  urlHoja: "https://script.google.com/macros/s/AKfycbx0gtoKCA8t_pI3ruhLw_blzTc5DJz44KjI-g0p33wrbDuYWKv7KORe0LXy0nAXWWiB/exec",

  // Tiendas con código propio. Salen en «Códigos de descuento» y SOLO en las fichas
  // de los productos que pongas en «productos» (los que esa tienda vende de verdad).
  tiendasGlobales: [
    {
      nombre: "AirsoftZone",
      url: "https://www.airsoftzone.com/",
      codigo: "AIRSOFTSP",
      nota: "8 % de descuento en toda la tienda",
      // Solo sale en «Dónde encontrarlo» de estos productos (que sí vende). En «Códigos de descuento» sale siempre.
      productos: ["g-g-sr25-s-e2-apc-m-lok"]
    }
  ]
};

// Menú del soldado en la portada: pon aquí la foto (en la carpeta img/) y dónde está cada pieza, en % de la foto [x, y].
// Mientras no haya foto, la portada no lo muestra.
window.CONFIG.soldado = null;
// Ejemplo: window.CONFIG.soldado = { foto: "img/soldado.webp", ancho: 1200, alto: 1600, puntos: { casco: [50, 12], gafas: [52, 18], radio: [60, 28], chaleco: [50, 38], replica: [70, 45], mira: [62, 38], linterna: [78, 47], bocacha: [90, 42], pistola: [62, 55], guantes: [40, 50], ropa: [45, 75], mochila: [85, 88] } };
