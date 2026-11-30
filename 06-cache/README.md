# 06 · Cachear lo que más se consulta

Si 10.000 usuarios piden la misma lista de categorías, no tiene sentido calcularla 10.000 veces. **Calcúlala una vez y guárdala.**

## Las capas de caché (de más cerca a más lejos del usuario)

| Capa | Dónde | Ejemplo |
|------|-------|---------|
| Navegador | `Cache-Control` en la respuesta | CSS, JS, imágenes, respuestas GET públicas |
| CDN | Cloudflare, Vercel, Fastly… | Páginas y APIs públicas |
| Servidor | Redis / Memcached | Resultados de consultas caras, sesiones |
| Memoria del proceso | `Map` / LRU | Configuración, datos que casi nunca cambian |
| Base de datos | Vistas materializadas | Informes y agregados pesados |

## Patrón recomendado: *cache-aside*
1. Busca en caché.
2. Si está → devuélvelo (*hit*).
3. Si no → consulta la BD, guárdalo con un **TTL** y devuélvelo (*miss*).
4. Cuando el dato cambie → **invalida** la clave.

## Qué cachear (y qué no)
- ✅ Lecturas frecuentes que cambian poco: catálogos, rankings, configuraciones, perfiles públicos.
- ✅ Cálculos caros: agregados, estadísticas, respuestas de APIs externas.
- ❌ Datos que deben ser exactos en tiempo real: saldo, stock en el checkout.
- ❌ Datos privados en cachés compartidas (CDN) → usa `Cache-Control: private`.

## Archivos
- [`redis-cache-aside.js`](redis-cache-aside.js) — helper `cached()` con Redis + invalidación + protección anti-estampida.
- [`http-headers.js`](http-headers.js) — cabeceras `Cache-Control` y `ETag` en Express.
