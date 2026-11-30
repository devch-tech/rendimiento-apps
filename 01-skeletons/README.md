# 01 · Skeletons de carga

Un *skeleton* es una silueta gris con la forma del contenido que va a aparecer. El usuario ve que algo está pasando y **percibe la carga como más rápida** que con un spinner o una pantalla en blanco.

## Cuándo usarlo
- Listas, tarjetas, perfiles, tablas: contenido con forma predecible.
- Cargas de más de ~300 ms. Si tarda menos, no muestres nada (evitas el parpadeo).

## Buenas prácticas
- Que el skeleton tenga **el mismo tamaño** que el contenido final → evitas saltos de layout (CLS).
- Animación suave (shimmer), nada estridente.
- Respeta `prefers-reduced-motion`.
- Añade `aria-busy="true"` al contenedor mientras carga.

## Archivos
- [`Skeleton.jsx`](Skeleton.jsx) — componente React reutilizable + ejemplo de lista.
- [`skeleton.css`](skeleton.css) — estilos con animación shimmer.
