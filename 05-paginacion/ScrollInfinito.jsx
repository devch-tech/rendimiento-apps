// npm install @tanstack/react-query
import { useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

export function ListaPosts() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["posts"],
    queryFn: ({ pageParam }) =>
      fetch(`/api/posts?limit=20${pageParam ? `&cursor=${pageParam}` : ""}`).then((r) => r.json()),
    initialPageParam: null,
    getNextPageParam: (ultimaPagina) => ultimaPagina.nextCursor ?? undefined,
  });

  // Cuando el "centinela" del final entra en pantalla → cargar la siguiente página
  const centinela = useRef(null);
  useEffect(() => {
    if (!centinela.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && hasNextPage && !isFetchingNextPage && fetchNextPage(),
      { rootMargin: "400px" } // empieza a cargar un poco antes de llegar al final
    );
    observer.observe(centinela.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <>
      <ul>
        {data?.pages.flatMap((p) => p.items).map((post) => (
          <li key={post.id}>{post.titulo}</li>
        ))}
      </ul>
      <div ref={centinela} />
      {isFetchingNextPage && <p>Cargando más…</p>}
    </>
  );
}

// 💡 Si la lista llega a miles de elementos en pantalla, añade virtualización
//    (@tanstack/react-virtual o react-window) para renderizar solo lo visible.
