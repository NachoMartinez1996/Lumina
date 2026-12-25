# Hoja de ruta PWA — Lumina

## 13/12/2026
- [x] Guía común, comprobación estática y versión visible corregida.
- [x] Evidencia de código: Respaldo por categorías, sesión y sincronización existentes; pruebas de navegador/emulador existentes. Verificar restauración y conflictos en dispositivos reales.
- [ ] Confirmar resultado de CI y pruebas reales (offline, actualización pospuesta, accesibilidad móvil, copia/restauración).
- [ ] Revisar continuidad de borradores y feedback de errores según cada flujo; no reemplazar módulos propios sin pruebas.
- [ ] Registrar evidencia de cada tarea antes de marcarla verificada.

## 22/12/2026
- [x] CI de 4.296.108: comprobación de caché activa coherente, restauración por categorías, separación de perfiles y publicación correctas.
- [x] CI de 4.296.109: buscador unificado de citas y conceptos, rangos discontinuos, errores de cita, panel y reapertura offline verificados en Chromium; publicación correcta.
- [ ] Verificar en dispositivos físicos Android/iOS y escritorio la instalación, accesibilidad y actualización pospuesta; CI no sustituye estas pruebas.
- [ ] Mantener la ayuda editorial alineada con cada nueva función sin forzar una nueva bienvenida a usuarios existentes.

## Santo Rosario integrado (4.296.118)
- Manifest (descripción y acceso directo), bienvenida, guía, Sobre Lumina, compartir y explicación de las preferencias.
- Rosario HTML/CSS/JS forman parte de la caché esencial; comprobación adicional de los JSON utilizados para las lecturas opcionales.
- La intención, oración pendiente e historial se guardan por perfil en el dispositivo, no se sincronizan ni integran en los respaldos generales. Los datos anteriores permanecen en el modo local y se pueden copiar voluntariamente al perfil activo si no hay datos allí.
- Las referencias de la Biblia usan el nombre exacto de cada libro; evita mezclar el Evangelio de Juan con sus cartas.
- Pruebas: control PWA, lectura de Caná sin red, progreso, perfiles ficticios y recuperación voluntaria.
