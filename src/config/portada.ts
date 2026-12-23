/**
 * Zona de cada foto de la portada que se conserva al recortarla para cubrir la pantalla (`object-position`).
 * La clave es el nombre del archivo en src/assets/portada/, sin extensión. Sin entrada, se conserva el centro.
 * Importa sobre todo en teléfono vertical, donde solo se ve una franja angosta de una foto horizontal.
 */
export const enfoquePortada: Record<string, string> = {
  // Valores fijados con capturas a 390 × 844 y 1440 × 900 (diciembre de 2026).
  '00-bosque-golf-el-condominio': '30% 50%', // la casa del frente, a la izquierda de la rotonda
  '01-bosque-golf-lote-4': '18% 50%', // el volumen de dos pisos, no el árbol del centro
  '02-casa-san-cristobal': '56% 50%', // la ventana en voladizo, no el árbol de su izquierda
  '03-edificio-central-trafico-alameda': '55% 50%', // las ventanas del segundo piso y el pórtico
  '05-bosque-golf-lote-5': '60% 50%', // el volumen alto de la casa, no el cielo ni la calle
};

export const ENFOQUE_POR_OMISION = '50% 50%';

const sinExtension = (archivo: string) => archivo.replace(/\.[^.]+$/, '');

export function enfoqueDe(archivo: string): string {
  return enfoquePortada[sinExtension(archivo)] ?? ENFOQUE_POR_OMISION;
}

/**
 * Ancho máximo que se sirve de cada foto de la portada. Lo más ancho posible, para que no se estire en pantallas de alta
 * densidad, sin que su AVIF más ancha pase los 400 KB (`pnpm verificar:imagenes`). Medido en diciembre de 2026: a 2880 px
 * las láminas ampliadas pesan 340–369 KB; San Cristóbal pesa 515 KB y queda en 2560 px (368 KB).
 */
export const ANCHO_MAXIMO_PORTADA = 2880;
export const anchoMaximoPortada: Record<string, number> = {
  '00-bosque-golf-el-condominio': 2560, // la aérea rehecha (22 de diciembre) pesa 440 KB a 2880 px
  '02-casa-san-cristobal': 2560,
};

export function anchoMaximoDe(archivo: string): number {
  return anchoMaximoPortada[sinExtension(archivo)] ?? ANCHO_MAXIMO_PORTADA;
}
