# Hoja de ruta PWA — Lumina

## Revisión PWA del 13/12/2026 · 4.296.101

- [x] Se validan las ocho categorías antes de importar y se confirma el reemplazo. IndexedDB guarda el lote antes de modificar la memoria y la cola de sincronización. Los borradores de notas y Lectio se separan por perfil. Se precarga el QR.
- [x] Pruebas locales con datos ficticios. Fusión, reemplazo y fallo de almacenamiento simulado, perfiles, cuatro ediciones sin conexión, Tradición, sincronización, borrados y transacciones en el emulador.
- [x] Guía común v1.1, versión visible, caché y novedades comprobadas. En Chromium se probaron los tres temas, la copia de enlace e invitación, los enlaces de contacto sin envío, teclado y foco del diálogo, reapertura sin red y actualización fallida y pospuesta.
- [ ] Instalar en Android e iOS y validar orientación, zoom, lector de pantalla, compartir y apertura de canales externos. Probar dos dispositivos con una cuenta de ensayo. La alternativa con almacenamiento local intenta revertir un error y carece de la atomicidad de IndexedDB.

Los resultados corresponden a la rama de trabajo. La revisión no modifica las reglas ni los datos de producción.

## Antecedentes del 13/12/2026
- [x] Guía común, comprobación estática y versión visible corregida.
- [x] Evidencia de código: Respaldo por categorías, sesión y sincronización existentes; pruebas de navegador/emulador existentes. Verificar restauración y conflictos en dispositivos reales.
