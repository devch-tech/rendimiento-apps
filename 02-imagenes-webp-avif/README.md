# 02 · Imágenes en WebP / AVIF

Las imágenes suelen ser **lo que más pesa** de una web. Pasar de JPG/PNG a formatos modernos reduce el peso muchísimo sin pérdida visible:

| Formato | Peso aproximado vs. JPG | Soporte |
|---------|------------------------|---------|
| JPG     | 100 %                  | Total   |
| WebP    | ~65–75 %               | Todos los navegadores modernos |
| AVIF    | ~40–50 %               | Todos los navegadores modernos (2024+) |

## Las 5 reglas
1. **Formato moderno** con `<picture>`: AVIF → WebP → JPG de respaldo.
2. **Tamaño correcto**: no sirvas una imagen de 4000 px en un hueco de 400 px. Usa `srcset` + `sizes`.
3. **`width` y `height` siempre** → el navegador reserva el hueco y evitas saltos (CLS).
4. **`loading="lazy"`** en imágenes que no se ven al cargar. **Nunca** en la imagen principal (LCP).
5. La imagen principal con **`fetchpriority="high"`**.

## Archivos
- [`picture.html`](picture.html) — HTML listo para copiar.
- [`convertir.mjs`](convertir.mjs) — script Node con `sharp` que convierte una carpeta entera a WebP + AVIF en varios tamaños.

## Si usas un framework
- **Next.js**: `<Image />` ya hace todo esto. Activa AVIF con `images: { formats: ['image/avif', 'image/webp'] }` en `next.config.js`.
- **Astro**: `<Picture formats={['avif','webp']} />` de `astro:assets`.
- **CDN de imágenes** (Cloudinary, Imgix, Cloudflare Images): sirven el formato óptimo automáticamente.
