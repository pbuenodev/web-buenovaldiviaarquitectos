import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { importarObra, importarPortada, revisarRepetidas } from '../../scripts/importar-obras.mjs';

let base: string;
let opciones: { entrega: string; destino: string; manifiestos: string; portada: string; destinoPortada: string; fotos: boolean };

const ORIGEN = 'Casa de Prueba';
const carpeta = () => join(opciones.entrega, ORIGEN);

// Cada semilla da un mosaico de bloques distinto, así que su huella también lo es. La misma semilla
// en otro tamaño es la misma imagen, como las repetidas de la entrega real.
async function foto(ancho: number, alto: number, semilla = 1) {
  let x = semilla * 2654435761;
  const azar = () => ((x = (x * 1103515245 + 12345) >>> 0) >>> 16) & 255;
  const bloques = Buffer.from(Array.from({ length: 16 * 12 * 3 }, azar));
  return sharp(bloques, { raw: { width: 16, height: 12, channels: 3 } })
    .resize(ancho, alto, { kernel: 'nearest' })
    .webp({ quality: 90 })
    .toBuffer();
}

const manifiesto = (slug = 'casa-prueba', extra: object = {}) =>
  writeFile(
    join(opciones.manifiestos, `${slug}.json`),
    JSON.stringify({
      origen: ORIGEN,
      nombre: 'Casa de Prueba',
      ciudad: 'Por confirmar',
      ubicacion: 'Por confirmar',
      categoria: 'casas',
      pendientes: ['ciudad', 'ubicacion'],
      orden: 7,
      ...extra,
    }),
  );

const crear = async (nombre: string, ancho = 1200, alto = 800, semilla = Number.parseInt(nombre, 10) + 1, dir = carpeta()) => {
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, nombre), await foto(ancho, alto, semilla));
};

const medidas = async (ruta: string) => {
  const { width, height } = await sharp(ruta).metadata();
  return [width, height];
};

beforeEach(async () => {
  base = await mkdtemp(join(tmpdir(), 'importar-'));
  opciones = {
    entrega: join(base, 'entrega'),
    destino: join(base, 'destino'),
    manifiestos: join(base, 'manifiestos'),
    portada: join(base, 'portada.json'),
    destinoPortada: join(base, 'assets-portada'),
    // Las pruebas de siempre traen las fotos de la entrega; las de «solo datos» lo apagan.
    fotos: true,
  };
  await mkdir(carpeta(), { recursive: true });
  await mkdir(opciones.manifiestos, { recursive: true });
  await writeFile(join(carpeta(), '.DS_Store'), 'x');
});

afterEach(() => rm(base, { recursive: true, force: true }));

describe('importarObra', () => {
  it('renumera sin huecos por número de archivo y la primera foto es la portada', async () => {
    await crear('02.webp');
    await crear('00.webp', 4096, 3072);
    await crear('09.webp');
    await manifiesto();
    await importarObra('casa-prueba', opciones);

    const destino = join(opciones.destino, 'casa-prueba');
    expect((await readdir(destino)).sort()).toEqual(['foto-01.webp', 'foto-02.webp', 'foto-03.webp', 'index.yaml']);
    expect(await medidas(join(destino, 'foto-01.webp'))).toEqual([2000, 1500]);

    const yaml = await readFile(join(destino, 'index.yaml'), 'utf8');
    expect(yaml).toContain('orden: 7\n');
    expect(yaml).toContain('portada: foto-01\n');
    expect(yaml).toContain('ciudad: "Por confirmar" # PREGUNTA ABIERTA');
    expect(yaml).not.toContain('carrusel');
    expect(yaml).not.toContain('album');
  });

  it('lee el origen dentro de una subcarpeta y escribe el álbum', async () => {
    const lote = join(opciones.entrega, 'Condominio - Marbella', 'Lote 3');
    await crear('00.webp', 1200, 800, 1, lote);
    await manifiesto('casa-prueba', { origen: 'Condominio - Marbella/Lote 3', orden: 3, album: 'condominio-prueba' });
    await importarObra('casa-prueba', opciones);

    const yaml = await readFile(join(opciones.destino, 'casa-prueba', 'index.yaml'), 'utf8');
    expect(yaml).toContain('orden: 3\n');
    expect(yaml).toContain('album: condominio-prueba\n');
  });

  it('falla si falta el orden o no es entero', async () => {
    await crear('00.webp');
    await manifiesto('casa-prueba', { orden: undefined });
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow('falta "orden"');
    await manifiesto('casa-prueba', { orden: '4' });
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow('"orden" debe ser un entero');
  });

  it('una reescalada en reescaladas/<origen>/ con el mismo nombre sustituye a la de la carpeta', async () => {
    await crear('00.webp', 1448, 1086);
    await crear('00.webp', 2880, 2160, 1, join(opciones.entrega, 'reescaladas', ORIGEN));
    await manifiesto();
    await importarObra('casa-prueba', opciones);

    expect(await medidas(join(opciones.destino, 'casa-prueba', 'foto-01.webp'))).toEqual([2000, 1500]);
  });

  it('falla nombrando el archivo si no sigue el patrón', async () => {
    await crear('00.webp');
    await crear('IMG_0001.webp', 1200, 800, 5);
    await manifiesto();
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow('IMG_0001.webp');
  });

  it('falla si un número se repite', async () => {
    await crear('01.webp');
    await crear('001.webp', 1200, 800, 9);
    await manifiesto();
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow('repetido');
  });

  it('falla si la carpeta no tiene fotos', async () => {
    await manifiesto();
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow('no tiene fotos');
  });
});

describe('texto, álbum sin fotos y secuencia', () => {
  it('escribe el texto de la obra en su index.yaml', async () => {
    await crear('00.webp');
    await manifiesto('casa-prueba', { texto: 'Vivienda unifamiliar, 128 m² construidos' });
    await importarObra('casa-prueba', opciones);
    const yaml = await readFile(join(opciones.destino, 'casa-prueba', 'index.yaml'), 'utf8');
    expect(yaml).toContain('texto: "Vivienda unifamiliar, 128 m² construidos"\n');
  });

  it('falla si el texto está vacío', async () => {
    await crear('00.webp');
    await manifiesto('casa-prueba', { texto: ' ' });
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow(/casa-prueba.*texto/);
  });

  it('un álbum sin origen escribe solo sus datos con portadaDe y borra las fotos viejas', async () => {
    const vieja = join(opciones.destino, 'condominio');
    await mkdir(vieja, { recursive: true });
    await writeFile(join(vieja, 'foto-01.webp'), await foto(100, 100));
    await manifiesto('condominio', { origen: undefined, portadaDe: 'fotos-generales' });
    await importarObra('condominio', opciones);

    expect(await readdir(vieja)).toEqual(['index.yaml']);
    const yaml = await readFile(join(vieja, 'index.yaml'), 'utf8');
    expect(yaml).toContain('portadaDe: fotos-generales\n');
    expect(yaml).not.toContain('portada:');
  });

  it('falla si no hay ni origen ni portadaDe, o si hay ambos', async () => {
    await manifiesto('condominio', { origen: undefined });
    await expect(importarObra('condominio', opciones)).rejects.toThrow(/condominio.*origen/);
    await manifiesto('condominio', { portadaDe: 'fotos-generales' });
    await expect(importarObra('condominio', opciones)).rejects.toThrow(/condominio.*se excluyen/);
  });

  it('la revisión de repetidas salta los álbumes sin fotos', async () => {
    await crear('00.webp');
    await manifiesto('casa-prueba');
    await manifiesto('condominio', { origen: undefined, portadaDe: 'casa-prueba' });
    await expect(revisarRepetidas(['casa-prueba', 'condominio'], opciones)).resolves.toBeUndefined();
  });

  it('secuencia ordena las fotos sin renombrar la entrega', async () => {
    await crear('00.webp', 1200, 800);
    await crear('01.webp', 800, 1200);
    await crear('02.webp', 1000, 800);
    await manifiesto('casa-prueba', { secuencia: ['02.webp', '00.webp', '01.webp'] });
    await importarObra('casa-prueba', opciones);
    const destino = join(opciones.destino, 'casa-prueba');
    expect(await medidas(join(destino, 'foto-01.webp'))).toEqual([1000, 800]);
    expect(await medidas(join(destino, 'foto-02.webp'))).toEqual([1200, 800]);
    expect(await medidas(join(destino, 'foto-03.webp'))).toEqual([800, 1200]);
  });

  it('falla si secuencia no nombra exactamente las fotos de la carpeta', async () => {
    await crear('00.webp');
    await crear('01.webp');
    await manifiesto('casa-prueba', { secuencia: ['00.webp', '07.webp'] });
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow(/secuencia.*faltan 01\.webp.*no existen 07\.webp/);
  });
});

describe('fotos repetidas', () => {
  it('un par declarado deja una sola foto: la mayor, en la posición del número menor', async () => {
    await crear('00.webp', 576, 324, 1);
    await crear('01.webp', 1200, 800, 2);
    await crear('07.webp', 1024, 576, 1);
    await manifiesto('casa-prueba', { repetidas: [['00.webp', '07.webp']] });
    await revisarRepetidas(['casa-prueba'], opciones);
    await importarObra('casa-prueba', opciones);

    const destino = join(opciones.destino, 'casa-prueba');
    expect((await readdir(destino)).filter((n) => n.endsWith('.webp'))).toEqual(['foto-01.webp', 'foto-02.webp']);
    expect(await medidas(join(destino, 'foto-01.webp'))).toEqual([1024, 576]);
    expect(await medidas(join(destino, 'foto-02.webp'))).toEqual([1200, 800]);
  });

  it('una repetida no declarada hace fallar nombrando ambos archivos', async () => {
    await crear('00.webp', 576, 324, 1);
    await crear('07.webp', 1024, 576, 1);
    await manifiesto();
    await expect(revisarRepetidas(['casa-prueba'], opciones)).rejects.toThrow(
      /Casa de Prueba\/00\.webp\s+=\s+Casa de Prueba\/07\.webp/,
    );
  });

  it('una repetida entre obras distintas falla aunque una obra la declare', async () => {
    await crear('00.webp', 1200, 800, 1);
    await crear('00.webp', 600, 400, 1, join(opciones.entrega, 'Otra Casa'));
    await manifiesto('casa-prueba', { repetidas: [['00.webp', '00.webp']] });
    await manifiesto('otra-casa', { origen: 'Otra Casa' });
    await expect(revisarRepetidas(['casa-prueba', 'otra-casa'], opciones)).rejects.toThrow('Otra Casa/00.webp');
  });

  it('fotos distintas no se toman por repetidas', async () => {
    for (let i = 0; i < 6; i++) await crear(`0${i}.webp`, 1200, 800, i + 10);
    await manifiesto();
    await expect(revisarRepetidas(['casa-prueba'], opciones)).resolves.toBeUndefined();
  });

  it('falla si el par declarado no es la misma foto', async () => {
    await crear('00.webp', 1200, 800, 1);
    await crear('01.webp', 1200, 800, 2);
    await manifiesto('casa-prueba', { repetidas: [['00.webp', '01.webp']] });
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow('no son la misma foto');
  });
});

describe('portada elegida en el manifiesto', () => {
  const destino = () => join(opciones.destino, 'casa-prueba');

  it('con --fotos escribe la portada elegida', async () => {
    await crear('00.webp');
    await crear('01.webp');
    await crear('02.webp');
    await manifiesto('casa-prueba', { portada: 'foto-02' });
    await importarObra('casa-prueba', opciones);
    expect(await readFile(join(destino(), 'index.yaml'), 'utf8')).toContain('portada: foto-02\n');
  });

  it('sin --fotos conserva la portada elegida', async () => {
    await mkdir(destino(), { recursive: true });
    for (const n of ['foto-01.webp', 'foto-02.webp']) await writeFile(join(destino(), n), await foto(200, 150));
    await manifiesto('casa-prueba', { portada: 'foto-02' });
    await importarObra('casa-prueba', { ...opciones, fotos: false });
    expect(await readFile(join(destino(), 'index.yaml'), 'utf8')).toContain('portada: foto-02\n');
  });

  it('falla nombrando la obra y el archivo si la portada elegida no existe, sin borrar nada', async () => {
    await mkdir(destino(), { recursive: true });
    await writeFile(join(destino(), 'foto-01.webp'), await foto(200, 150));
    await crear('00.webp');
    await manifiesto('casa-prueba', { portada: 'foto-30' });
    await expect(importarObra('casa-prueba', { ...opciones, fotos: false })).rejects.toThrow(/casa-prueba.*foto-30/);
    await expect(importarObra('casa-prueba', opciones)).rejects.toThrow(/casa-prueba.*foto-30/);
    expect(await readdir(destino())).toEqual(['foto-01.webp']);
  });

  it('sin el campo, la portada es la primera foto', async () => {
    await crear('00.webp');
    await crear('01.webp');
    await manifiesto();
    await importarObra('casa-prueba', opciones);
    expect(await readFile(join(destino(), 'index.yaml'), 'utf8')).toContain('portada: foto-01\n');
  });
});

describe('importarObra sin --fotos (solo datos)', () => {
  const destino = () => join(opciones.destino, 'casa-prueba');

  it('reescribe el index.yaml con la primera foto como portada y deja las fotos idénticas', async () => {
    await mkdir(destino(), { recursive: true });
    const [una, otra] = [await foto(1920, 1440, 1), await foto(1440, 1920, 2)];
    await writeFile(join(destino(), 'foto-01.webp'), una);
    await writeFile(join(destino(), 'foto-02.webp'), otra);
    await writeFile(join(destino(), 'index.yaml'), 'viejo\n');
    await manifiesto('casa-prueba', { texto: 'Casa nueva' });
    // Sin la entrega: el modo de datos no la necesita.
    await rm(opciones.entrega, { recursive: true, force: true });

    expect(await importarObra('casa-prueba', { ...opciones, fotos: false })).toEqual({ slug: 'casa-prueba', fotos: 2 });
    expect((await readdir(destino())).sort()).toEqual(['foto-01.webp', 'foto-02.webp', 'index.yaml']);
    expect((await readFile(join(destino(), 'foto-01.webp'))).equals(una)).toBe(true);
    expect((await readFile(join(destino(), 'foto-02.webp'))).equals(otra)).toBe(true);
    const yaml = await readFile(join(destino(), 'index.yaml'), 'utf8');
    expect(yaml).toContain('portada: foto-01\n');
    expect(yaml).toContain('texto: "Casa nueva"\n');
  });

  it('falla si la obra tiene origen y no tiene fotos, y pide --fotos', async () => {
    await crear('00.webp');
    await manifiesto();
    await expect(importarObra('casa-prueba', { ...opciones, fotos: false })).rejects.toThrow(/casa-prueba.*--fotos/);
  });

  it('en un álbum sin origen no borra nada', async () => {
    const carpetaAlbum = join(opciones.destino, 'condominio');
    await mkdir(carpetaAlbum, { recursive: true });
    await writeFile(join(carpetaAlbum, 'nota.txt'), 'x');
    await manifiesto('condominio', { origen: undefined, portadaDe: 'fotos-generales' });
    await importarObra('condominio', { ...opciones, fotos: false });

    expect((await readdir(carpetaAlbum)).sort()).toEqual(['index.yaml', 'nota.txt']);
    expect(await readFile(join(carpetaAlbum, 'index.yaml'), 'utf8')).toContain('portadaDe: fotos-generales\n');
  });
});

describe('importarPortada', () => {
  const PORTADA = '00 PARA LA PORTADA';
  const dirPortada = () => join(opciones.entrega, PORTADA);
  const declarar = (fotos: Record<string, string>) =>
    writeFile(opciones.portada, JSON.stringify({ origen: PORTADA, fotos }));

  beforeEach(async () => {
    await manifiesto();
    await manifiesto('otra-casa', { origen: 'Otra Casa' });
  });

  it('escribe NN-<slug>.webp en orden, con hasta 2880 px y aceptando dos fotos de una obra', async () => {
    await crear('00.webp', 4032, 3024, 1, dirPortada());
    await crear('01.webp', 3024, 4032, 2, dirPortada());
    await crear('02.webp', 1000, 750, 3, dirPortada());
    await crear('02.webp', 2880, 2160, 3, join(opciones.entrega, 'reescaladas', PORTADA));
    await declarar({ '00.webp': 'casa-prueba', '01.webp': 'otra-casa', '02.webp': 'otra-casa' });
    await mkdir(opciones.destinoPortada, { recursive: true });
    await writeFile(join(opciones.destinoPortada, '09-vieja.webp'), 'x');
    await importarPortada(opciones);

    expect((await readdir(opciones.destinoPortada)).sort()).toEqual(['00-casa-prueba.webp', '01-otra-casa.webp', '02-otra-casa.webp']);
    expect(await medidas(join(opciones.destinoPortada, '00-casa-prueba.webp'))).toEqual([2880, 2160]);
    expect(await medidas(join(opciones.destinoPortada, '01-otra-casa.webp'))).toEqual([2160, 2880]);
    expect(await medidas(join(opciones.destinoPortada, '02-otra-casa.webp'))).toEqual([2880, 2160]);
  });

  it('falla si una foto de la carpeta no tiene obra', async () => {
    await crear('00.webp', 1200, 800, 1, dirPortada());
    await crear('01.webp', 1200, 800, 2, dirPortada());
    await declarar({ '00.webp': 'casa-prueba' });
    await expect(importarPortada(opciones)).rejects.toThrow('01.webp no tiene obra');
  });

  it('falla si una foto declarada no existe', async () => {
    await crear('00.webp', 1200, 800, 1, dirPortada());
    await declarar({ '00.webp': 'casa-prueba', '03.webp': 'casa-prueba' });
    await expect(importarPortada(opciones)).rejects.toThrow('no existe 00 PARA LA PORTADA/03.webp');
  });

  it('falla si la obra no existe', async () => {
    await crear('00.webp', 1200, 800, 1, dirPortada());
    await declarar({ '00.webp': 'casa-inventada' });
    await expect(importarPortada(opciones)).rejects.toThrow('"casa-inventada", que no existe');
  });
});
