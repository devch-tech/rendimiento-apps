import { useRef, useState } from "react";

export function Chat() {
  const [pregunta, setPregunta] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [generando, setGenerando] = useState(false);
  const controllerRef = useRef(null);

  async function enviar(e) {
    e.preventDefault();
    setRespuesta("");
    setGenerando(true);
    controllerRef.current = new AbortController();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: pregunta }] }),
        signal: controllerRef.current.signal,
      });

      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;

        // Los eventos SSE se separan con una línea en blanco
        const eventos = buffer.split("\n\n");
        buffer = eventos.pop(); // el último puede estar incompleto

        for (const ev of eventos) {
          const data = ev.replace(/^data: /, "");
          if (data === "[FIN]") continue;
          const { texto, error } = JSON.parse(data);
          if (texto) setRespuesta((r) => r + texto); // 👈 pinta cada token al llegar
          if (error) setRespuesta((r) => r + `\n\n⚠️ ${error}`);
        }
      }
    } catch (err) {
      if (err.name !== "AbortError") console.error(err);
    } finally {
      setGenerando(false);
    }
  }

  return (
    <div>
      <form onSubmit={enviar}>
        <input value={pregunta} onChange={(e) => setPregunta(e.target.value)} placeholder="Pregunta algo…" />
        {generando ? (
          <button type="button" onClick={() => controllerRef.current?.abort()}>Parar</button>
        ) : (
          <button type="submit">Enviar</button>
        )}
      </form>
      <p style={{ whiteSpace: "pre-wrap" }} aria-live="polite">
        {respuesta}
        {generando && <span className="cursor">▍</span>}
      </p>
    </div>
  );
}
