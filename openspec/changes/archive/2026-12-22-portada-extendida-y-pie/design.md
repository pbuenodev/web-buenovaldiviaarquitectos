# Design

## Context

- **Portada de obra.** `armarCatalogo` ya acepta `portada: foto-NN` en `index.yaml`, y el build falla si nombra un archivo que no existe. Pero `pnpm importar`, sin `--fotos`, reescribe el `index.yaml` con `portada:` igual a la primera foto de la carpeta, y con `--fotos` hace lo mismo. Hoy una portada elegida a mano se pierde al importar.
- **Identificación de las 4 fotos.** Se compararon con dHash de 256 bits las imágenes del usuario, sin su borde, contra las fotos de cada obra. Lote 3: `foto-09` (distancia 17, la siguiente 102). Foresta: `foto-10` (23 frente a 107). La Serena: `foto-02` (21 frente a 97). Santo Domingo: `foto-02` (75 frente a 100; la captura del usuario tiene otro encuadre, y se confirmó a ojo).
- **Hero actual.** `Portada.astro` usa `object-fit: contain` sobre azul y `sizes="(max-aspect-ratio: 4/3) 100vw, 133vh"`, pensado para una foto contenida. `Foto` sirve hasta `anchoMaximo={2560}`, sin pasar el ancho del origen. Las láminas son `src/assets/portada/NN-<slug>.webp`; el nombre da el orden y la obra, y por tanto el texto alternativo. `laminasPortada` admite cualquier obra del catálogo, también los lotes del álbum. Hoy hay 3 láminas: `03-casa-san-cristobal` (2880 × 2160), y `04` y `05-edificio-panamericana`, verticales de 2160 × 2880.
- **Candidatas revisadas.** Se recorrieron las 264 fotos en hojas de contacto, y se probaron los recortes a 1440 × 900 y 390 × 844 de las elegidas. Las 5 que quedan se recortan razonablemente al centro; el edificio de Lote 4 queda algo descentrado en teléfono. El usuario descartó Casa en Los Muermos (`foto-03`) el 2026-12-21.
- **Pie.** `Pie.astro` tiene dos columnas; las redes van en fila bajo el botón de WhatsApp, desde `sitio.redes` en `src/config/site.ts`, que trae Instagram y Facebook con direcciones de relleno. El cierre (`.cierre`) tiene la marca a la izquierda y el lema a la derecha (`space-between`).
- **Specs.** Las de `contacto` y `pagina-inicio` vigentes en esta rama son la suma de cinco cambios sin archivar (ver la dependencia en `proposal.md`). Los deltas de este cambio están escritos sobre ese resultado.

## Goals / Non-Goals

**Goals:**
- Que cada lámina se vea extendida y con la obra visible en teléfono vertical y en escritorio, sin tocar la foto.
- Que las portadas elegidas y el hero no dependan de la entrega del cliente ni se pierdan al importar.
- Un pie más ordenado: «Contacto» sin una red suelta, y un cierre de tres partes.

**Non-Goals:**
- Recortar versiones distintas de una foto para teléfono (`<picture>` con `media`). Se usa la misma foto con su zona de recorte.
- Rediseñar las columnas, el mapa o el nombre del pie.

## Decisions

**D1. Portada de obra como campo `portada` del manifiesto.** `scripts/obras/<slug>.json` admite `"portada": "foto-09"`. En ambos modos, el importador la escribe en `index.yaml` si la foto existe en la carpeta del sitio, y falla nombrando la obra y el archivo si no existe. Sin el campo, sigue la primera foto. Con `--fotos` la carpeta se renumera, así que se valida contra los nombres que resultan. Además se escriben a mano los `index.yaml` de las 4 obras, y se verifica que `pnpm importar` los deja iguales. Se descarta escribir solo el `index.yaml`, porque la elección se perdería en el siguiente importar.

**D2. Hero extendido con `object-fit: cover` y zona de recorte por lámina.** Se cambia `contain` por `cover`, y `sizes` pasa a `100vw`, aunque en pantallas altas una foto cubriente necesita más ancho que la pantalla. Una regla fija para ese caso, `(max-aspect-ratio: 4/3) 133vh`, haría bajar versiones más grandes en teléfono. Como el origen limita a 1920 px, se acepta servir la versión según el ancho de la pantalla. La zona de recorte es un `object-position` por lámina, en `src/config/portada.ts`: `export const enfoquePortada: Record<string, string>`, con el nombre del archivo sin extensión como clave y `50% 50%` por omisión. `Portada.astro` lo pasa como `style` a la `<img>`. Se descartan dos alternativas. Codificar el enfoque en el nombre del archivo complicaría el patrón `NN-<slug>`. Un JSON junto a las fotos no tendría tipos. Los valores iniciales se fijan mirando capturas a 390 × 844 y 1440 × 900. En teléfono vertical se comparó con tres alternativas: foto completa arriba con el nombre abajo, foto completa sobre la misma foto desenfocada, y una foto vertical distinta para teléfono. El usuario eligió mantener la portada extendida (2026-12-21), así que la calidad en teléfono depende del enfoque de cada lámina: se elige para que el edificio, y no el cielo ni el suelo, quede en la franja visible.

**D3. Las láminas se copian byte a byte desde el catálogo**, con nombres que dan el orden y la obra:

| Archivo | Origen | Medida |
|---|---|---|
| `00-bosque-golf-el-condominio.webp` | `bosque-golf-fotos-generales/foto-01` | 1920 × 1080 |
| `01-bosque-golf-lote-4.webp` | `bosque-golf-lote-4/foto-02` | 1920 × 1440 |
| `02-casa-san-cristobal.webp` | lámina actual `03-casa-san-cristobal` (renombrada con `git mv`) | 2880 × 2160 |
| `03-colegio-jean-jacques.webp` | `colegio-jean-jacques/foto-02` | 1869 × 1239 |
| `04-laboratorios-tecnolab.webp` | `laboratorios-tecnolab/foto-03` | 1920 × 1434 |

Se borran `04-` y `05-edificio-panamericana`. Son 4 proyectos, porque el condominio y el Lote 4 son el mismo conjunto; el cliente pidió como máximo 5, y mejor horizontales. La aérea abre la portada porque Bosque Golf es el proyecto más importante para el cliente. Las de 1920 px no se amplían: en pantallas de más de 1920 px, el navegador estira la versión de 1920.

**Actualización del 2026-12-22** (pedido del usuario): la lámina `00` pasa a ser la aérea nueva `bosque-golf-fotos-generales/foto-23`, ampliada a 2880 px; sale Laboratorios Tecnolab y entra la casa del Lote 5 (`05-bosque-golf-lote-5.webp`, 2880 × 2059, entregada por RescatadorDeImagenes, enfoque `60% 50%`). Siguen cinco láminas, ahora de tres proyectos.

**D4. Se retira la importación del hero.** Se borran `scripts/portada.json`, `importarPortada`, el paso `portada` del importador y sus pruebas. Si se pide `portada`, el importador falla con un mensaje que explica que el hero se elige copiando fotos del catálogo a `src/assets/portada/`. El mensaje de `laminasPortada` para una portada vacía deja de nombrar `pnpm importar portada`. El README explica cómo cambiar el hero: copiar la foto y, si hace falta, su enfoque en `src/config/portada.ts`. Se descarta adaptar el importador para leer fotos del catálogo: es más código que copiar un archivo.

**D5. Pie: Facebook en el cierre.**
- `sitio.redes` queda con una sola entrada, Facebook con su dirección real. Se quita el comentario «PROVISIONAL» de las redes.
- `Pie.astro` deja de listar redes en «Contacto» y muestra los enlaces con dirección en `.cierre`.
- Desde 720 px, `.cierre` es una grilla de tres columnas `1fr auto 1fr`: marca a la izquierda, Facebook al centro (logo, nombre y subrayado fino, como hoy) y lema a la derecha. Así Facebook cae en el eje del nombre y de la línea entre columnas.
- Por debajo de 720 px, los tres se apilan centrados.
- Se borra `instagram.svg` y su fila de `FUENTES.md`.
- Al quitar las redes, «Contacto» queda más bajo. El centrado vertical del contenido, que ya existe, lo equilibra frente a «Oficina».

## Risks / Trade-offs

- [Cuatro láminas a 1920 px se ven algo blandas en pantallas de 2560 px o retina grande] → Aceptado. Si molesta, pedir al Rescatador versiones de 2880 px de esas cuatro y reemplazarlas con el mismo nombre.
- [Un recorte centrado puede cortar la obra en teléfono] → Enfoque por lámina (D2), revisado con capturas a 390 × 844.
- [Contraste del nombre sobre fotos claras (aérea, Tecnolab) ahora que la foto llena la pantalla] → El velo no cambia. Se agrega una prueba e2e de contraste (4,5:1) de los integrantes sobre cada lámina, en teléfono y escritorio; al implementar dio entre 6,6 y 11,8. Si alguna falla, se ajusta su enfoque o se cambia la foto; el velo no se toca.
- [Desalineación de specs si este cambio se archiva antes que los cinco anteriores] → Archivar en el orden de `proposal.md`. `openspec validate` ya avisa que «Dos columnas simétricas en el pie» no existe aún en la spec principal.
- [Elección subjetiva de las láminas] → Se muestran capturas de cada lámina al usuario antes de cerrar. Cambiar una lámina es copiar otro archivo.

## Migration Plan

Mismo flujo que los cambios anteriores: commits en la rama actual (`fotos-rescatadas`, sin publicar), capturas para el usuario y sin push ni despliegue hasta su visto bueno. Para volver atrás, `git revert`.
