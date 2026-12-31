# Catálogo Airsoft

Web catálogo (con estética iOS) de réplicas, piezas y equipo de airsoft con reviews en vídeo, opiniones con estrellas,
dónde comprar (con códigos de descuento) y compatibilidades. Cualquiera puede añadir cosas **sin registrarse**
y tú decides qué se publica marcando una casilla en una Hoja de Google.

## Cómo está hecha (resumen)
- **Web estática** que se genera con `node generar.js`: una página real por producto, categoría, combinación
  categoría + sistema («mejores pistolas GBB»), marca y compatibilidad. Cada página lleva título y descripción
  pensados para Google, datos estructurados (producto, valoraciones, migas, preguntas frecuentes, vídeo),
  `sitemap.xml`, `robots.txt` y `llms.txt` (para que ChatGPT, Claude, Perplexity… la entiendan y la citen).
- **Base de datos = Hoja de Google** con un pequeño script (`apps-script/Codigo.gs`). Los envíos entran sin aprobar;
  marcas la casilla `aprobado` y aparece en la web.
- **Alojamiento gratis en Cloudflare Pages**, conectado a GitHub: cada cambio se publica solo.

## Paso 1 · Publicar la web en Cloudflare Pages (una vez, 5 min)
1. Entra en dash.cloudflare.com → **Workers y Pages** → **Crear** → pestaña **Pages** → **Conectar a Git**.
2. Elige el repositorio `catalogo-airsoft` y la rama `main`.
3. Configuración de compilación:
   - Framework: **Ninguno**
   - Comando de compilación: `node generar.js`
   - Directorio de salida: `sitio`
   - Directorio raíz: déjalo vacío
4. Nombre del proyecto: `catalogo-airsoft` (la web quedará en `https://catalogo-airsoft.pages.dev`).
   Si eliges otro nombre o conectas un dominio propio, cambia `urlSitio` en `config.js`.

## Paso 2 · Activar los envíos sin registro (una vez, 5 min)
1. Crea una Hoja de Google nueva (llámala «Catálogo Airsoft»).
2. Menú **Extensiones → Apps Script**. Borra lo que haya y pega todo `apps-script/Codigo.gs`. Guarda.
3. Arriba elige la función **configurar** y pulsa ▶ Ejecutar. Acepta los permisos (es tu propia cuenta).
   Se crean las pestañas productos, reviews, opiniones, tiendas y compatibilidades.
4. **Implementar → Nueva implementación → Tipo: Aplicación web**.
   Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier usuario**. Implementar y copia la URL (`https://script.google.com/macros/s/…/exec`).
5. Pega esa URL en `config.js` → `urlHoja` (o pásasela a Claude y lo hace él).

## Paso 3 (opcional) · Que Google vea lo nuevo
En Cloudflare Pages → tu proyecto → Configuración → Compilaciones → **Deploy hooks** → crea uno, pega su URL en
`URL_DEPLOY_HOOK` del script y ejecuta una vez **programarRegeneracion**. La web se regenerará cada 12 h con lo aprobado.

Después, da de alta la web en **Google Search Console** y envía `https://TU-WEB/sitemap.xml`.

## Para la IA (GEO)
- `llms.txt` y `llms-full.txt`: resumen y catálogo completo en texto para ChatGPT, Claude, Perplexity, Gemini…
- Cada ficha tiene su versión en Markdown (`/p/ID/index.md`), enlazada desde la página.
- `api/catalogo.json`: todos los datos abiertos.
- `robots.txt` deja pasar a todos los buscadores y bots de IA.

## Día a día
- **Aprobar:** abre la Hoja, marca la casilla `aprobado`. Te llega un correo cuando hay envíos nuevos (máx. 1 cada 30 min).
- **Spam:** borra la fila (si dejó su correo, también se borra).
- **Aviso por correo:** si alguien deja su correo al enviar una review u opinión, recibe un aviso unos 10 minutos después de que marques `aprobado`. Los correos están en la pestaña **avisos**, que no sale en la web, y se borran solos (30 días tras avisar, 180 si no se publica). El campo aparece en la web cuando el script nuevo está pegado, `configurar` ejecutado y la nueva versión implementada. No compartas la Hoja con enlace público.
- **Traducciones:** unos 10 minutos después de aprobar, el script traduce opiniones, arreglos, notas de builds y de compatibilidades y descripciones de productos con el traductor de Google (gratis, 5.000 al día; una opinión gasta 7). Salen con «Traducido automáticamente» y un botón para ver el original, que no se modifica. Están en la pestaña **traducciones**: si corriges una celda, se queda tu versión; si la vacías, se vuelve a traducir. Idioma nuevo en la web: añádelo también a `IDIOMAS_TR` en `Codigo.gs`.
- **Tus reviews:** pega el enlace en la ficha del producto como cualquiera (y apruébalo), o añádelo en `datos/catalogo.js` → `reviews`.
- **Reviews de otros creadores (con su permiso):** `datos/catalogo.js` → `CREADORES`: un bloque por canal con su enlace y sus vídeos. Si falta la ficha del producto, se añade en `FILAS` y su traducción en `datos/ingles.js` y `datos/idiomas/<xx>.js`. Solo reviews de producto; si un creador pide quitar un vídeo, se borra su línea.
- **Tienda patrocinada en todas las fichas:** `config.js` → `tiendasGlobales`.
- **Ver la web en tu PC sin publicar:** `node generar.js --vista` y abre `vista-previa.html`.

## Votos
- **¿Te gusta? Sí / No** (cada ficha) y **Votación de la semana** (portada): sin registro, uno por navegador y sin aprobación. Se guardan en la pestaña **votos** de la Hoja, igual que los de las comparativas; los Sí / No llevan la clave `me-gusta-vs-no-me-gusta-vs-ID`.
- Las parejas de la semana están en `config.js` → `votaciones`. Cambia sola cada lunes, aunque no se publique nada: la portada lleva todas las parejas y el navegador enseña la que toca.

## Inglés y español
- Español en `/`, inglés en `/en/` (mismas rutas). Cada página enlaza su versión en el otro idioma (botón ES/EN arriba, `hreflang` y sitemap con alternativas).
- **¿Merece la pena? (lo que se dice en internet):** los resúmenes con fuentes están en `datos/opiniones-web.js`. Para añadir otra réplica copia una entrada, cambia el id y escribe solo lo que digan las fuentes enlazadas. No cuentan como votos ni estrellas. La opinión de Aprende Airsoft va en el campo `aa`.
- **Guías:** están en `datos/guias.js` (solo en español). Al añadir una sale sola en `/guias/`, el sitemap y llms.txt.
- **Páginas de compatibilidad (`/compatibilidades/`):** textos, tablas y fuentes en los 7 idiomas en `datos/compat-paginas.js`; cada una necesita su línea en `COMPAT_TEMAS` (`nucleo.js`), que decide qué fichas la enlazan. `node generar.js` se para si una fila o pregunta tiene menos de 2 webs. Al final de `datos/compatibles-web.js`, `COMPATIBLES_PIEZAS` guarda piezas por réplica con las direcciones abreviadas.
- **Listas «Piezas compatibles con…» (`/compatibilidades/piezas-…/`):** se montan solas desde `datos/compat-listas.js` (tipos, nombres y textos en los 7 idiomas, y una línea por pieza con las páginas donde sale). Las piezas que están en el catálogo van como `@id` y sus webs están en `COMPATIBLES_FICHAS` (`datos/compatibles-web.js`), junto con las réplicas concretas donde encajan. Página nueva: su nombre en `nombres` y su línea en `COMPAT_TEMAS`. `compat-listas.js` solo se usa al generar: no se manda al navegador.
- **Compatibilidades confirmadas en 2 webs:** están en `datos/compatibles-web.js`. Cada pieza de `si` necesita enlaces de dos webs distintas que nombren esa réplica; si falta una, `node generar.js` se para. En `no` va lo que no encaja. «Comprobado» sigue siendo solo lo que habéis probado vosotros.
- Las traducciones del catálogo base están en `datos/ingles.js`. Si añades un producto a `datos/catalogo.js`, pon su traducción ahí (si no, en inglés sale el texto en español).

### Más idiomas
- Español en `/`; el resto en su carpeta: `/en/`, `/fr/`, `/de/`, `/it/`, `/pt/`, `/pl/`. La lista y los países están en `datos/idiomas/lista.js`.
- Los textos se escriben `L("español", "inglés")`; si llevan variables, ``L(`… ${x}`, F`… ${x}`)`` con la F delante del inglés. Los demás idiomas buscan la frase inglesa en `datos/idiomas/<xx>.js`; si falta, sale en inglés.
- Una frase inglesa con dos significados (p. ej. «Stock») necesita dos textos distintos, porque es la clave de la traducción.
- `node herramientas/idiomas.js` dice cuántas frases, fichas y guías faltan por idioma; con `fr` detrás, la lista.
- Guías y normas: `datos/idiomas/guias-<xx>.js` y `normas-<xx>.js`. Mientras no exista el archivo, esas páginas no salen en ese idioma.
- Las fichas de tienda sin contenido propio solo tienen página en español. En los demás idiomas las pinta el `404.html` de su carpeta, para no pasar del límite de 20.000 archivos de Cloudflare. En español pasa lo mismo solo con las fichas vacías de «Otros accesorios», «Piezas internas», «Hop-up y cañones internos», «Miras y ópticas» y otras de consumibles y equipo (`CATS_SIN_PAGINA` en `generar.js`), y las marcas sin contenido tampoco tienen página en los demás idiomas.
- Las comparativas fijas (`/vs/`) no salen de fichas que solo tienen vídeos de creadores: serían miles. Para esas está el comparador normal.
- Idioma nuevo: una línea en `lista.js`, su código en los países que lo hablan y su archivo de textos.

## Dominio propio (reviewairsoft.com)
1. Cloudflare → Workers & Pages → tu proyecto → Custom domains → Set up a custom domain → `reviewairsoft.com` (y si quieres también `www.reviewairsoft.com`).
2. Si el dominio ya está en Cloudflare, los DNS se crean solos. Si no, Cloudflare te dice qué registro CNAME poner en tu registrador.
3. `urlSitio` en `config.js` ya apunta a `https://reviewairsoft.com`.
4. Da de alta el dominio en Google Search Console y envía `https://reviewairsoft.com/sitemap.xml`.

## Builds de la comunidad
- Cada réplica tiene la sección «Builds de la comunidad»: nombre, rol, piezas elegidas del catálogo, FPS/julios, foto o vídeo y nota.
- Entran en la pestaña **builds** de la Hoja con «aprobado» sin marcar. La columna `piezas` son ids del catálogo separados por comas; el `id` lo pone el script (si metes una build a mano puedes dejarlo vacío).
- Los «Me sirvió» van a la pestaña **utiles** sin aprobación (uno por navegador) y ordenan las builds.
- «Piezas que más funcionan» se calcula solo con las builds aprobadas y además suma esas piezas a «Compatible con» en las dos fichas.

## Catálogo de AirsoftZone (colaboración, código AIRSOFTSP)
Las fichas de AirsoftZone están en `datos/airsoftzone.js` (no se edita a mano). Para actualizarlas (precios, novedades):
1. Saca las direcciones de producto del sitemap: `https://www.airsoftzone.com/en/sitemap.xml` (apunta a un .xml.gz; quédate con las que llevan `/en/p/`) y guárdalas en `urls.txt`.
2. `python3 herramientas/airsoftzone_descargar.py urls.txt azone.jsonl` (unos 30 min; se puede cortar y relanzar, sigue donde iba).
3. `node herramientas/airsoftzone.js azone.jsonl` → reescribe `datos/airsoftzone.js`.

Cada ficha lleva «Dónde encontrarlo: AirsoftZone (precio) · código AIRSOFTSP», foto de la tienda y la ficha técnica. La descripción se escribe sola con esos datos. Si un producto ya existía en el catálogo (misma marca y modelo), solo se le suma la tienda. Quedan fuera armas de balines, fogueo y defensa. Las fichas de AirsoftZone sin reviews no generan copia `.md` para no pasar de 20.000 archivos en Cloudflare.

## Qué se enseña a Google
En diciembre de 2026 Google leyó y descartó unas 950 páginas por tener poco contenido propio. Por eso:
- Una **marca** solo sale en Google si tiene 5 fichas con contenido o más (`MIN_MARCA` en `nucleo.js`).
- Una **comparativa** solo tiene página propia si está escrita en `datos/comparativas.js` (español e inglés, con respuesta corta, cuándo elegir cada una, diferencias y fuentes). Las demás parejas se ven en `/comparar/?ids=a,b`. Si se quita una de ese archivo, añadir su clave a `datos/comparativas-antiguas.js`.
- Una **ficha** solo sale si tiene texto propio: resumen de foros (`datos/opiniones-web.js`), opiniones, arreglos o builds. En español e inglés también valen 3 compatibilidades con fuente o 3 vídeos. En cuanto gana el texto, vuelve sola al sitemap en la siguiente publicación.
- Los enlaces a fichas sin archivo propio llevan `nofollow`: para Google son direcciones que no existen.
- El resto sigue en la web igual, con `noindex`, y entra solo en Google cuando gana contenido.
- Las comparativas antiguas de `datos/comparativas-antiguas.js` redirigen al comparador (`_redirects`, máximo 2.000 líneas).
- Antes de añadir páginas en masa, mirar en Search Console si Google está guardando las que ya hay.

## Palabras que busca la gente
Los títulos usan las palabras del autocompletado de Google (28-dic-2026): «pistola airsoft de gas», «electric airsoft rifle»…
Están en `BUSCA` y `BUSCA_OTRAS` (`nucleo.js`), con los 7 idiomas. Las fichas llevan «airsoft» detrás del modelo porque así se buscan.
