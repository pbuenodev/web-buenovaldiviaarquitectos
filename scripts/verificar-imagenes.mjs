#!/usr/bin/env node
// Falla si alguna imagen AVIF generada en dist/ supera el peso máximo, el mismo para cualquier ancho,
// salvo las láminas de EXCEPCIONES.
// Uso: node scripts/verificar-imagenes.mjs [límite en KB]   (por defecto 1000)
import { readdir, stat } from 'node:fs/promises';
import { basename, join, relative } from 'node:path';
import sharp from 'sharp';

const DIST = new URL('../dist/', import.meta.url).pathname;
const limiteKB = Number(process.argv[2] ?? 1000);
/**
 * Láminas con un límite propio, por prefijo del nombre que genera Astro (`<nombre>.<hash>_<hash>.avif`).
 * San Cristóbal pesa unos 1093 KB a 2560 px y calidad 85: el usuario prefirió esta excepción (23 de diciembre de 2026)
 * a servirla a 2000 px o comprimir más la portada.
 */
const EXCEPCIONES = { '02-casa-san-cristobal.': 1200 };
const limiteDe = (nombre) =>
  Object.entries(EXCEPCIONES).find(([prefijo]) => nombre.startsWith(prefijo))?.[1] ?? limiteKB;

async function* archivos(carpeta) {
  for (const entrada of await readdir(carpeta, { withFileTypes: true })) {
    const ruta = join(carpeta, entrada.name);
    if (entrada.isDirectory()) yield* archivos(ruta);
    else yield ruta;
  }
}

let total = 0;
let mayor = 0;
const excedidas = [];
try {
  for await (const ruta of archivos(DIST)) {
    if (!ruta.endsWith('.avif')) continue;
    total++;
    const kb = (await stat(ruta)).size / 1024;
    mayor = Math.max(mayor, kb);
    const limite = limiteDe(basename(ruta));
    if (kb > limite) excedidas.push([relative(DIST, ruta), kb, (await sharp(ruta).metadata()).width, limite]);
  }
} catch (error) {
  if (error.code === 'ENOENT') {
    console.error('No existe dist/. Ejecuta primero `pnpm build`.');
    process.exit(1);
  }
  throw error;
}

if (total === 0) {
  console.error('No se encontró ninguna imagen AVIF en dist/.');
  process.exit(1);
}

if (excedidas.length > 0) {
  console.error(`${excedidas.length} de ${total} imágenes AVIF superan su límite:`);
  for (const [ruta, kb, ancho, limite] of excedidas.sort((a, b) => b[1] - a[1])) {
    console.error(`  ${kb.toFixed(0)} KB (límite ${limite} KB, ${ancho} px)  ${ruta}`);
  }
  process.exit(1);
}

console.log(`${total} imágenes AVIF, la mayor de ${mayor.toFixed(0)} KB (límite ${limiteKB} KB; ${Object.entries(EXCEPCIONES).map(([n, kb]) => `${n.slice(0, -1)} ${kb} KB`).join(', ')}).`);
