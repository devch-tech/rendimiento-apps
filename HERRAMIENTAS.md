# 🧰 Herramientas para medir el rendimiento

Si no lo mides, no sabes si has mejorado.

## Frontend
| Herramienta | Para qué |
|-------------|----------|
| [PageSpeed Insights](https://pagespeed.web.dev) | Core Web Vitals reales de tus usuarios + Lighthouse |
| Chrome DevTools → **Lighthouse** | Auditoría completa en local |
| Chrome DevTools → **Performance** | Ver qué bloquea el hilo principal |
| Chrome DevTools → **Network** | Peticiones duplicadas, pesos, tiempos |
| [WebPageTest](https://www.webpagetest.org) | Pruebas desde distintas ubicaciones y conexiones |
| [web-vitals](https://github.com/GoogleChrome/web-vitals) | Medir LCP, INP y CLS de usuarios reales en tu app |
| [Squoosh](https://squoosh.app) | Comparar y convertir imágenes a AVIF/WebP a mano |
| [Bundlephobia](https://bundlephobia.com) | Cuánto pesa una librería antes de instalarla |

## Backend y base de datos
| Herramienta | Para qué |
|-------------|----------|
| `EXPLAIN ANALYZE` | Ver cómo ejecuta la BD una consulta y si usa índices |
| `pg_stat_statements` | Ranking de consultas lentas en PostgreSQL |
| [autocannon](https://github.com/mcollina/autocannon) / [k6](https://k6.io) | Pruebas de carga de tu API |
| Sentry / Datadog / New Relic | APM: endpoints lentos, N+1, trazas |
| Prisma `log: ['query']`, Django Debug Toolbar, Laravel Debugbar, Bullet (Rails) | Detectar N+1 en desarrollo |

## Medir de usuarios reales (en 5 líneas)

```js
// npm install web-vitals
import { onLCP, onINP, onCLS } from "web-vitals";

const enviar = (m) => navigator.sendBeacon("/api/metricas", JSON.stringify(m));
onLCP(enviar);
onINP(enviar);
onCLS(enviar);
```
