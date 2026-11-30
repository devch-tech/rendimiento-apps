// Ejecuta `fn` solo cuando han pasado `espera` ms sin nuevas llamadas
export function debounce(fn, espera = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), espera);
  };
}

// Ejecuta `fn` como máximo una vez cada `intervalo` ms
export function throttle(fn, intervalo = 200) {
  let ultima = 0;
  return (...args) => {
    const ahora = Date.now();
    if (ahora - ultima >= intervalo) {
      ultima = ahora;
      fn(...args);
    }
  };
}

// --- Ejemplo con JS puro ---
// <input id="buscador" placeholder="Buscar..." />
const input = document.querySelector("#buscador");

const buscar = debounce(async (texto) => {
  if (texto.length < 2) return;
  const res = await fetch(`/api/buscar?q=${encodeURIComponent(texto)}`);
  console.log(await res.json());
}, 300);

input?.addEventListener("input", (e) => buscar(e.target.value));
