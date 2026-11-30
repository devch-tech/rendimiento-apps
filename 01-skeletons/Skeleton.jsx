import { useEffect, useState } from "react";
import "./skeleton.css";

// Bloque genérico: ajusta ancho, alto y radio para imitar el contenido real
export function Skeleton({ width = "100%", height = 16, radius = 6, style }) {
  return (
    <span
      className="skeleton"
      style={{ width, height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  );
}

// Skeleton con la MISMA forma que una tarjeta de producto
function ProductCardSkeleton() {
  return (
    <div className="card">
      <Skeleton height={180} radius={12} />
      <Skeleton width="70%" height={20} style={{ marginTop: 12 }} />
      <Skeleton width="40%" height={16} style={{ marginTop: 8 }} />
    </div>
  );
}

// Retrasa el skeleton para no hacer "flash" en cargas muy rápidas
function useDelayedFlag(flag, delay = 300) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!flag) return setShow(false);
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [flag, delay]);
  return show;
}

export function ProductList({ products, isLoading }) {
  const showSkeleton = useDelayedFlag(isLoading);

  return (
    <section className="grid" aria-busy={isLoading}>
      {isLoading
        ? showSkeleton &&
          Array.from({ length: 6 }, (_, i) => <ProductCardSkeleton key={i} />)
        : products.map((p) => (
            <article className="card" key={p.id}>
              <img src={p.image} alt={p.name} width="300" height="180" />
              <h3>{p.name}</h3>
              <p>{p.price} €</p>
            </article>
          ))}
    </section>
  );
}
