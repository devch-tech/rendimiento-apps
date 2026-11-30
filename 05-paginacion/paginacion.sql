-- ❌ OFFSET: la página 200 obliga a leer y descartar 4.000 filas
SELECT id, titulo, creado_en
FROM posts
ORDER BY creado_en DESC, id DESC
LIMIT 20 OFFSET 4000;

-- ✅ CURSOR (keyset): siempre igual de rápido
-- Primera página
SELECT id, titulo, creado_en
FROM posts
ORDER BY creado_en DESC, id DESC
LIMIT 20;

-- Siguientes páginas: pasa el creado_en e id del ÚLTIMO elemento recibido
SELECT id, titulo, creado_en
FROM posts
WHERE (creado_en, id) < (:ultimo_creado_en, :ultimo_id)
ORDER BY creado_en DESC, id DESC
LIMIT 20;

-- Índice que hace que el cursor vuele (ver carpeta 10-indices)
CREATE INDEX IF NOT EXISTS idx_posts_creado_id ON posts (creado_en DESC, id DESC);
