import { mkdir, mkdtemp, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

// Las fotos ya no pasan todas por `pnpm importar`, que las reducía y les quitaba los metadatos:
// esta prueba vigila las fuentes que quedan en el repositorio, vengan de donde vengan.
const RAIZ = fileURLToPath(new URL('../../', import.meta.url));
const LADO_MAXIMO = { obra: 2000, portada: 2880 } as const;
const EXTENSION = /\.(webp|avif|jpe?g|png)$/i;

type Tipo = keyof typeof LADO_MAXIMO;

/** Problemas de una foto de origen: metadatos (EXIF o XMP) o lado mayor sobre el límite de su tipo. */
async function revisarFoto(ruta: string, tipo: Tipo): Promise<string[]> {
  const { width = 0, height = 0, exif, xmp } = await sharp(ruta).metadata();
  const problemas: string[] = [];
  if (exif) problemas.push(`${ruta}: lleva metadatos EXIF`);
  if (xmp) problemas.push(`${ruta}: lleva metadatos XMP`);
  const lado = Math.max(width, height);
  if (lado > LADO_MAXIMO[tipo]) problemas.push(`${ruta}: su lado mayor es de ${lado} px, con límite de ${LADO_MAXIMO[tipo]}`);
  return problemas;
}

async function fotosDe(carpeta: string): Promise<string[]> {
  return (await readdir(carpeta)).filter((n) => EXTENSION.test(n)).sort().map((n) => join(carpeta, n));
}

async function fotosDelSitio(raiz: string): Promise<[string, Tipo][]> {
  const obras = join(raiz, 'src/content/obras');
  const fotos: [string, Tipo][] = [];
  for (const entrada of await readdir(obras, { withFileTypes: true })) {
    if (entrada.isDirectory()) for (const f of await fotosDe(join(obras, entrada.name))) fotos.push([f, 'obra']);
  }
  for (const f of await fotosDe(join(raiz, 'src/assets/portada'))) fotos.push([f, 'portada']);
  return fotos;
}

describe('fotos de origen del sitio', () => {
  it('ninguna lleva metadatos ni pasa su lado mayor permitido', async () => {
    const fotos = await fotosDelSitio(RAIZ);
    expect(fotos.length).toBeGreaterThan(0);
    const problemas = (await Promise.all(fotos.map(([ruta, tipo]) => revisarFoto(ruta, tipo)))).flat();
    expect(problemas).toEqual([]);
  });
});

describe('revisarFoto', () => {
  let carpeta: string;
  const imagen = (ancho: number, alto: number) =>
    sharp({ create: { width: ancho, height: alto, channels: 3, background: '#7a8a99' } });

  beforeAll(async () => {
    carpeta = await mkdtemp(join(tmpdir(), 'fotos-origen-'));
    await mkdir(carpeta, { recursive: true });
  });
  afterAll(() => rm(carpeta, { recursive: true, force: true }));

  it('falla con una foto de obra de 4032 px y dice su medida', async () => {
    const ruta = join(carpeta, 'grande.webp');
    await imagen(4032, 3024).webp().toFile(ruta);
    expect(await revisarFoto(ruta, 'obra')).toEqual([`${ruta}: su lado mayor es de 4032 px, con límite de 2000`]);
  });

  it('falla con una foto que lleva EXIF con ubicación', async () => {
    const ruta = join(carpeta, 'ubicacion.webp');
    await imagen(1920, 1440)
      .withExif({ IFD0: { Make: 'Camara' }, IFD3: { GPSLatitudeRef: 'S', GPSLatitude: '33/1 26/1 0/1' } })
      .webp()
      .toFile(ruta);
    expect(await revisarFoto(ruta, 'obra')).toEqual([`${ruta}: lleva metadatos EXIF`]);
  });

  it('acepta una lámina de portada de 2880 px y una foto de obra de 1920 px', async () => {
    const lamina = join(carpeta, 'lamina.webp');
    const obra = join(carpeta, 'obra.webp');
    await imagen(2880, 2160).webp().toFile(lamina);
    await imagen(1920, 1440).webp().toFile(obra);
    expect(await revisarFoto(lamina, 'portada')).toEqual([]);
    expect(await revisarFoto(obra, 'obra')).toEqual([]);
  });
});
