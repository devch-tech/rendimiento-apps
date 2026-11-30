// GET /api/posts?limit=20&cursor=eyJjIjoi...
// npm install express pg
import express from "express";
import pg from "pg";

const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const app = express();

const codificar = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");
const decodificar = (str) => JSON.parse(Buffer.from(str, "base64url").toString());

app.get("/api/posts", async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100); // pon SIEMPRE un máximo
  const cursor = req.query.cursor ? decodificar(req.query.cursor) : null;

  // Pedimos uno más para saber si hay página siguiente
  const { rows } = cursor
    ? await db.query(
        `SELECT id, titulo, creado_en FROM posts
         WHERE (creado_en, id) < ($1, $2)
         ORDER BY creado_en DESC, id DESC LIMIT $3`,
        [cursor.c, cursor.id, limit + 1]
      )
    : await db.query(
        `SELECT id, titulo, creado_en FROM posts
         ORDER BY creado_en DESC, id DESC LIMIT $1`,
        [limit + 1]
      );

  const hayMas = rows.length > limit;
  const items = hayMas ? rows.slice(0, limit) : rows;
  const ultimo = items.at(-1);

  res.json({
    items,
    nextCursor: hayMas ? codificar({ c: ultimo.creado_en, id: ultimo.id }) : null,
  });
});

app.listen(3000);
