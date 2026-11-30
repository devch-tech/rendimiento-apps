// npm install ioredis
import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL);
const enCurso = new Map(); // evita la "estampida": 100 misses a la vez = 1 consulta

/**
 * Devuelve el valor cacheado o lo calcula con `obtener()` y lo guarda `ttl` segundos.
 */
export async function cached(clave, ttl, obtener) {
  const guardado = await redis.get(clave);
  if (guardado !== null) return JSON.parse(guardado); // HIT

  if (enCurso.has(clave)) return enCurso.get(clave);

  const promesa = (async () => {
    const valor = await obtener(); // MISS → vamos a la base de datos
    // Pequeño "jitter" para que no caduquen todas las claves a la vez
    const ttlConJitter = ttl + Math.floor(Math.random() * ttl * 0.1);
    await redis.set(clave, JSON.stringify(valor), "EX", ttlConJitter);
    return valor;
  })().finally(() => enCurso.delete(clave));

  enCurso.set(clave, promesa);
  return promesa;
}

export const invalidar = (...claves) => redis.del(...claves);

// --- Uso en un endpoint ---
//
// app.get("/api/productos/top", async (req, res) => {
//   const top = await cached("productos:top", 300, () =>
//     db.query("SELECT ... ORDER BY ventas DESC LIMIT 20").then((r) => r.rows)
//   );
//   res.json(top);
// });
//
// app.put("/api/productos/:id", async (req, res) => {
//   await actualizarProducto(req.params.id, req.body);
//   await invalidar("productos:top", `producto:${req.params.id}`);
//   res.sendStatus(204);
// });
