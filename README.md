# Google I/O 2026 · iosched web

Versión web instalable (PWA) de la app iosched de Google I/O, en un solo archivo: `index.html`.

![Schedule](docs/schedule.png)

## Publicar en GitHub Pages
1. Sube **todos** los archivos de este repo a la raíz.
2. Settings → Pages → Branch `main` / root.

## Tiempo real
Por defecto lee `live.json` (agenda) y `anuncios.json` (avisos) del propio sitio cada 10 s: edita y sube esos archivos a GitHub y la app se actualiza sola, sin recargar.

Edita `window.IOSCHED_LIVE` al final de `index.html`:
- `data`: URL JSON con `s, sp, rooms, cl, ag, tags, map, cfg, ann` (se mezcla por `id`)
- `ann`: URL JSON con anuncios `[{id,title,message,ts,color}]`
- `fs`: ID de proyecto Firestore (colección `fsColl`)
- `every`: ms entre consultas

Sin fuentes, el reloj, el estado LIVE y la sincronización entre pestañas funcionan igual.

## Inicio de sesión con Google
Usa Google Identity Services con el client ID de `index.html` (`const GID`).
En Google Cloud Console → Credenciales → tu cliente OAuth, agrega en "Orígenes autorizados de JavaScript"
`https://eofjsdev.github.io` (sin ruta ni `/` final). No funciona con `file://`.

## App instalable (PWA)
Incluye `manifest.webmanifest`, `sw.js` (funciona sin conexión) e iconos. Se instala desde Chrome/Edge
(menú → Instalar app, o el botón "Instalar app" en Configuración). En iPhone: Compartir → Agregar a inicio.
Requiere HTTPS (GitHub Pages lo da).

## Navegador integrado y enlaces bloqueados
Muchos sitios (Google, YouTube, X…) prohíben abrirse dentro de un iframe; eso no se puede evitar solo desde el navegador.
Soluciones incluidas:
- Botones **Abrir ↗** y **↗** abren cualquier enlace en una pestaña nueva.
- **Proxy opcional (🛡)**: despliega `worker.js` en Cloudflare Workers (gratis: dash.cloudflare.com → Workers → Create → pega el código → Deploy),
  y pon la URL en `window.IOSCHED_LIVE` al final de `index.html`: `proxy:'https://TU-WORKER.workers.dev/?u='`.
  Aparece el botón 🛡 en el navegador para activarlo/desactivarlo. Algunas páginas con login o mucho JavaScript pueden no funcionar bien por proxy.
  Aviso: el worker es público; no lo uses para contenido sensible ni inicies sesión en sitios a través de él.

## Créditos y licencia
Basado en [Google I/O iosched](https://github.com/google/iosched), licenciado bajo Apache License 2.0
(ver `LICENSE`). Este proyecto no está afiliado a Google.
