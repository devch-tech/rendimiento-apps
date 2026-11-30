# 10 · Crear índices

Sin índice, la base de datos lee **toda la tabla** para encontrar lo que buscas (como buscar una palabra leyendo un libro entero). Con índice, va directa (como usar el índice del final del libro).

En una tabla de 1 millón de filas, la diferencia puede ser de **2 segundos a 2 milisegundos**.

## ¿Dónde hace falta un índice?
En las columnas que aparecen en:
- `WHERE` → `WHERE email = ...`
- `JOIN ... ON` → las claves foráneas (`autor_id`, `pedido_id`…). **PostgreSQL y otros no las indexan solos.**
- `ORDER BY` → sobre todo con `LIMIT` y paginación.

## Reglas rápidas
- **Índices compuestos**: el orden importa. `(usuario_id, creado_en)` sirve para `WHERE usuario_id = ?` y para `WHERE usuario_id = ? ORDER BY creado_en`, pero **no** para `WHERE creado_en > ?` solo.
- Pon primero las columnas de **igualdad** y después las de **rango/orden**.
- **No indexes todo**: cada índice ocupa espacio y ralentiza los `INSERT`/`UPDATE`.
- Funciones sobre la columna rompen el índice: `WHERE LOWER(email) = ...` necesita un índice sobre `LOWER(email)`.
- `LIKE '%texto%'` no usa índices normales → usa búsqueda de texto completo o `pg_trgm`.

## Cómo comprobarlo: `EXPLAIN ANALYZE`
- `Seq Scan` en una tabla grande → 🚩 probablemente falta un índice.
- `Index Scan` / `Index Only Scan` → ✅.

## Archivos
- [`indices.sql`](indices.sql) — ejemplos de índices para los casos más comunes (PostgreSQL).
- [`diagnostico.sql`](diagnostico.sql) — consultas para encontrar las queries lentas, FKs sin índice e índices que no se usan.
