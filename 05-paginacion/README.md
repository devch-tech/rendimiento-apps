# 05 · Paginar resultados

Devolver 50.000 filas de golpe es lento para la base de datos, para la red y para el navegador. **Pide solo lo que se ve** (20–50 elementos) y carga el resto bajo demanda.

## Dos formas de paginar

### Offset (`LIMIT 20 OFFSET 4000`)
- ✅ Fácil, permite saltar a la página 37.
- ❌ Cuanto más profunda la página, **más lenta**: la base de datos lee y descarta todas las filas anteriores.
- ❌ Si se insertan filas mientras paginas, ves duplicados o te saltas elementos.

### Cursor / keyset (`WHERE id < :ultimo_id LIMIT 20`)
- ✅ **Igual de rápida** en la página 1 que en la 10.000 (usa el índice).
- ✅ Sin duplicados aunque entren datos nuevos. Perfecta para *scroll infinito* y feeds.
- ❌ No permite saltar a una página concreta.

👉 **Recomendación**: cursor para feeds, listas largas y APIs; offset solo para tablas pequeñas de backoffice.

## Archivos
- [`paginacion.sql`](paginacion.sql) — offset vs. cursor en SQL.
- [`api-cursor.js`](api-cursor.js) — endpoint Express con paginación por cursor.
- [`ScrollInfinito.jsx`](ScrollInfinito.jsx) — scroll infinito en React con `IntersectionObserver`.
