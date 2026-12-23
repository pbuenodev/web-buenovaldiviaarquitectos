# Design

## Context

- `src/components/Foto.astro` genera, con el servicio sharp de Astro, AVIF y WebP en los anchos 480, 800, 1200, 1600, 2000 y 2560, más el del origen. No pasa del origen ni de `anchoMaximo`. Las calidades son fijas: `{ avif: 50, webp: 72 }`.
- La portada (`Portada.astro`) pasa a `Foto` el `anchoMaximo` de cada lámina, que sale de `anchoMaximoDe` en `src/config/portada.ts`. Por omisión es 2880 px, y 2560 px para la aérea del condominio y San Cristóbal.
- `scripts/verificar-imagenes.mjs` aplica 300 KB hasta 1600 px y 400 KB a las más anchas. Los límites se pueden pasar por argumentos.
- Las fotos de origen ya son WebP (calidad 85 o 90, y las láminas ampliadas con Real-ESRGAN), así que cada versión servida es una segunda compresión.

Mediciones con sharp. Peso de la AVIF en KB, con submuestreo de color 4:2:0, que es el que usa hoy el sitio:

| Foto | q50 | q65 | q75 | q85 |
|---|---|---|---|---|
| Fichas a 1600 px (las más pesadas) | 185 | 292–331 | 395–559 | 569–645 |
| Portada, Lote 5: 2880 / 2560 | — / — | 479 / 346 | — | 889 / 643 |
| Portada, Lote 4: 2880 / 2560 | 353 / 253 | 598 / 409 | 812 / — | 1063 / 742 |
| Portada, Central Tráfico: 2880 / 2560 | 390 / 287 | 652 / 462 | — | 1193 / 856 |
| Portada, aérea del condominio: 2880 / 2560 | 428 / 313 | 724–750 / 519 | 1006 / — | 1332 / 928 |
| Portada, San Cristóbal: 2880 / 2560 / 2000 | 508 / 368 / 253 | 870–883 / 606 / — | 1243 / — / — | 1637 / 1105 / 758 |

(Los resultados difieren en un 3–4 % entre corridas.)

## Goals / Non-Goals

**Goals:**
- Una sola calidad en todo el sitio: 85.
- Servir cada lámina de la portada al mayor ancho que quepa en su límite.

**Non-Goals:**
- Recomprimir o rescatar las fotos de origen. Su retoque se hace en el Rescatador, y `pnpm importar` sigue escribiendo WebP 85.
- Cambiar los anchos generados, el `sizes`, la carga diferida o la prioridad de la primera lámina.

## Decisions

**D1. Se mantiene AVIF con WebP de respaldo.** Es la práctica recomendada para fotos: a igual peso, AVIF conserva más detalle que WebP o JPEG. La pérdida que se ve viene de la calidad 50, no del formato. Se descarta servir solo WebP: con la misma calidad pesa bastante más, sin verse mejor.

**D2. Calidad 85 en AVIF y en WebP, en todo el sitio.** La eligió el usuario. A 85 casi no quedan artefactos de compresión, y la imagen queda limitada por la foto de origen. Con una sola calidad `Foto` no necesita una opción por componente, y la portada no se comprime distinto que las fichas.

**D3. Límite de 1000 KB con excepción para San Cristóbal (hasta 1200 KB).** A calidad 85, las fichas quedan bajo 650 KB a 1600 px. En la portada:
- Lote 5 cabe a 2880 px (889 KB).
- Lote 4 (742), Central Tráfico (856) y la aérea del condominio (928) caben a 2560 px.
- San Cristóbal pesa 1105 KB a 2560 px.

El usuario eligió (2026-12-23) una excepción de peso para esa lámina, para no bajarla a 2000 px (758 KB) ni comprimir más la portada. El tope de la excepción es 1200 KB, que deja un margen de unos 8 % sobre lo medido por las variaciones entre corridas.

**D4. La excepción vive en el verificador, por nombre de lámina.** `verificar-imagenes.mjs` tiene un límite por omisión de 1000 KB, que se puede pasar como argumento, y una tabla de excepciones por prefijo de nombre de archivo: `02-casa-san-cristobal.` con 1200 KB. Astro genera los archivos como `<nombre>.<hash>_<hash>.avif`. Ninguna foto de ficha empieza con `NN-<slug>.`, así que el prefijo solo alcanza a la lámina. El mensaje de error nombra el archivo, su peso, su ancho y su límite. Se descartó poner el límite en `src/config/portada.ts`: obligaría al script a importar TypeScript, y hoy el verificador corre con Node sin compilar.

**D5. Anchos de la portada en `anchoMaximoPortada`.** Lote 5 usa el valor por omisión, 2880 px. Las otras cuatro láminas se fijan en 2560 px, cada una con un comentario de su peso medido. Si en el futuro una lámina pasa el límite a 2560 px, la regla del README es preguntar antes de bajarla o de agregar otra excepción.

**D6. Esfuerzo AVIF 3 en el servicio de imágenes.** Con calidad 85, el build desde cero tardó 21 min 36 s, y Cloudflare Pages corta los builds a los 20 minutos. La caché de build de Pages guarda `node_modules/.astro`, pero el primer build, y el que viene después de 7 días sin builds, parte de cero. Se midieron 10 fotos (las 5 láminas y las 5 fichas más pesadas, con todos sus anchos) a calidad 85:

| Esfuerzo | Tiempo | Pesos mayores | Fidelidad (San Cristóbal / Los Muermos) |
|---|---|---|---|
| 4 (el de sharp por omisión) | 398 s | 419–1105 KB | 41,94 / 40,69 dB |
| 3 | 75 s | 413–1093 KB | 41,58 / 40,15 dB |
| 2 | 46 s | 411–1094 KB | 41,50 / 40,08 dB |

Se elige el esfuerzo 3, en `astro.config.mjs` (`image.service.config.avif.effort`): codifica unas 5 veces más rápido, pesa lo mismo y la diferencia de fidelidad (unos 0,5 dB) no se ve a calidad 85. El 2 ahorra poco más y pierde algo más de fidelidad. Lo eligió el usuario el 2026-12-23. Ponerlo en el servicio afecta a todas las imágenes, que es lo que se busca, y no requiere tocar `Foto.astro`. Además, el usuario activará la caché de build en el panel de Cloudflare.

**D7. Submuestreo de color 4:2:0, sin cambios.** Con 4:4:4 la AVIF pesaba un 2–4 % más (Lote 4: 733 contra 716 KB a q70), y la mejora solo aparece en bordes de colores muy saturados. No vale la pena para estas fotos.

## Risks / Trade-offs

- [Páginas mucho más pesadas en datos móviles] → Lo aceptó el usuario. La carga diferida y el `srcset` hacen que un teléfono baje 800–1200 px, no 1600 ni 2560.
- [Lote 4 y Central Tráfico pasan de 2880 a 2560 px] → En una pantalla de 1440 px a densidad 2 se amplían un 12 %, que se nota menos que los artefactos de la calidad 50.
- [Las mediciones de sharp varían un 3–4 %] → El build real se verifica con `pnpm verificar:imagenes`.
- [La excepción por nombre se rompe si se renombra la lámina] → El verificador falla nombrando el archivo, y el README explica dónde está la excepción.
- [El build tarda más con la calidad 85] → Se compensa con el esfuerzo AVIF 3 (D6), para que el build desde cero quepa en los 20 minutos de Cloudflare.
