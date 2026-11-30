# 08 · Transmitir los tokens de IA en tiempo real

Un modelo de IA puede tardar 10–20 s en generar una respuesta larga. Si esperas a tenerla entera, el usuario mira una pantalla vacía. Si **transmites los tokens según se generan**, ve el primer texto en menos de 1 segundo.

> El tiempo total es el mismo. La **sensación** de velocidad es completamente distinta.

## La métrica que importa: TTFT
**Time To First Token**: lo que tarda en aparecer la primera palabra. Es lo que el usuario percibe como "velocidad de la IA".

## Cómo se hace
1. El backend llama al modelo con `stream: true`.
2. Reenvía cada fragmento al navegador con **Server-Sent Events (SSE)** o un `ReadableStream`.
3. El frontend va pintando el texto según llega.

## Detalles importantes
- Nunca llames al modelo **desde el navegador** con tu API key: pasa siempre por tu backend.
- Desactiva el *buffering* de proxies (`X-Accel-Buffering: no` en Nginx) o el streaming no se verá.
- Si el usuario cierra la página o pulsa "Parar", **aborta** la petición al modelo (ahorras tokens y dinero).
- Muestra un cursor parpadeante o indicador mientras llega texto.

## Archivos
- [`servidor.js`](servidor.js) — endpoint Express que hace streaming con el SDK de Anthropic (Claude) vía SSE.
- [`Chat.jsx`](Chat.jsx) — componente React que lee el stream y pinta los tokens en vivo, con botón de parar.

> El patrón es idéntico con cualquier proveedor (OpenAI, Gemini, modelos locales…): todos ofrecen streaming.
