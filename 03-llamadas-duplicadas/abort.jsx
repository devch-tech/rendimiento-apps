import { useEffect, useState } from "react";

// Si el usuario cambia rápido de producto, cancelamos la petición anterior.
// Así evitamos trabajo inútil y que una respuesta vieja pise a la nueva.
export function DetalleProducto({ id }) {
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/productos/${id}`, { signal: controller.signal })
      .then((r) => r.json())
      .then(setProducto)
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      });

    // Se ejecuta al cambiar `id` o al desmontar → cancela la petición en curso
    return () => controller.abort();
  }, [id]);

  return producto ? <h2>{producto.nombre}</h2> : <p>Cargando…</p>;
}
