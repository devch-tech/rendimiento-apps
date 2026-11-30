-- Diagnóstico de rendimiento en PostgreSQL

-- 1. Las 10 consultas que más tiempo total consumen
--    Requiere: CREATE EXTENSION pg_stat_statements; (y activarla en postgresql.conf)
SELECT
  round(total_exec_time::numeric, 0) AS ms_total,
  calls                              AS llamadas,
  round(mean_exec_time::numeric, 1)  AS ms_media,
  left(query, 120)                   AS consulta
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;

-- 2. Tablas que se leen enteras muchas veces (candidatas a índice)
SELECT relname AS tabla, seq_scan, idx_scan, n_live_tup AS filas
FROM pg_stat_user_tables
WHERE seq_scan > 0 AND n_live_tup > 10000
ORDER BY seq_scan DESC
LIMIT 10;

-- 3. Claves foráneas SIN índice
SELECT c.conrelid::regclass AS tabla, a.attname AS columna
FROM pg_constraint c
JOIN pg_attribute a ON a.attrelid = c.conrelid AND a.attnum = c.conkey[1]
WHERE c.contype = 'f'
  AND NOT EXISTS (
    SELECT 1 FROM pg_index i
    WHERE i.indrelid = c.conrelid AND i.indkey[0] = c.conkey[1]
  );

-- 4. Índices que NUNCA se usan (ocupan espacio y frenan escrituras)
SELECT
  relname AS tabla,
  indexrelname AS indice,
  pg_size_pretty(pg_relation_size(indexrelid)) AS tamano
FROM pg_stat_user_indexes
WHERE idx_scan = 0
ORDER BY pg_relation_size(indexrelid) DESC;

-- 5. Registrar consultas lentas (> 500 ms) en el log
-- ALTER SYSTEM SET log_min_duration_statement = '500ms';
-- SELECT pg_reload_conf();
