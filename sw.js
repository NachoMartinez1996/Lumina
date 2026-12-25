const VERSION_CACHE = '4.296.119';
// Actualizar cuando cambien los JSON de la Biblia o la Tradición.
const VERSION_CACHE_DATA = '2026-12-01.9';
const CACHE_SHELL = `lumina-shell-${VERSION_CACHE}`;
const CACHE_RUNTIME = `lumina-runtime-${VERSION_CACHE}`;
const CACHE_DATA = `lumina-data-${VERSION_CACHE_DATA}`;
const CACHE_TRADUCCIONES = 'lumina-traducciones-v2';
const CACHE_FUENTES = 'lumina-fonts-v1';
// La publicación incorpora los archivos verificados de tools/fonts-manifest.json.
const archivosFuentes = [];
const APP_SHELL = './index.html';

const archivosShellCore = ["./pwa-latest.js?v=1",
  './',
  './index.html',
  './pwa-contact.js?v=3',
  './lumina.css?v=1',
  './style.min.css?v=14',
  './script.js?v=53',
  './estudio.js?v=24',
  './lecturas-liturgicas.json',
  './introducciones-biblicas.json',
  './rosario.html',
  './rosario.css?v=6',
  './rosario.js?v=6'
];

const archivosShellComplementarios = [
  './assets/vendor/fontawesome/css/lumina-icons.css?v=1',
  './assets/vendor/fontawesome/webfonts/lumina-icons-solid.woff2',
  './assets/vendor/fontawesome/webfonts/lumina-icons-brands.woff2',
  './assets/w3c/vcss.gif',
  './assets/w3c/vcss-blue.gif',
  './assets/w3c/html5-badge-h-connectivity-css3-device-graphics-multimedia-performance-semantics-storage.png',
  './Favicon/favicon.ico',
  './Favicon/favicon-32x32.png',
  './Favicon/favicon-16x16.png',
  './Favicon/apple-icon-180x180.png',
  './Favicon/android-icon-192x192.png',
  './Favicon/ms-icon-310x310.png',
  './manifest.json'
];

const archivosShell = [
  ...archivosShellCore,
  ...archivosShellComplementarios
];

const archivosDatos = [
  './Biblia_Catolica_Completa.json',
  './Catena_Aurea_Completa.json',
  './agustin_salmos.json',
  './tradicion/hechos.json'
];

function obtenerPathRecurso(request) {
  const url = new URL(request.url);
  return url.pathname.toLowerCase();
}

function esRutaDatos(path) {
  return (
    path.endsWith('/biblia_catolica_completa.json') ||
    path.endsWith('/catena_aurea_completa.json') ||
    path.endsWith('/agustin_salmos.json') ||
    /\/tradicion\/[^/]+\.json$/.test(path)
  );
}

function esRecursoDatos(request) {
  return esRutaDatos(obtenerPathRecurso(request));
}

function esRecursoShellActualizable(request) {
  const path = obtenerPathRecurso(request);
  return (
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'document' ||
    path.endsWith('/index.html') ||
    path.endsWith('/script.js') ||
    path.endsWith('/script.min.js') ||
    path.endsWith('/lumina.css') ||
    path.endsWith('/style.min.css') ||
    path.endsWith('/lumina-icons.css') ||
    path.endsWith('/manifest.json')
  );
}

function obtenerCacheDestino(request) {
  const path = obtenerPathRecurso(request);

  if (esRutaDatos(path)) {
    return CACHE_DATA;
  }

  if (
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'document' ||
    path.endsWith('/index.html') ||
    path.endsWith('/script.js') ||
    path.endsWith('/script.min.js') ||
    path.endsWith('/firebase-config.js') ||
    path.endsWith('/lumina.css') ||
    path.endsWith('/style.min.css') ||
    path.endsWith('/lumina-icons.css') ||
    path.endsWith('/manifest.json')
  ) {
    return CACHE_SHELL;
  }

  return CACHE_RUNTIME;
}

function esSolicitudHttp(request) {
  const url = new URL(request.url);
  return url.protocol === 'http:' || url.protocol === 'https:';
}

function esRespuestaCacheable(response) {
  return !!response && (response.ok || response.type === 'opaque');
}

async function guardarRespuesta(cacheName, request, response) {
  if (!esRespuestaCacheable(response)) return response;

  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());
  return response;
}

async function obtenerShellOffline() {
  const cache = await caches.open(CACHE_SHELL);
  return (await cache.match(APP_SHELL)) || (await cache.match('./'));
}

async function prepararNuevaVersionDatosLumina() {
  const nombres = await caches.keys();
  const hayVersionAnterior = nombres.some(nombre => nombre.startsWith('lumina-data-') && nombre !== CACHE_DATA);
  if (!hayVersionAnterior) return;
  const cache = await caches.open(CACHE_DATA);
  // Una nueva versión nunca se rellena con textos de la versión anterior.
  // Si falla la descarga, el service worker anterior continúa activo.
  await cache.addAll(archivosDatos.map(ruta => new Request(new URL(ruta, self.location.href), { cache: 'reload' })));
}

function crearRespuestaOfflineFallback() {
  return new Response(
    `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lumina sin conexión</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #fcfaf7;
      color: #231b13;
      font-family: Georgia, serif;
      padding: 24px;
      text-align: center;
    }
    main {
      max-width: 28rem;
      padding: 24px;
      border-radius: 20px;
      border: 1px solid rgba(184, 134, 11, 0.22);
      background: rgba(255, 255, 255, 0.88);
      box-shadow: 0 18px 34px rgba(78, 60, 33, 0.08);
    }
    h1 {
      margin: 0 0 12px;
      color: #b8860b;
      font-size: 1.6rem;
    }
    p {
      margin: 0;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <main>
    <h1>Lumina</h1>
    <p>Esta vez no encontramos una copia local completa para abrir sin internet. Volvé a entrar una vez con conexión para guardar los archivos esenciales en este dispositivo.</p>
  </main>
</body>
</html>`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store'
      }
    }
  );
}

async function prepararFuentesOfflineLumina() {
  if (!archivosFuentes.length) return;
  const cache = await caches.open(CACHE_FUENTES);
  const urls = archivosFuentes.map(ruta => new URL(ruta, self.location.href).href);
  const estados = await Promise.all(urls.map(url => cache.match(url)));
  const faltantes = urls.filter((_, i) => !estados[i]?.ok);
  if (faltantes.length) await cache.addAll(faltantes);
}

self.addEventListener('install', evento => {
  evento.waitUntil(
    caches.open(CACHE_SHELL)
      .then(async cache => {
        await cache.addAll(archivosShellCore.map(ruta => new Request(new URL(ruta, self.location.href), { cache: 'reload' })));
        const portada = await cache.match(APP_SHELL);
        if (!portada || !(await portada.text()).includes('Versión '+VERSION_CACHE)) throw new Error('Publicación todavía incompleta');
        await Promise.allSettled(
          archivosShellComplementarios.map(recurso => cache.add(recurso))
        );
      })
      .then(() => prepararNuevaVersionDatosLumina())
      .then(() => prepararFuentesOfflineLumina())
  );
});

self.addEventListener('message', evento => {
  if (evento.data && evento.data.type === 'SKIP_WAITING') {
    evento.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('activate', evento => {
  evento.waitUntil(
    caches.keys()
      .then(async nombres => {
        await Promise.all(nombres.map(nombre => {
          const esCacheLumina = nombre.startsWith('lumina-');
          const esCacheActual = nombre === CACHE_SHELL || nombre === CACHE_RUNTIME || nombre === CACHE_DATA || nombre === CACHE_TRADUCCIONES || nombre === CACHE_FUENTES;
          if (esCacheLumina && !esCacheActual) {
            return caches.delete(nombre);
          }
          return Promise.resolve(false);
        }));
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', evento => {if(new URL(evento.request.url).pathname===new URL("pwa-release.json",self.registration.scope).pathname)return;
  const { request } = evento;

  if (request.method !== 'GET' || !esSolicitudHttp(request)) {
    return;
  }

  const urlSolicitud = new URL(request.url);
  if (urlSolicitud.origin !== self.location.origin
      && !['script', 'style', 'font', 'image'].includes(request.destination)) return;

  if (request.mode === 'navigate') {
    evento.respondWith((async () => {
      const url = new URL(request.url);
      const esPortada = url.origin === self.location.origin
        && (url.pathname === new URL('./', self.location.href).pathname
          || url.pathname === new URL(APP_SHELL, self.location.href).pathname);
      if (esPortada) {
        const portada = await obtenerShellOffline();
        if (portada) return portada;
      }
      const claveCache = esPortada ? APP_SHELL : request;
      try {
        const respuestaRed = await fetch(request);
        if (respuestaRed.ok) {
          try {
            await guardarRespuesta(CACHE_SHELL, claveCache, respuestaRed);
          } catch (error) {
            console.warn('Lumina no pudo guardar la navegación:', error);
          }
          return respuestaRed;
        }
        if (esPortada && respuestaRed.status >= 500) {
          return (await obtenerShellOffline()) || respuestaRed;
        }
        return respuestaRed;
      } catch (error) {
        const respuestaCache = esPortada
          ? await obtenerShellOffline()
          : await caches.match(request, { ignoreSearch: true });
        return respuestaCache || crearRespuestaOfflineFallback();
      }
    })());
    return;
  }

  if (request.headers.has('range')) {
    return;
  }

  evento.respondWith((async () => {
    if (urlSolicitud.origin === self.location.origin && /\/traducciones\/(?:pddpt\/)?(Matt|Mark|Luke|John)\.json$/.test(urlSolicitud.pathname)) {
      const cache = await caches.open(CACHE_TRADUCCIONES);
      // Clave estable para las consultas con y sin parámetros de versión.
      const clave = new URL(urlSolicitud.pathname, urlSolicitud.origin).href;
      const guardada = await cache.match(clave);
      if (guardada && request.cache !== 'reload') return guardada;
      const respuesta = await fetch(request);
      try { await guardarRespuesta(CACHE_TRADUCCIONES, clave, respuesta); } catch (error) { console.warn(error); }
      return respuesta;
    }
    if (urlSolicitud.origin === self.location.origin &&
        urlSolicitud.pathname.startsWith(new URL('./assets/vendor/fonts/v1/files/', self.location.href).pathname)) {
      const cacheFuentes = await caches.open(CACHE_FUENTES);
      const guardada = await cacheFuentes.match(request, { ignoreSearch: true });
      if (guardada?.ok) return guardada;
      const respuesta = await fetch(request);
      try { await guardarRespuesta(CACHE_FUENTES, request, respuesta); } catch (error) { console.warn(error); }
      return respuesta;
    }
    if (esRecursoDatos(request)) {
      const cacheDatos = await caches.open(CACHE_DATA);
      const respuestaCache = await cacheDatos.match(request, { ignoreSearch: true });
      if (respuestaCache) return respuestaCache;

      const respuestaRed = await fetch(request);
      try {
        await guardarRespuesta(CACHE_DATA, request, respuestaRed);
      } catch (error) {
        console.warn('Lumina: no se pudo guardar el recurso de biblioteca:', error);
      }
      return respuestaRed;
    }

    if (esRecursoShellActualizable(request)) {
      const cache = await caches.open(CACHE_SHELL);
      const recurso = await cache.match(request);
      if (recurso) return recurso;
      try {
        const respuestaRed = await fetch(request);
        await guardarRespuesta(obtenerCacheDestino(request), request, respuestaRed.clone());
        return respuestaRed;
      } catch (error) {
        const respuestaCache = await cache.match(request);
        return respuestaCache || Response.error();
      }
    }

    const respuestaCache = await caches.match(request, { ignoreSearch: true });
    if (respuestaCache) {
      return respuestaCache;
    }

    const respuestaRed = await fetch(request);
    await guardarRespuesta(CACHE_RUNTIME, request, respuestaRed.clone());
    return respuestaRed;
  })().catch(async () => {
    const cache = esRecursoDatos(request) ? await caches.open(CACHE_DATA) : caches;
    const respuestaCache = await cache.match(request, { ignoreSearch: true });
    return respuestaCache || Response.error();
  }));
});

// Actualizar estos datos en cada publicación.
self.addEventListener('message',event=>{if(event.data?.type==='PWA_GET_RELEASE_NOTES'&&event.ports[0])event.ports[0].postMessage({"type":"PWA_RELEASE_NOTES","version":"4.296.119","notes":"El historial opcional del Santo Rosario se puede borrar para volver a cero el contador, con confirmación y sin eliminar la oración pendiente, las intenciones, las voces ni otros perfiles.","previous_notes":"El Rosario permite elegir y conservar una voz independiente para español, inglés y latín. Se muestran las voces disponibles del dispositivo y, si falta una latina, se ofrece la italiana como aproximación explícita.","history":[["4.296.100","Agregamos Contacto y sugerencias para enviar ideas, consultas o informes de errores con el nombre y la versión de la aplicación."],["4.296.101","La búsqueda comprueba la última publicación, permite saltar versiones intermedias y muestra las novedades acumuladas disponibles antes de instalar. Se conservan los datos."],["4.296.102","El indicador de preparación sin conexión comprueba los archivos de la versión activa, sin confundirlos con cachés anteriores; conserva el detalle de biblioteca y traducciones."],["4.296.106","Se corrigió la referencia de estudio.js en la portada para que coincida con la caché del service worker y evitar fallos en la optimización de producción."],["4.296.107","Rediseñamos Contacto y sugerencias con la identidad visual de Lumina en ambos temas y trasladamos su acceso al menú de la pluma para recuperar el espacio del pie de página."],["4.296.108","Corregimos la comprobación de archivos offline para reconocer la versión actual del formulario de contacto y evitar que la verificación de caché bloquee la publicación. El contacto renovado se conserva."],["4.296.109","El buscador del encabezado y del panel de búsqueda reconoce ahora citas bíblicas y abre el mismo lector de pasajes de la portada, sin perder la búsqueda de conceptos ni el acceso offline."],["4.296.110","Actualizamos Sobre Lumina, la bienvenida, la guía práctica, Modos y Oración, el glosario y Estudio bíblico: citas desde el buscador común, calendarios litúrgicos, introducciones, acceso directo a herramientas, contacto, actualización y respaldos. Aclaramos los límites del modo sin conexión y el alcance de la biblioteca."],["4.296.111","Incorporamos el Santo Rosario en español, inglés y latín: veinte misterios a elección, peticiones por misterio, Biblia propia y comentarios de la Catena Aurea, jaculatorias de Fátima y vocacional independientes, Ángelus o Regina Caeli al final, letanías opcionales, voz y progreso local sin conexión."],["4.296.112","El Santo Rosario permite desplegar pasajes completos de la Biblia y optar por conservar o no un historial local de oración. Sus misterios, tres idiomas, jaculatorias, Ángelus o Regina Caeli y comentarios de la Tradición funcionan sin conexión cuando la biblioteca está preparada."],["4.296.113","El Santo Rosario trilingüe queda integrado en la caché de Lumina sin alterar el núcleo offline: veinte misterios, pasajes completos, meditación patrística, Ángelus o Regina Caeli, jaculatorias configurables y progreso local."],["4.296.114","El Santo Rosario incorpora la referencia bíblica Sal 70 (69), 2 y la modalidad acompañada: Padrenuestro, Avemaría y Gloria diferenciados en dos partes, en español, inglés y latín."],["4.296.115","El Santo Rosario respeta el modo claro, oscuro o del sistema seleccionado en Lumina, incluso al abrirlo directamente o volver a una pestaña ya abierta. No se cambia la configuración del perfil."],["4.296.116","El Rosario permite elegir y conservar una voz independiente para español, inglés y latín. Se muestran las voces disponibles del dispositivo y, si falta una latina, se ofrece la italiana como aproximación explícita."],["4.296.117","En Modos y Oración, el Santo Rosario y la Lectio Divina aparecen antes de Estudio bíblico; la descripción del Rosario aclara que se pueden elegir los misterios, rezar en tres idiomas y hacerlo solo o acompañado."],["4.296.118","Santo Rosario integrado en bienvenida, guía, Sobre Lumina, ajustes, manifiesto y acceso directo de la aplicación. Preparación offline comprobable, progreso e historial locales por perfil y corrección de referencias bíblicas para distinguir los Evangelios de las cartas."],["4.296.119","El historial opcional del Santo Rosario se puede borrar para volver a cero el contador, con confirmación y sin eliminar la oración pendiente, las intenciones, las voces ni otros perfiles."]]});});

self.addEventListener('message',event=>{if(event.data?.type==='LUMINA_OFFLINE_CACHES'&&event.ports[0])event.ports[0].postMessage({version:VERSION_CACHE,shell:CACHE_SHELL,runtime:CACHE_RUNTIME,data:CACHE_DATA,fonts:CACHE_FUENTES});});
