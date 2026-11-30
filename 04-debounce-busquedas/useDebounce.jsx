import { useEffect, useState } from "react";

// Devuelve `valor` solo cuando lleva `espera` ms sin cambiar
export function useDebounce(valor, espera = 300) {
  const [debounced, setDebounced] = useState(valor);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(valor), espera);
    return () => clearTimeout(t);
  }, [valor, espera]);
  return debounced;
}

const cache = new Map(); // búsquedas ya hechas → respuesta instantánea

export function Buscador() {
  const [texto, setTexto] = useState("");
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const termino = useDebounce(texto.trim(), 300);

  useEffect(() => {
    if (termino.length < 2) return setResultados([]);
    if (cache.has(termino)) return setResultados(cache.get(termino));

    const controller = new AbortController();
    setCargando(true);

    fetch(`/api/buscar?q=${encodeURIComponent(termino)}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        cache.set(termino, data);
        setResultados(data);
      })
      .catch((e) => e.name !== "AbortError" && console.error(e))
      .finally(() => setCargando(false));

    return () => controller.abort();
  }, [termino]);

  return (
    <div>
      <input
        type="search"
        value={texto}
        onChange={(e) => setTexto(e.target.value)} // el input responde al instante
        placeholder="Buscar…"
        aria-label="Buscar"
      />
      {cargando && <small>Buscando…</small>}
      <ul>
        {resultados.map((r) => <li key={r.id}>{r.nombre}</li>)}
      </ul>
    </div>
  );
}
