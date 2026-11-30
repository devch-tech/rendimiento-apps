// En GraphQL el N+1 aparece solo: cada Post resuelve su `autor` por separado.
// DataLoader agrupa todas las peticiones del mismo "tick" en UNA consulta.
//
// npm install dataloader
import DataLoader from "dataloader";

// Crea los loaders POR PETICIÓN (en el contexto), no globales,
// para no mezclar datos entre usuarios.
export function crearLoaders(db) {
  return {
    usuarioPorId: new DataLoader(async (ids) => {
      const { rows } = await db.query("SELECT * FROM usuarios WHERE id = ANY($1)", [ids]);
      const porId = new Map(rows.map((u) => [u.id, u]));
      return ids.map((id) => porId.get(id) ?? null); // MISMO orden que `ids`
    }),
  };
}

// Resolvers
export const resolvers = {
  Query: {
    posts: (_, __, { db }) => db.query("SELECT * FROM posts LIMIT 100").then((r) => r.rows),
  },
  Post: {
    // ❌ Antes: db.query("SELECT * FROM usuarios WHERE id = $1", [post.autor_id]) → 100 consultas
    // ✅ Ahora: 100 llamadas a load() → 1 sola consulta
    autor: (post, _, { loaders }) => loaders.usuarioPorId.load(post.autor_id),
  },
};

// En tu servidor:
// context: () => ({ db, loaders: crearLoaders(db) })
