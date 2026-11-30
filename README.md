# ⚡ RENDIMIENTO — Haz que tu app vaya rápida

Tu app funciona… pero se siente lenta. Y si se siente lenta, la gente se va, por muy bonita que sea.

Este repositorio reúne **11 mejoras concretas** para que tu aplicación responda mucho mejor, con explicación corta, código listo para copiar y un checklist para revisar tu proyecto.

## 🗺️ Índice

### 1. Mejoras rápidas (frontend)
| # | Mejora | Qué consigues |
|---|--------|---------------|
| 01 | [Skeletons de carga](01-skeletons/) | La app *parece* más rápida mientras carga |
| 02 | [Imágenes en WebP / AVIF](02-imagenes-webp-avif/) | Hasta un 50–80 % menos de peso en imágenes |
| 03 | [Evitar llamadas duplicadas a la API](03-llamadas-duplicadas/) | Menos peticiones, menos carga en el servidor |
| 04 | [Debounce en búsquedas](04-debounce-busquedas/) | Una petición cuando el usuario para de escribir, no una por letra |

### 2. Cuando la respuesta tarda varios segundos (backend)
| # | Mejora | Qué consigues |
|---|--------|---------------|
| 05 | [Paginar resultados](05-paginacion/) | Respuestas pequeñas y rápidas aunque tengas millones de filas |
| 06 | [Cachear lo más consultado](06-cache/) | Respuestas en milisegundos para lo que se pide una y otra vez |
| 07 | [Tareas pesadas a una cola](07-colas/) | El usuario no espera a que termine un PDF, un email o un vídeo |
| 08 | [Streaming de tokens de IA](08-streaming-ia/) | El usuario ve la respuesta empezar en < 1 s |

### 3. Los detalles que marcan la diferencia
| # | Mejora | Qué consigues |
|---|--------|---------------|
| 09 | [Corregir consultas N+1](09-consultas-n-mas-1/) | De 101 consultas a 2 |
| 10 | [Crear índices](10-indices/) | Consultas de segundos a milisegundos |
| 11 | [Cargar scripts de terceros después](11-scripts-terceros/) | Tu página es interactiva antes |

👉 Y al final: [**CHECKLIST.md**](CHECKLIST.md) para auditar tu app en 10 minutos, y [**HERRAMIENTAS.md**](HERRAMIENTAS.md) para medir antes y después.

## 📏 Regla de oro: mide antes de optimizar

1. Abre **Chrome DevTools → Lighthouse** y apunta LCP, INP y CLS.
2. Mira la pestaña **Network**: ¿peticiones repetidas? ¿imágenes enormes?
3. En el backend, activa el log de consultas lentas de tu base de datos.
4. Aplica **una** mejora, vuelve a medir y compara.

## 🧱 Stack de los ejemplos

Los ejemplos usan **JavaScript / TypeScript** (React, Node.js/Express) y **SQL (PostgreSQL)** porque es lo más común, pero las ideas son las mismas en cualquier stack. Cada carpeta explica el concepto para que puedas llevarlo a tu lenguaje.

## ⭐ ¿Te ha servido?

Dale una estrella al repo y compártelo con alguien cuya app vaya lenta 😉

Hecho con cariño por [@chanti.dev](https://www.instagram.com/chanti.dev)
