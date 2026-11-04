# Google I/O 2026 · iosched web

Port web de la app iosched (Google I/O 2026). Un solo archivo: `index.html`.

## Publicar en GitHub Pages
1. Sube estos archivos a un repo.
2. Settings → Pages → Branch `main` / root.

## Tiempo real
Edita `window.IOSCHED_LIVE` al final de `index.html`:
- `data`: URL JSON con `s, sp, rooms, cl, ag, tags, map, cfg, ann` (se mezcla por `id`)
- `ann`: URL JSON con anuncios `[{id,title,message,ts,color}]`
- `fs`: ID de proyecto Firestore (colección `fsColl`)
- `every`: ms entre consultas

Sin fuentes, el reloj, el estado LIVE y la sincronización entre pestañas funcionan igual.

## Inicio de sesión con Google
Usa Google Identity Services con el client ID configurado en `index.html` (`const GID`).
En Google Cloud Console → Credenciales → tu cliente OAuth, agrega en "Orígenes autorizados de JavaScript"
la URL de tu sitio (p. ej. `https://TU_USUARIO.github.io`). No funciona abriendo el archivo con `file://`.
