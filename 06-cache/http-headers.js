import express from "express";

const app = express();

// 1. Archivos estáticos con hash en el nombre (app.3f9a1c.js) → caché de 1 año
app.use(
  "/assets",
  express.static("dist/assets", { immutable: true, maxAge: "1y" })
);

// 2. API pública que cambia poco → navegador 60 s, CDN 5 min,
//    y mientras revalida sirve la versión anterior (sin esperas para el usuario)
app.get("/api/categorias", async (req, res) => {
  res.set("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=600");
  res.json(await obtenerCategorias());
});

// 3. Datos privados del usuario → solo en su navegador, nunca en la CDN
app.get("/api/me", async (req, res) => {
  res.set("Cache-Control", "private, max-age=0, must-revalidate");
  res.json(await obtenerUsuario(req));
});

// 4. ETag: Express lo genera solo para res.json/res.send.
//    Si el contenido no cambió, el navegador recibe un 304 vacío (ahorra transferencia).
app.set("etag", "strong");

// 5. HTML → que siempre compruebe si hay versión nueva
app.get("/", (req, res) => {
  res.set("Cache-Control", "no-cache");
  res.sendFile("index.html", { root: "dist" });
});

async function obtenerCategorias() { return [{ id: 1, nombre: "Ejemplo" }]; }
async function obtenerUsuario() { return { id: 1, nombre: "Ejemplo" }; }

app.listen(3000);
