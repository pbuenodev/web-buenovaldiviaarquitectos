# Tasks

## 1. Rama y línea base

- [x] 1.1 Crear la rama `fotos-rescatadas` desde `feat/fotografias-cierre-cliente` con el árbol limpio; verificar con `git status` que se está en ella y no hay cambios
- [x] 1.2 Anotar la línea base en el scratchpad (D7): `du -sb` de `src/content/obras` y `src/assets/portada`, cuenta de fotos de origen (277), `pnpm build` en frío (mover `node_modules/.astro/` a un respaldo) con su tiempo, total y número de AVIF y WebP de `dist/` y salida de `pnpm verificar:imagenes`; verificar que el archivo de línea base tiene las cinco cifras
- [x] 1.3 Tomar las capturas «antes» con Playwright sobre `pnpm preview`: portada, `/obras/casa-marbella/`, `/obras/oficinas-urbana-la-serena/` y `/obras/bosque-golf-lote-5/`, a 1440 y 390 px, página completa y en el scratchpad; verificar que existen las 8 capturas

## 2. Reemplazo de las fotos

- [x] 2.1 Escribir en el scratchpad el script de copia (D1): lee `entrega.csv`, omite la fila sin `archivo_web`, comprueba antes de copiar que existen los 267 `archivo` y los 267 `archivo_web` (si falta uno, aborta sin copiar), copia byte a byte y compara el sha256 de cada par; ejecutarlo y verificar que informa 267 copiados y 267 hashes iguales
- [x] 2.2 Verificar con `git status --short` que hay exactamente 267 archivos modificados, ninguno nuevo ni borrado, y que las 8 fotos fuera de la entrega (D4: `src/assets/portada/00`–`02`, `casa-los-muermos/foto-06` y `foto-07`, `centro-dialisis-pudahuel-sur/foto-05`, `colegio-ecole-noel/foto-01` y `foto-04`) no cambiaron

## 3. Fotos que salen del sitio

- [x] 3.1 `git rm` de `bosque-golf-fotos-generales/foto-11.webp` y renumerar con `git mv` `foto-12…foto-23` → `foto-11…foto-22`, en orden ascendente (D2); verificar que la carpeta tiene `foto-01` a `foto-22` sin huecos y que el sha256 de la nueva `foto-11` es el de la entrega `01.06/12`
- [x] 3.2 `git rm` de `oficinas-urbana-la-serena/foto-05.webp` y renumerar `foto-06…foto-11` → `foto-05…foto-10`; verificar que la carpeta tiene `foto-01` a `foto-10` sin huecos y que el sha256 de la nueva `foto-05` es el de la entrega `18/06`
- [x] 3.3 Comprobar que ninguna foto de la entrega mapeada quedó fuera: el conjunto de sha256 de las fotos de origen del sitio debe ser igual a los 267 de la entrega más los 8 de D4 (275 en total); verificar con un script de una sola pasada en el scratchpad
- [x] 3.4 En `tests/e2e/humo.spec.ts`, `FOTOS_GENERALES.fotos` pasa de 23 a 22; agregar en la misma prueba de fichas que La Serena muestra 10 fotos; verificar con `pnpm build && pnpm test:e2e` que pasan las pruebas de fotos generales y La Serena
- [x] 3.5 Commit «feat: fotografías rescatadas en el sitio» con el reemplazo, los retiros y la prueba e2e; verificar con `git show --stat` que solo toca fotos y `humo.spec.ts`

## 4. Verificación de las fotos de origen

- [x] 4.1 Crear `tests/unit/fotos-origen.test.ts` (D3): recorre las fotos de `src/content/obras/*/` y `src/assets/portada/` y falla nombrando el archivo si tiene EXIF o XMP, o si su lado mayor pasa 2000 px (obra) o 2880 px (portada); incluir casos con imágenes de prueba generadas con sharp en una carpeta temporal (foto de 4032 px que falla con su medida, foto con EXIF que falla, lámina de 2880 px y foto de 1920 px que pasan); verificar con `pnpm test` que pasa sobre el sitio y que los casos negativos fallan como dice la spec
- [x] 4.2 README: en «Importar obras», advertir que las fotos vienen ahora de la entrega del Rescatador y que `pnpm importar` las sobrescribiría (D6); en «Subir fotos», nombrar la nueva verificación; actualizar las cifras de peso de las fuentes y del tiempo de build medidas en 5.1; marcar en la checklist la línea de las fotos mejoradas de lotes 1 y 2 y Central Tráfico como resuelta por el Rescatador; verificar releyendo que no queda ninguna mención a 272 fotos ni a 64 MB
- [x] 4.3 Commit «test: verificar medidas y metadatos de las fotos de origen» con la prueba y el README; verificar con `git log --oneline -2`

## 5. Integración y medición

- [x] 5.1 `pnpm build` en frío, con `node_modules/.astro/` movido a un respaldo, y luego `pnpm verificar` completo; anotar tiempo de build, total y número de AVIF y WebP de `dist/` y peso de las fuentes; verificar que `pnpm verificar` pasa. Si `verificar:imagenes` falla, no tocar límites ni `Foto.astro` (D5): listar archivo, ancho y peso de cada AVIF excedida, proponer una solución y esperar respuesta del usuario
- [x] 5.2 Tomar las capturas «después», con las mismas páginas, anchos y procedimiento que en 1.3; verificar que existen las 8 y revisar a ojo que cada ficha muestra sus fotos rescatadas en el mismo orden que antes (La Serena y fotos generales, con una foto menos)
- [x] 5.3 Escribir para el usuario el resumen pedido en `PROMPT-web.md`: fotos reemplazadas (267), qué salió (2 fotos y sus renumeraciones), resultado de `pnpm verificar`, peso de fuentes y de `dist/` antes y después, tiempo de build y rutas completas de las capturas; pendientes: `IMG_4197`, opción para el importador (D6), las 8 fotos sin reemplazo (D4) y, si las hubo, las AVIF sobre el límite. Verificar que cada cifra viene de la línea base o de 5.1

## 6. Fuera las fotos que no son del último catálogo (decisión del 2026-12-20)

- [x] 6.1 `git rm` de las láminas `00`–`02` de `src/assets/portada/` y quitar `00.webp`–`02.webp` de `scripts/portada.json` (D4); verificar que quedan `03`, `04` y `05` y que `portada.json` nombra exactamente esas tres
- [x] 6.2 `git rm` y renumerar sin huecos (D4): Los Muermos (sin `foto-06` y `foto-07`), Pudahuel Sur (sin `foto-05`) y Ecole Noel (sin `foto-01` y `foto-04`); verificar que cada carpeta tiene `foto-01…NN` seguidas (7, 5 y 6 fotos) y que las 267 fotos de origen que quedan en el sitio son exactamente las 267 de la entrega (por sha256)
- [x] 6.3 `tests/e2e/humo.spec.ts`: `PORTADA` con las 3 láminas que quedan (San Cristóbal, Panamericana, Panamericana) y la prueba de las verticales en fila pasa a Colegio Ecole Noel; README: «Origen de las fotos» ya no lista fotos sin reemplazar; verificar `pnpm build && pnpm test:e2e`
- [x] 6.4 Commit «feat: sin fotos fuera del catálogo rescatado»; verificar con `git show --stat` que solo toca fotos, `portada.json`, `humo.spec.ts` y README

## 7. Importador: fotos solo con `--fotos` (D6)

- [x] 7.1 En `scripts/importar-obras.mjs`, opción `--fotos`: sin ella, `importarObra` solo reescribe `index.yaml` (portada = primera foto de la carpeta; falla si la obra tiene `origen` y no tiene fotos; en un álbum no borra nada), no se revisan repetidas y la portada se informa sin cambios; con ella, el comportamiento de siempre. Verificar con `pnpm importar` sobre el repo que no cambia ninguna foto (`git status` sin cambios de `.webp`) y que los `index.yaml` quedan iguales
- [x] 7.2 `tests/unit/importar-obras.test.ts`: las pruebas actuales usan `fotos: true`; casos nuevos sin la opción (fotos idénticas byte a byte y yaml reescrito con la primera foto como portada; obra con origen sin fotos falla pidiendo `--fotos`; álbum sin origen no borra nada; no necesita la entrega). README: comandos y advertencia con `--fotos`. Verificar `pnpm test`
- [x] 7.3 Commit «feat: el importador solo toca las fotos con --fotos»; verificar con `git log --oneline -1`

## 8. Integración final

- [x] 8.1 `pnpm verificar` completo y capturas «después» otra vez (portada y Ecole Noel además de las 4 de antes); verificar que pasa y revisar a ojo que la portada recorre las 3 láminas y las fichas no muestran huecos

## Workflow follow-up

- No hacer push, merge a `develop` ni desplegar hasta que el usuario apruebe las capturas.
- Según la respuesta del usuario: agregar `IMG_4197` al Lote 2 y aplicar la opción elegida para el importador, cada uno en su propio cambio.
- Actualizar `INICIO.md` del Rescatador (pendiente 2, sacar `18/05` y `01.06/11`) solo si el usuario lo pide; ese repo es de solo lectura desde aquí.
- Anotar en el tablero de Obsidian el ticket del reemplazo y sus pendientes.
- Archivar el cambio con `/opsx:archive` cuando el usuario apruebe.
