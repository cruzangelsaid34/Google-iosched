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
