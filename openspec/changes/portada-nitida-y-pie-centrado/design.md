# Design

## Context

- **Medición del pixelado (2026-12-21).** Se usó `pnpm preview` y Playwright con distintas densidades, leyendo los píxeles reales del archivo que el navegador eligió (`new Image()` sobre `currentSrc`). Un teléfono de 390 × 844 px a densidad 3 descarga la versión de 1200 px y la pinta a unos 4500 px de ancho: un estiramiento de × 3,8. Un notebook de 1440 × 900 px a densidad 2 descarga la de 1920 px y la pinta a 3200 px: × 1,7.
- **`Foto.astro`** genera los anchos 480, 800, 1200, 1600, 2000 y 2560, más el del origen, sin pasar el origen ni `anchoMaximo`. El hero usa `anchoMaximo={2560}`. Las calidades son fijas (AVIF 50, WebP 72). `verificar-imagenes.mjs` falla si una AVIF de más de 1600 px pesa más de 400 KB. Hoy la mayor pesa 368 KB: la lámina de San Cristóbal a 2560 px.
- **`pnpm reescalar`** (`scripts/reescalar-imagenes.mjs`) ya está instalado en `tools/realesrgan/`. Amplía 4× con Real-ESRGAN (`realesrgan-x4plus`), reduce con Lanczos al ancho pedido, mezcla con la ampliación clásica (0,85) y escribe un WebP de calidad 90 sin metadatos en otra carpeta. Nunca toca el original.
- **El pie hoy**, tras `portada-extendida-y-pie`:
  - el nombre;
  - las columnas «Oficina» (dirección y mapa) y «Contacto» (correo, número y WhatsApp), con una línea vertical;
  - la franja de cierre en una grilla `1fr auto 1fr`, con la marca, Facebook y el lema.
  A 1440 px mide unos 805 px de alto; la spec pide 900 o menos. A 720 px, el botón de WhatsApp se parte en dos líneas porque la columna es angosta.

## Goals / Non-Goals

**Goals:**
- Que cada pantalla descargue una lámina que la cubra a su densidad, y que las láminas tengan píxeles suficientes para eso.
- Un pie de una columna, centrado, con los datos de contacto agrupados en la franja final.

**Non-Goals:**
- Subir el límite de 400 KB de las AVIF anchas. Si hace falta, se pregunta al usuario.
- Recortes distintos por pantalla (`<picture>` con `media`).
- Ampliar fotos de las fichas.

## Decisions

**D1. `sizes` por lámina según su proporción.** Para una lámina de `w × h`, `sizes="(max-aspect-ratio: w/h) R vh, 100vw"`, con `R = 100·w/h` redondeado a un decimal; para una foto 4:3, `133.3vh`. La consulta compara la proporción de la pantalla con la de la foto: en una pantalla más alta que la foto, `cover` la escala por alto y el ancho pintado es `alto × w/h`; en las demás, el ancho de la pantalla. La portada mide `100svh`, y `vh` puede ser algo mayor en teléfonos con barra; eso solo pide una versión un poco más ancha. `Portada.astro` calcula el texto desde `foto.imagen.width` y `height`. Se descarta un `sizes` fijo (`133vh`): no sirve para la lámina 1920 × 1080 (16:9) ni para la de 1869 × 1239.

**D2. Ampliar 4 láminas con `pnpm reescalar`.**
- Fotos: `00-bosque-golf-el-condominio`, `01-bosque-golf-lote-4`, `03-colegio-jean-jacques` y `04-laboratorios-tecnolab`.
- Parámetros: los predeterminados (ancho 2880, mezcla 0,85, calidad 90).
- Origen: la foto de la obra en `src/content/obras/`, que no cambia.
- Salida: el scratchpad. Desde ahí se copian a `src/assets/portada/` con el mismo nombre.
- Resultado: 2880 × 1620, 2880 × 2160, 2880 × 1909 y 2880 × 2151, todas dentro del límite de 2880 px que ya vigila `fotos-origen.test.ts`.
- Revisión: se mira cada una al 100 % junto a la original, buscando aspecto plastificado, bordes inventados o texto deformado (el letrero de Jean Jacques). Si una sale mal, se repite con `--mezcla 0.7`. Si aún falla, esa lámina queda en 1920 px y se avisa al usuario.
- San Cristóbal (2880 px) no se toca.
- El README deja anotado el comando para rehacerlas.

**D3. Ancho máximo y calidad del hero, dentro de 400 KB.** El ideal es servir hasta 2880 px (`anchoMaximo={2880}`, el ancho del origen), para que el teléfono a densidad 3 reciba el máximo. Se mide con build y `pnpm verificar:imagenes`:
1. `anchoMaximo` 2880 con AVIF 50. Si alguna AVIF del hero pasa de 400 KB, se vuelve a 2560.
2. Con el ancho que quede, se prueba subir la AVIF del hero a 55 y luego a 60, con una opción `calidad` nueva en `Foto` que solo usa la portada. Queda la mayor calidad que mantenga todas las AVIF en 400 KB o menos.
3. WebP, el respaldo, sigue en 72.

Si con 2560 px y calidad 50 alguna lámina ampliada ya pasa de 400 KB, se detiene la implementación y se pregunta al usuario: no se sube el límite por cuenta propia.

**Resultado al implementar (2026-12-21).**
- A 2880 px y calidad 50, San Cristóbal pesó 515 KB; las cuatro láminas ampliadas, 340–369 KB.
- A 2560 px y calidad 55, San Cristóbal pesó 436 KB. La calidad queda en 50 y no se agrega la opción `calidad` a `Foto`.
- Con 2560 px para todas, la aérea (16:9) se estiraba × 1,25 en un notebook de 1440 × 900 a densidad 2, sobre la meta de × 1,2.
- El usuario eligió un ancho máximo por lámina: `anchoMaximoPortada` en `src/config/portada.ts`, con 2880 px por omisión y 2560 para San Cristóbal.

**D4. Pie en una columna.**
- `Pie.astro` queda así: nombre; `.oficina` (dirección, mapa con `data-mapa` y la misma carga diferida, botón de WhatsApp); y `.cierre`. Se quitan `.columnas`, `.columna`, los `h3` «Oficina» y «Contacto» y sus estilos. El `h2` «Contacto», solo para lectores, se mantiene. Todo va centrado, con `gap` vertical de 16–24 px entre dirección, mapa y botón.
- La franja de cierre lleva una lista `ul.enlaces`:
  - correo (`mailto:`);
  - teléfono (`tel:+` seguido de los dígitos del número, con el mismo cálculo que usa el enlace de WhatsApp);
  - las redes con dirección (hoy, Facebook).
  Cada enlace muestra un ícono de 20 px y el texto, y mide al menos 44 px de alto.
- Composición de la franja:
  - **Desde 1080 px:** grilla `1fr auto 1fr` (marca, enlaces en fila con `gap` de 32 px, lema), como hoy con Facebook solo.
  - **Entre 720 y 1079 px:** columna centrada (marca, enlaces en fila, lema), porque marca, tres enlaces y lema no caben en una fila con aire.
  - **Por debajo de 720 px:** columna centrada, con los enlaces también en columna.
- El 1080 sale de sumar los anchos: unos 50 px de marca, 520 de enlaces, 200 de lema, los márgenes y dos huecos de al menos 48 px.

**D5. Íconos propios de sobre y teléfono.** Van en `src/assets/iconos/correo.svg` y `telefono.svg`: `viewBox="0 0 24 24"`, trazo `currentColor` de 1,2 y sin relleno, igual que la flecha de la portada. Se importan como componentes, igual que `facebook.svg`, con `aria-hidden="true"`. No son logos de marca, así que no van en `src/assets/redes/FUENTES.md`, y el requisito de fuentes oficiales no los alcanza. Se descarta una biblioteca de íconos: dos trazos no justifican una dependencia.

## Risks / Trade-offs

- [La ampliación con IA inventa textura] → Revisión al 100 % (D2) y mezcla 0,85, que conserva la textura natural. El usuario ve las capturas antes de publicar.
- [Más peso en teléfono: unos 300–400 KB por lámina en vez de unos 100 KB] → Es lo que cuesta verse nítido. Solo la primera lámina se pide al abrir; las demás, antes de su turno, como hoy.
- [El pie de una columna crece en alto] → Al quitar los rótulos y la columna de contacto, se estima unos 840 px a 1440 px. La prueba existente «el pie cabe en una pantalla de escritorio» (900 px) lo vigila. Si se pasa, se reduce el `gap` vertical, no el mapa.
- [El límite de 400 KB frena la calidad] → D3 se adapta a él, y si no alcanza se pregunta.
- [Specs encadenadas] → Este cambio depende de archivar antes `portada-extendida-y-pie` y los cinco anteriores. `openspec validate` ya avisa que «Franja de cierre del pie» aún no está en la spec principal.

## Migration Plan

Commits en `fotos-rescatadas`, capturas para el usuario y nada de push ni despliegue hasta su aprobación. Para volver atrás, `git revert`. Las láminas originales de 1920 px están en `src/content/obras/`.
