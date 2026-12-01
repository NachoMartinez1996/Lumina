# Pruebas aisladas de Firebase de Lumina

Estas reglas son una **propuesta**, no una copia de las reglas vigentes de producción.
No se publican ni se ejecuta `firebase deploy`. El workflow utiliza el proyecto ficticio
`demo-lumina` y el emulador local. No requiere una cuenta Google ni credenciales de producción.

Antes de considerar publicar reglas, cotejar las reglas actualmente instaladas en
Firebase Console y las rutas/datos reales utilizados por versiones anteriores.
La expiración de lectura no elimina físicamente documentos: la limpieza de documentos
vencidos y fragmentos huérfanos necesita una política TTL o un proceso administrativo.
El emulador prueba autorización de Firestore, no el flujo OAuth de Google.
