# 11 · Cargar los scripts de terceros después

Analytics, píxeles de anuncios, chat de soporte, mapas, vídeos embebidos, widgets de reseñas… Cada uno añade JavaScript que **bloquea el hilo principal** y retrasa que tu página responda. Muchas veces pesan más que tu propia app.

## Estrategia
1. **Haz inventario**: DevTools → Network → filtra por dominio. ¿Cuántos son? ¿Siguen haciendo falta?
2. **Elimina** los que nadie usa.
3. **`defer`** o **`async`** en todos los `<script>` (nunca scripts bloqueantes en el `<head>`).
4. Lo no esencial (chat, encuestas, píxeles), **cárgalo después**: cuando la página esté inactiva o cuando el usuario interactúe.
5. Widgets pesados (YouTube, mapas, chat) → **fachada**: muestra una imagen/botón y carga el widget real al hacer clic.
6. `preconnect` a los dominios de terceros que sí necesitas pronto.

## `async` vs. `defer`
| | Descarga | Ejecuta | Orden |
|--|---------|---------|-------|
| normal | bloquea el HTML | inmediatamente | sí |
| `async` | en paralelo | en cuanto llega | ❌ no |
| `defer` | en paralelo | al terminar el HTML | ✅ sí |

## Archivos
- [`ejemplos.html`](ejemplos.html) — `defer`, `async`, `preconnect` y fachada de YouTube.
- [`cargar-despues.js`](cargar-despues.js) — helper para cargar scripts en idle o en la primera interacción.

## Si usas un framework
- **Next.js**: `<Script strategy="lazyOnload" />` o `"afterInteractive"`.
- **Nuxt**: `useScript()` con `trigger: 'onNuxtReady'`.
- **Partytown**: mueve los scripts de terceros a un Web Worker para liberar el hilo principal.
