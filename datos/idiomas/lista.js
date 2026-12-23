// ===================================================================
//  IDIOMAS DE LA WEB
//  Español en "/", los demás en su carpeta (/en/, /fr/…). Añadir uno = una línea aquí + datos/idiomas/<código>.js
//  (y guias-<código>.js para las guías). «node herramientas/idiomas.js» dice qué textos le faltan.
//  Se carga en todas las páginas y antes que el resto: no poner aquí nada pesado.
// ===================================================================
(function (raiz) {
  // [código (carpeta y <html lang>), nombre, formato de fechas y números, frase para sugerirlo a quien lo habla]
  raiz.IDIOMAS_LISTA = [
    ["es", "Español", "es-ES", "Ver esta página en español"],
    ["en", "English", "en-GB", "View this page in English"],
    ["fr", "Français", "fr-FR", "Voir cette page en français"],
    ["de", "Deutsch", "de-DE", "Diese Seite auf Deutsch ansehen"],
    ["it", "Italiano", "it-IT", "Vedi questa pagina in italiano"],
    ["pt", "Português", "pt-PT", "Ver esta página em português"],
    ["pl", "Polski", "pl-PL", "Zobacz tę stronę po polsku"]
  ];
  // País → idiomas que se hablan allí, el principal primero. Si la web no tiene ninguno, sale en inglés.
  // Los nombres de los países no se traducen a mano: los pone el navegador en el idioma de la página.
  raiz.PAISES = {
    es: "es", pt: "pt", fr: "fr", it: "it", de: "de", at: "de", ch: "de fr it", be: "nl fr de", lu: "fr de", nl: "nl", ie: "en", gb: "en", pl: "pl", cz: "cs", sk: "sk", hu: "hu", ro: "ro", bg: "bg", gr: "el", cy: "el en", hr: "hr", si: "sl", rs: "sr",
    ba: "bs", me: "sr", mk: "mk", al: "sq", xk: "sq", dk: "da", se: "sv", no: "no", fi: "fi", is: "is", ee: "et", lv: "lv", lt: "lt", ua: "uk", md: "ro", mt: "en", ad: "es fr", mc: "fr", sm: "it", li: "de", tr: "tr", ge: "ka", am: "hy",
    us: "en es", ca: "en fr", mx: "es", br: "pt", ar: "es", cl: "es", co: "es", pe: "es", uy: "es", py: "es", bo: "es", ec: "es", ve: "es", cr: "es", pa: "es", gt: "es", sv: "es", hn: "es", ni: "es", do: "es", cu: "es", pr: "es en",
    au: "en", nz: "en", za: "en", jp: "ja", kr: "ko", tw: "zh", hk: "zh en", ph: "en", th: "th", my: "ms en", sg: "en", id: "id", vn: "vi", in: "en", ae: "ar en", il: "he", ma: "ar fr", tn: "ar fr"
  };
  raiz.IDIOMAS = raiz.IDIOMAS || {};

  // F`Hola ${x}` guarda la frase con huecos («Hola {0}») para poder buscar su traducción.
  const F = (s, ...v) => ({ k: s.reduce((a, x, i) => a + "{" + (i - 1) + "}" + x), v });
  // Traductor(idioma, datos) → L("español", "inglés"): los demás idiomas se buscan por la frase inglesa; si falta, sale en inglés.
  raiz.Traductor = function (idioma, datos) {
    const t = (datos || {}).t || {};
    const L = idioma === "es" ? (es) => es : (es, en) => {
      const k = en && en.k != null ? en.k : en, v = en && en.k != null ? en.v : [];
      let x = k;
      if (idioma !== "en" && k) { if (t[k] != null) x = t[k]; else if (raiz.FALTAN) raiz.FALTAN.add(k); } // FALTAN: solo lo crea herramientas/idiomas.js
      return v.length ? x.replace(/\{(\d)\}/g, (_, i) => v[i]) : x;
    };
    return { L, F };
  };
})(typeof window !== "undefined" ? window : globalThis);
