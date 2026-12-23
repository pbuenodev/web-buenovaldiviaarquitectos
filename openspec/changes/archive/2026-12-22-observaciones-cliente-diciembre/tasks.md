# Tasks

## 1. Tipografía Jost

- [x] 1.1 Agregar `@fontsource-variable/jost` y quitar `@fontsource-variable/archivo` (`pnpm add`/`pnpm remove`); verificar que `pnpm install` termina sin errores y `package.json` no menciona Archivo
- [x] 1.2 Reemplazar el `@font-face` de `src/styles/base.css` por Jost (`jost-latin-wght-normal.woff2`) y `--fuente` en `tokens.css` (D10); quitar los `font-stretch` condensados y ajustar `letter-spacing`, `line-height` y `--titulo-m` para que «Centro de Diálisis Pudahuel Sur» quepa en dos líneas a 1440 px; verificar con `pnpm build` y revisando en `pnpm preview` que la red solo pide la fuente al propio sitio
- [x] 1.3 Agregar a `tests/e2e/humo.spec.ts` una prueba de que la fuente computada del `body` empieza por «Jost» y que ninguna solicitud va a terceros; actualizar «Identidad visual» del README si menciona Archivo; verificar `pnpm test:e2e`

## 2. Datos de contacto y «Quiénes somos»

- [x] 2.1 En `src/config/site.ts`: número `+56 9 9979 4109`, `correo`, `direccion` y `presentacion` (D4/D5); quitar «PROVISIONAL» del número; verificar `pnpm check`
- [x] 2.2 Mostrar el correo como enlace `mailto:` en `Pie.astro` bajo el número; actualizar en `humo.spec.ts` el número esperado (`56999794109`, `+56 9 9979 4109`) y agregar la prueba del correo; verificar `pnpm test:e2e`
- [x] 2.3 Crear `src/components/QuienesSomos.astro` (rótulo, párrafos, correo y teléfono, `id="quienes-somos"`, columna de 62ch) e insertarlo en `src/pages/index.astro` entre la portada y los filtros; verificar en 390 y 1440 px que no desborda y que `/#quienes-somos` abre posicionado en la sección
- [x] 2.4 Agregar pruebas e2e de la sección (texto con Universidad de Chile, 1993, 2024, 1994, «Revisores de Primera Categoría», dirección; correo `mailto:`; ancla) y del orden del menú; verificar `pnpm test:e2e`

## 3. Cabecera

- [x] 3.1 En `Cabecera.astro`: grilla `auto 1fr auto`, logo a la izquierda a 52/64 px, `--alto-cabecera` 80/104 px, quitar la columna reservada; agregar «Quiénes somos» → `/#quienes-somos` como primera opción del menú; verificar en 390 y 1440 px que el logo queda alineado al margen izquierdo y el menú sigue abriéndose sin scripts
- [x] 3.2 Actualizar las pruebas e2e de la cabecera (posición y alto del logo, enlace «Quiénes somos» desde una ficha lleva al inicio en la sección); verificar `pnpm test:e2e`

## 4. Portada del inicio

- [x] 4.1 En `Portada.astro`: `object-fit: contain` sobre fondo azul, nuevo `sizes`, eliminar la animación `acercar` y sus reglas de movimiento reducido; en `src/scripts/portada.ts` quitar el manejo de `data-acercar` manteniendo avance, fundido y pausa en segundo plano; verificar en 1440×900 y 390×844 que cada foto se ve entera
- [x] 4.2 Nombre: «Bueno Valdivia» en mayúsculas, «Arquitectos» sin mayúsculas forzadas, token `--titulo-portada` (máx. 64 px); integrantes en una línea con « – » (separador `aria-hidden`, sin partir un nombre); bloque más abajo sin tapar la flecha (D2); verificar visualmente y que el `h1` accesible sigue siendo «Bueno Valdivia Arquitectos»
- [x] 4.3 Reescribir en `humo.spec.ts` las pruebas de la portada: quitar las de acercamiento, agregar foto completa (caja de la imagen pintada dentro de la portada, sin recorte), máx. 64 px, mayúsculas/minúsculas, integrantes en una sola línea a 1440 px, distancia ≤120 px al borde inferior, contraste de integrantes; actualizar el escenario «Portada» del README; verificar `pnpm test:e2e`

## 5. Catálogo: texto de la obra y álbum sin fotos propias

- [x] 5.1 Agregar `texto` (opcional, no vacío) y `portadaDe` (opcional) al esquema de `src/content.config.ts` y a `DatosObra`; verificar `pnpm check`
- [x] 5.2 En `armarCatalogo`: permitir obra sin fotos solo si tiene obras internas y `portadaDe` apunta a una de ellas; tomar su portada; error si `portadaDe` falta, apunta fuera del álbum o la obra tiene fotos propias; agregar los casos a `tests/unit/catalogo.test.ts` y verificar `pnpm test`
- [x] 5.3 En `scripts/importar-obras.mjs`: aceptar `texto`, `portadaDe` y manifiestos sin `origen` (escribe solo `index.yaml` y borra fotos previas), y el campo opcional `secuencia` (falla si no nombra exactamente las fotos de la carpeta); casos en `tests/unit/importar-obras.test.ts`; documentar los tres campos en la sección de manifiestos del README; verificar `pnpm test`

## 6. Ficha de obra

- [x] 6.1 En `src/pages/obras/[slug].astro`: mostrar `texto ?? ubicacion` en texto corrido bajo el título; usar el texto en la descripción de vista previa; verificar en la ficha de Edificio Panamericana y en la de un lote
- [x] 6.2 Ficha de álbum: no renderizar fotos apiladas; `ObrasDelAlbum` inmediatamente tras el encabezado, sin el rótulo «Lotes», con `aria-label="Obras de <nombre>"`; verificar la ficha del condominio en 390 y 1440 px (2 y 3 columnas)
- [x] 6.3 Filas de igual altura sobre 1080 px (D6): agrupar fotos de a pares en el servidor, `flex` proporcional al formato, `max-width` de fila que impida ampliar más allá del origen, fila impar a media fila, `sizes` por fracción; sin cambios ≤1080 px; verificar en 1440 px que en Casa en Los Muermos los bordes de cada par coinciden
- [x] 6.4 Actualizar `humo.spec.ts`: texto bajo el título, ficha sin texto muestra ubicación, condominio con 6 tarjetas en orden y sin fotos apiladas, fotos generales con «← Bosque Golf, El Condominio», recorrido «Siguiente obra» Lote 5 → Fotos generales → Lote 1, pares de igual altura y sin ampliación, 1080 px en una columna; verificar `pnpm test:e2e`

## 7. Contenido: textos, nombres y condominio

- [x] 7.1 Renombrar `casa-ries-marbella` → `casa-marbella` y `colegio-jean-jeaques` → `colegio-jean-jacques` (manifiesto y carpeta con `git mv`, nombres «Casa en Marbella» y «Colegio Jean Jacques», `origen` sin cambio); actualizar `COLEGIOS` y referencias en pruebas; verificar `grep -ri "ries\|jeaques" src tests scripts/obras` solo encuentra `origen`
- [x] 7.2 Cargar en los manifiestos `texto`, `ciudad` y `ubicacion` de la tabla D11 y quitar `pendientes` resueltos; verificar que ningún `index.yaml` de las obras con texto conserva `# PREGUNTA ABIERTA` en ciudad tras importar
- [x] 7.3 Crear `scripts/obras/bosque-golf-fotos-generales.json` (`origen` El Condominio, `album`, `orden: 6`) y dejar el manifiesto del condominio sin `origen` y con `portadaDe: bosque-golf-fotos-generales`
- [x] 7.4 Agregar `secuencia` al manifiesto de Casa en Los Muermos: `00, 01, 02, 08, 03, 04, 05, 07, 06`
- [x] 7.5 Ejecutar `pnpm importar` (todas las obras y la portada); verificar que el condominio no tiene fotos, `bosque-golf-fotos-generales` tiene 23, los textos aparecen en los `index.yaml` y `pnpm build` termina
- [x] 7.6 Agregar pruebas e2e de nombres y direcciones: `/obras/casa-marbella/` y `/obras/colegio-jean-jacques/` existen, las antiguas dan «no encontrado», ningún texto dice «Ries»; texto de Casa Punta del Lacho; verificar `pnpm test:e2e`

## 8. Fotografías señaladas por el cliente

- [x] 8.1 Quitar de la entrega local `Bosque Golf - Marbella/Lote 2/14.webp` (respaldándola fuera de la entrega) y reimportar `bosque-golf-lote-2`; verificar que el lote queda con 18 fotos y ninguna coincide por huella con la retirada
- [ ] 8.2 **Bloqueada hasta recibir el drive**: pedir al cliente las versiones mejoradas de lotes 1, 2 y Central Tráfico Alameda; copiarlas a la entrega con el mismo número que la original (identificando cada una por huella perceptual contra la entrega actual) y reimportar `bosque-golf-lote-1 bosque-golf-lote-2 edificio-central-trafico-alameda`; verificar visualmente que la foto de la fachada curva ya no muestra el poste
- [ ] 8.3 Si al cierre la versión mejorada de Central Tráfico no ha llegado, retirar `03.webp` como en 8.1 para no publicar la foto con el poste; dejar anotado el pendiente en el tablero

## 9. Integración

- [x] 9.1 Ejecutar `pnpm verificar` (tipos, unitarias, build, peso de imágenes y navegador) y verificar que pasa completo
- [x] 9.2 Revisar en `pnpm preview` el inicio, el condominio, un lote, Casa en Los Muermos y una ficha con texto largo en 390, 1080 y 1440 px, y tomar capturas para enviar al cliente junto con la nota de supuestos (número de WhatsApp, Jost en lugar de Futura, comuna de Central Tráfico y Cueto)

## Workflow follow-up

- Actualizar la memoria «Nombres de colegios» con «Colegio Jean Jacques».
- Anotar en el tablero de Obsidian el ticket de estas observaciones y el pendiente de las fotos del drive.
- Archivar el cambio con `/opsx:archive` cuando el cliente apruebe.
