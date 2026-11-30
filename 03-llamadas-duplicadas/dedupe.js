// fetch deduplicado + caché corta, sin librerías.
// Si dos partes de la app piden la misma URL a la vez, comparten la misma promesa.

const enVuelo = new Map(); // url -> Promise
const cache = new Map();   // url -> { data, expira }

export async function fetchUnico(url, { ttl = 30_000, ...opciones } = {}) {
  const ahora = Date.now();

  // 1. ¿Lo tenemos en caché y sigue fresco?
  const guardado = cache.get(url);
  if (guardado && guardado.expira > ahora) return guardado.data;

  // 2. ¿Ya hay una petición igual en curso? Reutilízala
  if (enVuelo.has(url)) return enVuelo.get(url);

  // 3. Si no, lánzala y regístrala
  const promesa = fetch(url, opciones)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      cache.set(url, { data, expira: Date.now() + ttl });
      return data;
    })
    .finally(() => enVuelo.delete(url));

  enVuelo.set(url, promesa);
  return promesa;
}

// Invalida cuando cambie el dato (p. ej. tras un POST/PUT)
export function invalidar(url) {
  cache.delete(url);
}

// Uso:
//   const [a, b] = await Promise.all([fetchUnico("/api/me"), fetchUnico("/api/me")]);
//   → solo 1 petición de red
