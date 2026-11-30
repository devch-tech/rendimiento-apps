# 03 · Evitar llamadas duplicadas a la API

Abre la pestaña **Network** de DevTools y recarga tu app. Si ves la misma petición 2, 3 o 5 veces… estás pagando (en tiempo y en servidor) por nada.

## Causas típicas
- Varios componentes piden el mismo dato a la vez (header, sidebar y página piden `/me`).
- `useEffect` sin dependencias correctas, o React StrictMode ejecutándolo dos veces en desarrollo.
- Volver a una pantalla y pedir otra vez datos que ya tenías.
- Peticiones antiguas que llegan tarde y pisan a las nuevas (condición de carrera).

## Soluciones
1. **Usa una librería de datos**: [TanStack Query](https://tanstack.com/query), SWR, RTK Query o Apollo. Deduplican, cachean y revalidan por ti. Es la opción recomendada.
2. **Si no puedes usar librería**: deduplica las peticiones en vuelo tú mismo (ver `dedupe.js`).
3. **Cancela lo que ya no sirve** con `AbortController`.

## Archivos
- [`react-query.jsx`](react-query.jsx) — mismo dato en 3 componentes = 1 sola petición.
- [`dedupe.js`](dedupe.js) — `fetch` deduplicado + caché corta, sin dependencias.
- [`abort.jsx`](abort.jsx) — cancelar peticiones obsoletas en un `useEffect`.
