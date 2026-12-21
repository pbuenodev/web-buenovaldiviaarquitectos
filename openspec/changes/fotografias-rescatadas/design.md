# Design

## Context

- El sitio no lista las fotos en ningún archivo: `src/lib/obras.ts` toma todas las de `src/content/obras/<slug>/` y las ordena por nombre; las láminas de la portada salen de `src/assets/portada/NN-<slug>.webp`. Un hueco en la numeración no rompe nada; `index.yaml` solo nombra la portada de cada obra (`portada: foto-01` en las dos obras que pierden una foto).
- `Foto.astro` genera al compilar AVIF (calidad 50) y WebP (72) en los anchos 480, 800, 1200 y 1600 (2000 y 2560 en la portada), nunca más anchos que el origen. Así que la calidad 92 de la entrega solo pesa en el repositorio, no en lo que se sirve.
- `scripts/importar-obras.mjs` era el camino de las fotos al sitio: reduce a 2000 px (2880 en portada), recomprime a WebP 85 y renumbera sin huecos. Lee `~/Descargas/webPabloBueno-fotografiasCierre`, que ya no existe en esta máquina.
- `entrega.csv` tiene 268 filas: 267 con `archivo_web` y una sin lugar en el sitio (`IMG_4197`). Cada `archivo_web` existe hoy en el sitio y ninguno se repite (revisado al planificar). Hoy hay 277 fotos de origen: 267 se reemplazan, 2 salen y 8 quedan como están.
- Hoy ninguna de las 277 fotos de origen ni de las 268 de la entrega lleva EXIF, XMP ni ICC. Las de obra miden como máximo 1920 px y las de portada 2880 px (revisado con sharp).
- Pasos detallados del pedido del usuario: `entrega/PROMPT-web.md` del Rescatador.

## Goals / Non-Goals

**Goals:**
- Que cada archivo del sitio quede idéntico byte a byte a su par de la entrega, comprobable por hash.
- Que la verificación del sitio siga protegiendo lo que antes aseguraba el importador (medidas, sin metadatos), ahora que las fotos no pasan por él.
- Medir el efecto en peso servido y en tiempo de build antes de pedir la aprobación del usuario.

**Non-Goals:**
- Cambiar `Foto.astro`, el importador o los límites de `verificar-imagenes.mjs` sin el visto bueno del usuario.

## Decisions

**D1. Copia por script desde `entrega.csv`, sin recomprimir.** Un script de un solo uso en el scratchpad (no en el repo) lee el CSV, copia `entrega/<archivo>` sobre `<archivo_web>` y luego compara el sha256 de cada par. Falla sin copiar nada si algún `archivo_web` no existe en el sitio o si algún `archivo` falta en la entrega. Se descarta `pnpm importar --entrega …`: recomprimiría a WebP 85 (pérdida doble) y esperaría la estructura `NN.webp` de la entrega del cliente, que esta no sigue.

**D2. Quitar y renumerar sin huecos con `git mv`.** Primero se reemplaza (los nombres del CSV son los de hoy) y después se borran `foto-11` de fotos generales y `foto-05` de La Serena, y las siguientes bajan un número (`foto-12`→`foto-11` … `foto-23`→`foto-22`; `foto-06`→`foto-05` … `foto-11`→`foto-10`). Se mantiene la convención del importador (sin huecos) y que `foto-NN` coincida con la posición en la ficha. Dejar huecos también funcionaría, pero haría que «la foto 12» y la posición 11 no coincidan. `index.yaml` no cambia porque las dos portadas siguen siendo `foto-01`.

**D3. La verificación de las fotos de origen es una prueba unitaria** (`tests/unit/fotos-origen.test.ts`, con sharp): recorre `src/content/obras/*/` y `src/assets/portada/`, y falla nombrando el archivo si tiene EXIF o XMP, o si su lado mayor pasa 2000 px (obra) o 2880 px (portada). Así corre en `pnpm test`, dentro de `pnpm verificar`, sin necesitar `dist/`. Se descarta sumarlo a `verificar-imagenes.mjs`, que revisa lo generado en `dist/` y no las fuentes. ICC no se exige: hoy ninguna lo lleva, pero un perfil de color no es un dato personal.

**D4. Las 8 fotos fuera de la entrega salen del sitio** (el usuario, 2026-12-20: «no dejes ninguna foto que no sea del último catálogo»; reemplaza el supuesto inicial de dejarlas). Se borran con `git rm` y se renumeran las siguientes como en D2: Los Muermos `foto-08`,`09` → `06`,`07`; Pudahuel Sur `foto-06` → `05`; Ecole Noel `foto-02`,`03` → `01`,`02` y `05`–`08` → `03`–`06`. Ninguna obra queda sin fotos. Las láminas que quedan (`03`, `04` y `05`) conservan su nombre, que es su número en la entrega del cliente y el de `scripts/portada.json`, que deja solo esas tres. La lámina prioritaria pasa a ser San Cristóbal. Conflicto que se avisa al usuario: en la reunión del 2026-12-10 el cliente pidió conservar la aérea del condominio y sacar las de Panamericana; con esta decisión pasa lo contrario. Los manifiestos de obra no cambian: describen la entrega del cliente, y solo se usan con `--fotos` (D6).

**D5. Si una AVIF pasa el límite, se informa y no se arregla.** Se listan archivo, medida y peso, y se propone una solución (por ejemplo, calidad AVIF menor solo en esas fotos mediante una lista en `Foto.astro`). No se sube el límite ni se cambia `Foto.astro` sin respuesta del usuario. La excepción de 400 KB sobre 1600 px se mantiene tal como está.

**D6. Reimportar: el importador solo toca fotos con `--fotos`** (opción (a), aprobada por el usuario el 2026-12-20). Sin la opción, `importarObra` reescribe solo el `index.yaml`: toma la portada de la primera foto que ya está en la carpeta, falla si la obra tiene `origen` y no tiene fotos, no lee la entrega y, en un álbum sin `origen`, no borra nada. Tampoco corre la revisión de repetidas, porque esa revisión lee la entrega, y la portada se informa sin cambios. Con `--fotos`, el comportamiento es el de siempre. Antecedentes: En el README, en «Importar obras», se advierte que las fotos de las obras vienen ahora de la entrega del Rescatador y que `pnpm importar` las sobrescribiría con las del cliente. Opciones para que el usuario elija:
(a) que el importador, por omisión, solo reescriba `index.yaml` y toque las fotos solo con una bandera explícita;
(b) usar su carpeta `reescaladas/<origen>/` con las fotos del Rescatador, aunque recomprimiría a WebP 85;
(c) quitar la importación de fotos del script.
La (a) es la recomendada: conserva el importador para textos y orden.

**D7. Línea base y comparación con un mismo procedimiento.** Antes de copiar se anotan `du` de las dos carpetas de origen, el total y número de imágenes de `dist/` (AVIF y WebP por separado), la salida de `pnpm verificar:imagenes` y el tiempo de `pnpm build` en frío, con la caché de imágenes vacía. Para la medición en frío se mueve `node_modules/.astro/` a un respaldo, no se borra. Después se repite igual. Las capturas de antes y después (portada; Casa en Marbella, La Serena y Bosque Golf Lote 5, a 1440 px y 390 px) se toman con Playwright sobre `pnpm preview` y se guardan en el scratchpad, fuera del repo.

## Risks / Trade-offs

- [Build más lento en Cloudflare: las fotos que eran chicas ahora generan todos sus anchos] → Medir el build en frío (D7). Si pasa de unos 15 minutos, avisar antes de publicar. La caché de Cloudflare no persiste entre builds.
- [AVIF sobre el límite por el detalle nuevo] → D5.
- [Repositorio de unos 150 MB en fotos, contra 68 MB] → Aceptado: es la fuente aprobada. El límite de 25 MiB por archivo de Cloudflare Pages no aplica, porque las fuentes no se publican (`copiaSinRastreo`) y la mayor pesa 1,9 MB.
- [Un `pnpm importar --fotos` deshace el reemplazo] → La opción es explícita y el README lo advierte (D6). Además hoy falla, porque la entrega del cliente ya no existe.
- [La portada queda con 3 láminas, dos de Panamericana, al revés de lo que pidió el cliente el 2026-12-10] → Decisión del usuario (D4). Se le avisa; elegir láminas nuevas es otro cambio.
- [Un error en el CSV deja una foto en la obra equivocada] → El calce del Rescatador fue por huella exacta contra el sitio. Además, el script verifica la existencia de cada destino y el hash tras copiar, y las capturas permiten revisarlo a ojo.

## Migration Plan

1. Trabajar en la rama `fotos-rescatadas`, creada desde la rama actual (`feat/fotografias-cierre-cliente`, que lleva las observaciones de diciembre sin publicar). Pasos de `PROMPT-web.md`.
2. Un commit con el reemplazo y los retiros, y otro con la prueba y el README, para revisarlos por separado.
3. Sin push, merge ni despliegue hasta que el usuario apruebe las capturas. Un push de rama podría crear una vista previa en Cloudflare.
4. Volver atrás: `git revert` de los commits; las fotos anteriores siguen en la historia.

## Open Questions

- ¿Va `IMG_4197` (Lote 2, «terminada, pero hoy no está en el sitio») en el Lote 2, y en qué posición? Si va, se agrega en otro cambio.
