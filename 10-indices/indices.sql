-- ⚠️ En producción usa CONCURRENTLY para no bloquear la tabla mientras se crea.

-- 1. Búsqueda exacta (login, buscar por email)
CREATE UNIQUE INDEX CONCURRENTLY idx_usuarios_email ON usuarios (email);

-- 2. Clave foránea (JOINs y "dame los pedidos de este usuario")
CREATE INDEX CONCURRENTLY idx_pedidos_usuario ON pedidos (usuario_id);

-- 3. Compuesto: igualdad primero, orden después
--    Sirve para: WHERE usuario_id = ? ORDER BY creado_en DESC LIMIT 20
CREATE INDEX CONCURRENTLY idx_pedidos_usuario_fecha ON pedidos (usuario_id, creado_en DESC);

-- 4. Parcial: solo las filas que consultas de verdad (más pequeño y rápido)
--    Sirve para: WHERE estado = 'pendiente' ORDER BY creado_en
CREATE INDEX CONCURRENTLY idx_pedidos_pendientes ON pedidos (creado_en) WHERE estado = 'pendiente';

-- 5. Sobre una expresión: búsqueda sin distinguir mayúsculas
--    Sirve para: WHERE LOWER(email) = LOWER(?)
CREATE INDEX CONCURRENTLY idx_usuarios_email_lower ON usuarios (LOWER(email));

-- 6. Cubriente (INCLUDE): responde sin leer la tabla (Index Only Scan)
CREATE INDEX CONCURRENTLY idx_productos_categoria ON productos (categoria_id) INCLUDE (nombre, precio);

-- 7. Búsqueda "contiene" (LIKE '%zapa%') con trigramas
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX CONCURRENTLY idx_productos_nombre_trgm ON productos USING gin (nombre gin_trgm_ops);

-- 8. Columnas JSONB
CREATE INDEX CONCURRENTLY idx_eventos_datos ON eventos USING gin (datos);

-- ✅ Comprueba que se usa:
EXPLAIN ANALYZE
SELECT * FROM pedidos WHERE usuario_id = 42 ORDER BY creado_en DESC LIMIT 20;
-- Busca "Index Scan using idx_pedidos_usuario_fecha" en el resultado
