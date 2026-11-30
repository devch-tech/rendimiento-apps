// npm install express @anthropic-ai/sdk
// ANTHROPIC_API_KEY=... node servidor.js
import express from "express";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
app.use(express.json());
const anthropic = new Anthropic(); // lee ANTHROPIC_API_KEY del entorno

app.post("/api/chat", async (req, res) => {
  // Cabeceras de Server-Sent Events
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no", // evita que Nginx acumule la respuesta
  });
  res.flushHeaders();

  const stream = anthropic.messages.stream({
    model: "claude-sonnet-5-5",
    max_tokens: 1024,
    messages: req.body.messages, // [{ role: "user", content: "..." }]
  });

  // Si el usuario cierra o pulsa "Parar" → cortamos la generación
  req.on("close", () => stream.abort());

  try {
    for await (const evento of stream) {
      if (evento.type === "content_block_delta" && evento.delta.type === "text_delta") {
        res.write(`data: ${JSON.stringify({ texto: evento.delta.text })}\n\n`);
      }
    }
    res.write("data: [FIN]\n\n");
  } catch (err) {
    if (!res.writableEnded) res.write(`data: ${JSON.stringify({ error: "Error generando respuesta" })}\n\n`);
  } finally {
    res.end();
  }
});

app.listen(3000, () => console.log("Chat en http://localhost:3000"));
