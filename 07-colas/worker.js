// Ejecuta este archivo en un proceso aparte:  node worker.js
import { Worker } from "bullmq";
import { connection } from "./cola.js";

const worker = new Worker(
  "informes",
  async (job) => {
    const { usuarioId, desde, hasta } = job.data;

    await job.updateProgress(10);
    const datos = await obtenerDatos(usuarioId, desde, hasta);

    await job.updateProgress(60);
    const url = await generarPdfYSubir(datos);

    await job.updateProgress(100);
    return { url }; // queda en job.returnvalue
  },
  {
    connection,
    concurrency: 5, // como mucho 5 informes a la vez por worker
  }
);

worker.on("completed", (job) => console.log(`✔ Job ${job.id} listo`));
worker.on("failed", (job, err) => console.error(`✖ Job ${job?.id}: ${err.message}`));

// Cierre limpio al desplegar: termina lo que está haciendo antes de salir
process.on("SIGTERM", () => worker.close());

// --- Simulaciones ---
async function obtenerDatos() {
  await new Promise((r) => setTimeout(r, 2000));
  return [];
}
async function generarPdfYSubir() {
  await new Promise((r) => setTimeout(r, 4000));
  return "https://tu-bucket.s3.amazonaws.com/informe.pdf";
}
