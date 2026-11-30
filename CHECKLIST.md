# ✅ Checklist de rendimiento

Copia esta lista en un issue de tu proyecto y ve marcando.

## Frontend
- [ ] Las cargas de más de 300 ms muestran **skeletons** con la forma del contenido
- [ ] Las imágenes se sirven en **AVIF/WebP** con respaldo JPG
- [ ] Las imágenes tienen el **tamaño correcto** (`srcset` + `sizes`)
- [ ] Todas las imágenes tienen **`width` y `height`**
- [ ] Las imágenes fuera de pantalla usan **`loading="lazy"`**
- [ ] La imagen principal (LCP) usa **`fetchpriority="high"`** y NO es lazy
- [ ] No hay **peticiones duplicadas** en la pestaña Network
- [ ] Uso una librería de datos (TanStack Query, SWR…) o deduplico a mano
- [ ] Las peticiones obsoletas se **cancelan** con `AbortController`
- [ ] Los buscadores usan **debounce** (~300 ms) y un mínimo de caracteres
- [ ] Scroll, resize y similares usan **throttle**

## Backend
- [ ] Todos los listados están **paginados** y tienen un **límite máximo**
- [ ] Las listas largas / feeds usan **paginación por cursor**
- [ ] Lo más consultado está **cacheado** (Redis, CDN o `Cache-Control`)
- [ ] La caché se **invalida** al modificar los datos
- [ ] Los estáticos con hash tienen `Cache-Control: immutable, max-age=1y`
- [ ] Las tareas de más de ~1 s (PDFs, emails, vídeo, APIs lentas) van a una **cola**
- [ ] Las respuestas de IA se **transmiten en streaming**
- [ ] El streaming se **aborta** si el usuario cierra o pulsa "Parar"

## Base de datos
- [ ] He revisado el log de consultas buscando **N+1**
- [ ] Uso **eager loading** (`include`, `with`, `select_related`…) o JOINs
- [ ] Las **claves foráneas** tienen índice
- [ ] Las columnas de `WHERE` y `ORDER BY` frecuentes tienen índice
- [ ] He revisado las consultas lentas con **`EXPLAIN ANALYZE`**
- [ ] He eliminado los índices que no se usan

## Scripts de terceros
- [ ] He hecho inventario y quitado los que no se usan
- [ ] Todos los `<script>` usan **`defer`** o **`async`**
- [ ] Chat, píxeles y widgets no esenciales se cargan **después** (idle / interacción)
- [ ] Vídeos y mapas embebidos usan **fachada** o `loading="lazy"`

## Medición
- [ ] **LCP** < 2,5 s
- [ ] **INP** < 200 ms
- [ ] **CLS** < 0,1
- [ ] **TTFB** < 800 ms
- [ ] He medido **antes y después** de cada cambio
