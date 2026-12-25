# Novedades de actualizaciones PWA

Actualizar las notas de PWA_RELEASE_NOTES, VERSION_CACHE, la versión de portada, la versión que adjunta Contacto y sugerencias y pwa-release.json en cada publicación. Si cambian las referencias de scripts o estilos, mantener sincronizadas la portada, la página del Santo Rosario, las listas de disponibilidad offline y el service worker.

PWALatest consulta con conexión la última versión publicada y verifica que el worker preparado coincida. La interfaz pide las notas al worker mediante MessageChannel y muestra las novedades acumuladas disponibles desde la versión instalada. La activación requiere consentimiento; no hay que limpiar la caché ni borrar datos personales para actualizar. La primera migración desde versiones antiguas requiere cargar la interfaz nueva.

No es necesario cambiar VERSION_CACHE_DATA si no cambian los textos de la biblioteca. Mantener el control estático y las pruebas de navegador antes de publicar.
