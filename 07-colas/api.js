import express from "express";
import { colaInformes } from "./cola.js";

const app = express();
app.use(express.json());

// Encola y responde AL INSTANTE con 202 + id para consultar el estado
app.post("/api/informes", async (req, res) => {
  const job = await colaInformes.add("generar-pdf", {
    usuarioId: req.body.usuarioId,
    desde: req.body.desde,
    hasta: req.body.hasta,
  });
  res.status(202).json({ jobId: job.id, estado: `/api/informes/${job.id}` });
});

// El frontend consulta aquí (o recibe un aviso por websocket/email)
app.get("/api/informes/:id", async (req, res) => {
  const job = await colaInformes.getJob(req.params.id);
  if (!job) return res.sendStatus(404);

  res.json({
    estado: await job.getState(), // waiting | active | completed | failed
    progreso: job.progress,
    resultado: job.returnvalue ?? null,
    error: job.failedReason ?? null,
  });
});

app.listen(3000, () => console.log("API en http://localhost:3000"));
