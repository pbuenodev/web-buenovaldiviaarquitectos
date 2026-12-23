# Proposal

## Why

Las fotos del sitio se ven con pérdida visible: textura borrada en fachadas, cielos y vegetación, y escalones de color en los cielos. La causa no es el formato AVIF sino su compresión: se generan con calidad 50, y la calidad no puede subir porque cada AVIF debe pesar 300 KB o menos (400 KB las de más de 1600 px). En un portafolio de arquitectura las fotos son el contenido. El usuario decidió (2026-12-23) priorizar la calidad sobre la velocidad de carga: calidad 85 y 1000 KB como peso máximo.

## What Changes

- Se sube la calidad de compresión de todas las fotos a 85, tanto en AVIF como en el WebP de respaldo. Se mantiene AVIF como formato principal con WebP de respaldo, porque a igual peso AVIF conserva más detalle.
- **BREAKING (spec)**: el peso máximo de cada versión AVIF pasa a ser 1000 KB, sin importar su ancho. Desaparecen el límite de 300 KB y la excepción de 400 KB para las de más de 1600 px. La única excepción es la lámina de Casa San Cristóbal de la portada: puede pesar hasta 1200 KB, para que se siga sirviendo a 2560 px (a ese ancho y calidad 85 pesa unos 1105 KB). La eligió el usuario el 2026-12-23, en lugar de bajarla a 2000 px o de comprimir más la portada.
- La verificación de imágenes (`pnpm verificar:imagenes`) aplica el límite de 1000 KB y la excepción, que nombra a la lámina.
- Se recalcula el ancho máximo servido de cada lámina de la portada para que quepa en el límite: Lote 5 a 2880 px y las demás a 2560 px.
- El codificador AVIF trabaja con esfuerzo 3 en lugar de 4, para que el build desde cero quepa en los 20 minutos de Cloudflare Pages (a calidad 85 tardaba 21 min 36 s). Pesa lo mismo y la calidad no cambia visiblemente.
- Se actualiza la documentación del README sobre calidad, pesos, tiempo de build y caché de Cloudflare.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `imagenes`: el requisito «Peso máximo» pasa de 300 KB a 1000 KB para cada versión AVIF, con una excepción de 1200 KB para la lámina de Casa San Cristóbal de la portada.

## Impact

- Código: `astro.config.mjs` (esfuerzo AVIF), `src/components/Foto.astro` (calidades), `src/config/portada.ts` (anchos por lámina), `scripts/verificar-imagenes.mjs`.
- Documentación: `README.md` (comandos, sección de imágenes y «Portada del inicio»).
- Carga: las páginas pesan bastante más. Una ficha a 1600 px baja AVIF de hasta unos 650 KB por foto (hoy unos 185 KB). Cada lámina de la portada pesa unos 640–930 KB, y San Cristóbal unos 1105 KB (hoy unos 300–390 KB). La carga diferida y el `sizes` por pantalla no cambian, así que un teléfono sigue bajando versiones más chicas.
- Portada: Lote 4 y Central Tráfico bajan de 2880 a 2560 px.
- Build: la calidad mayor lo hace más lento y el esfuerzo 3 lo compensa. Sin dependencias nuevas.
- Memoria del proyecto: la excepción de 400 KB del verificador deja de existir.
