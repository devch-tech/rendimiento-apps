// Carga un script de terceros SOLO cuando:
//  - el usuario interactúa (scroll, clic, tecla, toque), o
//  - el navegador está inactivo, o
//  - han pasado `maxEspera` ms
// Lo que ocurra primero. Así no compite con tu app durante la carga inicial.

export function cargarDespues(src, { maxEspera = 5000, atributos = {} } = {}) {
  let cargado = false;
  const eventos = ["scroll", "pointerdown", "keydown", "touchstart"];

  const cargar = () => {
    if (cargado) return;
    cargado = true;
    eventos.forEach((e) => window.removeEventListener(e, cargar));

    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    Object.entries(atributos).forEach(([k, v]) => s.setAttribute(k, v));
    document.body.appendChild(s);
  };

  // 1. Primera interacción
  eventos.forEach((e) => window.addEventListener(e, cargar, { once: true, passive: true }));

  // 2. Cuando la página ya ha cargado y el navegador está libre
  const enIdle = () =>
    "requestIdleCallback" in window
      ? requestIdleCallback(cargar, { timeout: maxEspera })
      : setTimeout(cargar, maxEspera);

  if (document.readyState === "complete") enIdle();
  else window.addEventListener("load", enIdle, { once: true });
}

// Uso:
//   cargarDespues("https://widget-de-chat.com/sdk.js");
//   cargarDespues("https://connect.facebook.net/es_ES/fbevents.js", { maxEspera: 8000 });
