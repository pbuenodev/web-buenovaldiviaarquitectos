// Reglas del catálogo de obras. No depende de Astro para poder probarse de forma aislada.

export const CATEGORIAS = {
  casas: 'Casas',
  edificios: 'Edificios',
  comercial: 'Comercial',
  colegios: 'Colegios',
} as const;

export type Categoria = keyof typeof CATEGORIAS;

export interface DatosObra {
  nombre: string;
  ciudad: string;
  ubicacion: string;
  categoria: Categoria;
  orden: number;
  /** Texto breve bajo el título de la ficha: tipo, dirección y superficie. */
  texto?: string | undefined;
  portada?: string | undefined;
  /** Slug de la obra interna que presta su portada a un álbum sin fotos propias. */
  portadaDe?: string | undefined;
  /** Slug de la obra en cuyo álbum está esta obra (p. ej. un lote dentro de su condominio). */
  album?: string | undefined;
}

export interface FotoObra<I> {
  /** Nombre de archivo con extensión, p. ej. `exterior-01.webp`. */
  archivo: string;
  imagen: I;
}

export interface Obra<I> extends DatosObra {
  slug: string;
  fotos: FotoObra<I>[];
  fotoPortada: FotoObra<I>;
}

export interface Lamina<I> {
  obra: Obra<I>;
  foto: FotoObra<I>;
}

/** Ancho mínimo, en píxeles del archivo de origen, para mostrar una foto a todo el ancho. */
export const ANCHO_MINIMO_COMPLETO = 900;

const sinExtension = (archivo: string) => archivo.replace(/\.[^.]+$/, '');

function buscarFoto<I>(obra: { slug: string; fotos: FotoObra<I>[] }, nombre: string, campo: string): FotoObra<I> {
  const foto = obra.fotos.find((f) => f.archivo === nombre || sinExtension(f.archivo) === nombre);
  if (!foto) {
    throw new Error(`Obra "${obra.slug}": el archivo "${nombre}" indicado en "${campo}" no existe en su carpeta.`);
  }
  return foto;
}

/**
 * Une los datos de cada obra con sus fotos, valida que estén completas y las
 * devuelve ordenadas por `orden`. Una obra con álbum puede no tener fotos propias:
 * entonces toma la portada de la obra interna que indica `portadaDe`.
 */
export function armarCatalogo<I>(
  entradas: { slug: string; datos: DatosObra }[],
  fotosPorSlug: Map<string, FotoObra<I>[]>,
): Obra<I>[] {
  const vistos = new Set<string>();
  const conFotos = entradas.map(({ slug, datos }) => {
    if (vistos.has(slug)) throw new Error(`Slug repetido en el catálogo: "${slug}".`);
    vistos.add(slug);
    if (datos.texto !== undefined && datos.texto.trim() === '') throw new Error(`Obra "${slug}": "texto" está vacío.`);

    const fotos = [...(fotosPorSlug.get(slug) ?? [])].sort((a, b) =>
      a.archivo.localeCompare(b.archivo, 'es', { numeric: true }),
    );
    const primera = fotos[0];
    if (primera && datos.portadaDe !== undefined) {
      throw new Error(`Obra "${slug}": tiene fotos propias, así que no puede tomar la portada de otra ("portadaDe").`);
    }
    const fotoPortada = primera && (datos.portada ? buscarFoto({ slug, fotos }, datos.portada, 'portada') : primera);
    return { ...datos, slug, fotos, fotoPortada };
  });

  validarAlbumes(conFotos);
  // Los álbumes sin fotos propias toman la portada de una de sus obras internas.
  const obras = conFotos.map((obra) => {
    if (obra.fotoPortada) return { ...obra, fotoPortada: obra.fotoPortada };
    const internas = conFotos.filter((o) => o.album === obra.slug);
    if (internas.length === 0) throw new Error(`Obra "${obra.slug}": su carpeta no contiene ninguna fotografía.`);
    const prestadora = internas.find((o) => o.slug === obra.portadaDe);
    if (!prestadora?.fotoPortada) {
      throw new Error(
        `Obra "${obra.slug}": no tiene fotos propias y "portadaDe" debe nombrar una obra de su álbum (${internas.map((o) => o.slug).join(', ')}).`,
      );
    }
    return { ...obra, fotoPortada: prestadora.fotoPortada };
  });
  return obras.sort((a, b) => a.orden - b.orden || a.slug.localeCompare(b.slug));
}

/** Los álbumes tienen un solo nivel y deben apuntar a una obra existente distinta de la propia. */
function validarAlbumes(obras: { slug: string; album?: string | undefined }[]) {
  const porSlug = new Map(obras.map((o) => [o.slug, o]));
  for (const obra of obras) {
    if (obra.album === undefined) continue;
    if (obra.album === obra.slug) throw new Error(`Obra "${obra.slug}": no puede estar en su propio álbum.`);
    const madre = porSlug.get(obra.album);
    if (!madre) throw new Error(`Obra "${obra.slug}": el álbum "${obra.album}" no corresponde a ninguna obra.`);
    if (madre.album !== undefined) {
      throw new Error(
        `Obra "${obra.slug}": su álbum "${madre.slug}" está a su vez en el álbum "${madre.album}"; los álbumes tienen un solo nivel.`,
      );
    }
  }
}

/** Obras que se muestran en la grilla del inicio: las que no están dentro del álbum de otra. */
export function obrasDeLaGrilla<I>(obras: Obra<I>[]): Obra<I>[] {
  return obras.filter((obra) => obra.album === undefined);
}

/** Obras dentro del álbum de `slug`, en el orden del catálogo. */
export function obrasDelAlbum<I>(obras: Obra<I>[], slug: string): Obra<I>[] {
  return obras.filter((obra) => obra.album === slug);
}

/** Obra que sigue a `slug` en el orden del catálogo; desde la última vuelve a la primera. */
export function obraSiguiente<I>(obras: Obra<I>[], slug: string): Obra<I> {
  const indice = obras.findIndex((o) => o.slug === slug);
  if (indice === -1) throw new Error(`No existe la obra "${slug}".`);
  return obras[(indice + 1) % obras.length]!;
}

/**
 * Láminas de la portada del inicio: sus fotos propias, en el orden de su nombre de archivo.
 * Cada archivo se llama `NN-<slug>`, donde `<slug>` es la obra de la foto (da su texto alternativo).
 */
export function laminasPortada<I>(fotos: FotoObra<I>[], obras: Obra<I>[]): Lamina<I>[] {
  if (fotos.length === 0) {
    throw new Error('La portada no tiene fotografías: src/assets/portada/ está vacía (copia allí fotos del catálogo como NN-<slug>.webp; ver README).');
  }
  return [...fotos]
    .sort((a, b) => a.archivo.localeCompare(b.archivo, 'es', { numeric: true }))
    .map((foto) => {
      const slug = /^\d{2,3}-(.+)$/.exec(sinExtension(foto.archivo))?.[1];
      if (!slug) throw new Error(`Portada: el archivo "${foto.archivo}" no sigue el patrón NN-<slug>.`);
      const obra = obras.find((o) => o.slug === slug);
      if (!obra) throw new Error(`Portada: el archivo "${foto.archivo}" nombra la obra "${slug}", que no existe.`);
      return { obra, foto };
    });
}

/** Las fotos verticales o de baja resolución se muestran angostas y centradas. */
export function esAngosta(medidas: { width: number; height: number }, anchoMinimo = ANCHO_MINIMO_COMPLETO): boolean {
  return medidas.height > medidas.width || medidas.width < anchoMinimo;
}

/** Ancho máximo, en píxeles, que el sitio sirve de una foto de ficha (ver Foto.astro). */
export const ANCHO_SERVIDO = 1600;

export interface FilaDeFotos {
  /** Posiciones de las fotos de la fila, en su orden. */
  fotos: number[];
  /** Proporción ancho/alto de cada foto de la fila. */
  proporciones: number[];
  /** Ancho máximo de la fila, en px, para que ninguna foto se amplíe más allá de su tamaño servido. */
  anchoMaximo: number;
}

/**
 * Agrupa las fotos de una ficha de a dos por fila. Las dos de una fila se muestran a la misma altura, así que cada una
 * ocupa un ancho proporcional a su proporción; la fila no supera el ancho con el que la foto más baja llega a su tamaño
 * servido. Una fila con una sola foto (la última, si son impares) no supera el ancho servido de esa foto.
 */
export function filasDeFotos(medidas: { width: number; height: number }[], hueco: number, anchoServido = ANCHO_SERVIDO): FilaDeFotos[] {
  const filas: FilaDeFotos[] = [];
  for (let i = 0; i < medidas.length; i += 2) {
    const fotos = [i, i + 1].filter((j) => j < medidas.length);
    const servidas = fotos.map((j) => {
      const { width, height } = medidas[j]!;
      const ancho = Math.min(width, anchoServido);
      return { ancho, alto: (ancho * height) / width };
    });
    const proporciones = servidas.map((s) => s.ancho / s.alto);
    const altoMaximo = Math.min(...servidas.map((s) => s.alto));
    const anchoMaximo =
      fotos.length === 1
        ? servidas[0]!.ancho
        : Math.floor(altoMaximo * proporciones.reduce((a, b) => a + b, 0) + hueco);
    filas.push({ fotos, proporciones, anchoMaximo });
  }
  return filas;
}
