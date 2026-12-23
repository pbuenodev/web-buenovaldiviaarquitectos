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
 * densidad, sin que su AVIF más ancha pase el límite de `pnpm verificar:imagenes` (1000 KB; 1200 KB San Cristóbal, la
 * única excepción, en `scripts/verificar-imagenes.mjs`). Medido el 23 de diciembre de 2026 a calidad 85 y esfuerzo 3: Lote 5
 * pesa 896 KB a 2880 px y se sirve a ese ancho. Los pesos a 2880 px de las demás se midieron con esfuerzo 4 (difieren ~2 %).
 */
export const ANCHO_MAXIMO_PORTADA = 2880;
export const anchoMaximoPortada: Record<string, number> = {
  '00-bosque-golf-el-condominio': 2560, // 1332 KB a 2880 px; 902 KB a 2560
  '01-bosque-golf-lote-4': 2560, // 1063 KB a 2880 px; 745 KB a 2560
  '02-casa-san-cristobal': 2560, // 1637 KB a 2880 px; 1093 KB a 2560, bajo su límite de 1200
  '03-edificio-central-trafico-alameda': 2560, // 1193 KB a 2880 px; 870 KB a 2560
};

export function anchoMaximoDe(archivo: string): number {
  return anchoMaximoPortada[sinExtension(archivo)] ?? ANCHO_MAXIMO_PORTADA;
}
