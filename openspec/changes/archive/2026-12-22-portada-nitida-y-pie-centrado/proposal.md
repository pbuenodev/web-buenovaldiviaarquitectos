## Why

El usuario ve pixeladas las fotos de la portada. Medido el 2026-12-21 con el sitio construido:

| Pantalla | Versión que descarga | Ampliación en pantalla |
|---|---|---|
| Teléfono 390 × 844 (densidad 3) | 1200 px | × 3,8 |
| Teléfono 412 × 915 (densidad 2,6) | 1200 px | × 3,6 |
| Notebook 1440 × 900 (densidad 2) | 1920 px | × 1,7 |
| Monitor 1920 × 1080 (densidad 1) | 1920 px | × 1,0 |

Hay dos causas:
- **La versión que se pide.** `Portada.astro` declara `sizes="100vw"`. En una pantalla vertical, una foto 4:3 que cubre la portada mide de ancho unas 1,33 alturas de pantalla, no el ancho de la pantalla. El teléfono elige por eso una versión de 1200 px y la estira casi cuatro veces. El error se introdujo en `portada-extendida-y-pie`, que aceptó ese riesgo en D2.
- **El tamaño de origen.** Cuatro de las cinco láminas miden 1869–1920 px de ancho. Aun pidiendo la versión correcta, en pantallas de alta densidad faltan píxeles. Solo Casa en El San Cristóbal mide 2880 px.

El usuario tampoco quiere el pie en dos columnas. Pide quitar la división y dejar centrados la dirección de la oficina y, debajo, el botón de WhatsApp. El correo y el teléfono pasan a la franja final junto a Facebook, cada uno con su ícono.

## What Changes

**Portada nítida**
- `sizes` de cada lámina según su proporción: en pantallas más altas que la foto, el ancho mostrado es `alto de pantalla × proporción` (por ejemplo, `133.3vh` en una foto 4:3); en las demás, `100vw`. Así cada pantalla pide una versión que la cubre.
- Las cuatro láminas de 1920 px se amplían a 2880 px de ancho con `pnpm reescalar`: Real-ESRGAN, que ya está instalado en `tools/realesrgan/`, con mezcla 0,85 y WebP de calidad 90. Se amplía desde la foto de la obra; esa foto no cambia, y la lámina deja de ser una copia byte a byte. Lo eligió el usuario el 2026-12-21, entre ampliar aquí, pedir las fotos al Rescatador o solo corregir la descarga. San Cristóbal ya mide 2880 px y no se toca.
- Ancho máximo servido y calidad AVIF del hero: se sube lo que quepa en el límite actual de 400 KB para versiones de más de 1600 px. Ese límite no se sube sin preguntar.

**Pie centrado** (**BREAKING** respecto de las dos columnas de `pie-en-dos-columnas`)
- Sin columnas ni línea vertical, y sin los rótulos «Oficina» y «Contacto». En una sola columna centrada van, en orden: el nombre con los integrantes, la dirección, el mapa de Google Maps debajo (el usuario eligió conservarlo; máximo 380 px, 4:3) y el botón «Escribir por WhatsApp».
- La franja final lleva la marca, un grupo de tres enlaces y el lema. Los enlaces son el correo con un ícono de sobre (`mailto:`), el teléfono con un ícono de teléfono (`tel:+56999794109`, para llamar desde el celular) y Facebook con su logo.
  - Desde 1080 px, todo va en una fila, con el grupo de enlaces en el eje de la página.
  - Entre 720 y 1079 px, la franja se apila: marca, los tres enlaces en una fila y el lema.
  - En teléfono, se apila con un enlace por línea.
- Los íconos de sobre y de teléfono son trazos simples y propios, del mismo grosor que la flecha de la portada. No son logos de marca.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `imagenes`: la portada pide la versión que cubre la pantalla según su densidad, y sus láminas pueden ser ampliaciones de la foto de una obra.
- `contacto`: pie de una columna centrada; correo y teléfono, con ícono, en la franja final junto a Facebook. Se quitan las dos columnas y su equilibrio.

## Impact

- **Dependencia:** este cambio se escribe sobre las specs que dejan `portada-extendida-y-pie` y los cinco cambios anteriores. Archivarlos antes, en el orden que indican las tareas de `portada-extendida-y-pie`, y después este.
- **Código:**
  - `src/components/Portada.astro` (`sizes` por lámina).
  - `src/components/Foto.astro`, solo si cambia la calidad del hero (una opción `calidad`).
  - `src/components/Pie.astro`.
  - Dos SVG nuevos en `src/assets/iconos/`.
- **Fotos:** `src/assets/portada/00`, `01`, `03` y `04` pasan a 2880 px. El repo crece unos 2–3 MB y el build genera versiones más anchas.
- **Pruebas:**
  - e2e: resolución descargada por lámina en teléfono y escritorio; pie centrado; franja final.
  - Las pruebas de columnas se reemplazan.
  - `tests/unit/fotos-origen.test.ts` no cambia: el límite de la portada ya es 2880 px.
- **Documentación:** README, en «Portada del inicio» (las láminas ampliadas y cómo rehacerlas) y en la descripción del pie.
- **Peso para el visitante:** el teléfono descarga más por lámina: de unos 100 KB a 300–400 KB.
