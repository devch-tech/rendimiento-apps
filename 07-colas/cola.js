// npm install bullmq ioredis
import { Queue } from "bullmq";

export const connection = {
  host: process.env.REDIS_HOST ?? "localhost",
  port: Number(process.env.REDIS_PORT ?? 6379),
};

export const colaInformes = new Queue("informes", {
  connection,
  defaultJobOptions: {
    attempts: 3,                                   // reintenta hasta 3 veces
    backoff: { type: "exponential", delay: 2000 }, // 2 s, 4 s, 8 s…
    removeOnComplete: { age: 3600 },               // limpia los terminados tras 1 h
    removeOnFail: { age: 24 * 3600 },
  },
});
