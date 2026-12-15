// ===================================================================
//  CONFIGURACIÓN DEL CATÁLOGO  (lo único que normalmente tocarás)
// ===================================================================
window.CONFIG = {
  nombreWeb: "Review Airsoft",
  lema: "Todas las réplicas, accesorios y equipo con sus reviews en vídeo",
  canal: { nombre: "Aprende Airsoft", youtube: "https://www.youtube.com/@AprendeAirsoft" },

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
