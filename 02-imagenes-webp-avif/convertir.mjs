// Convierte todas las imágenes de una carpeta a AVIF + WebP en varios anchos.
//
//   npm install sharp
//   node convertir.mjs ./imagenes-originales ./public/img
//
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const [entrada = "./originales", salida = "./optimizadas"] = process.argv.slice(2);
const ANCHOS = [480, 960, 1600];
const EXTENSIONES = /\.(jpe?g|png)$/i;

await mkdir(salida, { recursive: true });
const archivos = (await readdir(entrada)).filter((f) => EXTENSIONES.test(f));

for (const archivo of archivos) {
  const nombre = path.parse(archivo).name;
  const origen = path.join(entrada, archivo);

  for (const ancho of ANCHOS) {
    const base = sharp(origen).resize({ width: ancho, withoutEnlargement: true });

    await base.clone().avif({ quality: 50 }).toFile(path.join(salida, `${nombre}-${ancho}.avif`));
    await base.clone().webp({ quality: 75 }).toFile(path.join(salida, `${nombre}-${ancho}.webp`));
    // JPG de respaldo, también comprimido
    await base.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(salida, `${nombre}-${ancho}.jpg`));
  }
  console.log(`✔ ${archivo}`);
}

console.log(`\nListo: ${archivos.length} imágenes convertidas en ${salida}`);
