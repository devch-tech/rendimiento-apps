# 07 · Mandar las tareas pesadas a una cola

Generar un PDF, enviar 500 emails, procesar un vídeo, redimensionar imágenes, llamar a una API lenta… **El usuario no tiene por qué esperar a que termine.**

## Antes vs. después

```
❌ Antes:   Usuario → API → [genera PDF 8 s] → respuesta          (8 s esperando)

✅ Después: Usuario → API → mete tarea en la cola → 202 Accepted  (50 ms)
                              ↓
                          Worker → genera PDF → avisa (email / websocket / polling)
```

## Qué ganas
- Respuestas instantáneas.
- **Reintentos** automáticos si algo falla (API caída, timeout…).
- Controlas la **concurrencia** (no tumbas tu servidor con 1.000 PDFs a la vez).
- Escalas los workers por separado de la API.

## Herramientas
- **Node.js**: [BullMQ](https://docs.bullmq.io) (Redis) — el del ejemplo.
- **Python**: Celery, RQ, Dramatiq.
- **Ruby**: Sidekiq. **PHP/Laravel**: Queues. **Java**: Spring + RabbitMQ.
- **Gestionadas**: AWS SQS, Google Cloud Tasks, Inngest, Trigger.dev.

## Archivos
- [`cola.js`](cola.js) — definición de la cola.
- [`api.js`](api.js) — endpoint que encola y responde al instante + endpoint de estado.
- [`worker.js`](worker.js) — proceso que hace el trabajo pesado con reintentos.
