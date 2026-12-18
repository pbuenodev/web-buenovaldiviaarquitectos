# Proposal

## Why

Las fotos del sitio son las de la entrega del cliente: muchas chicas, borrosas, torcidas o con objetos que el cliente pidió quitar (reunión del 2026-12-10). En el proyecto aparte RescatadorDeImagenes se rescató la resolución y se corrigieron luz, color, encuadre, limpieza y nitidez de cada foto, con aprobación del usuario en cada etapa, y la entrega final ya está lista (`/home/nrp/Proyectos/RescatadorDeImagenes/entrega/`, 2026-12-18). Falta llevarla al sitio.

## What Changes

**Reemplazo de fotos (sin retocar ni recomprimir)**
- Se copian 267 archivos de la entrega sobre los del sitio, con el mismo nombre, según `entrega.csv` (`archivo` → `archivo_web`): 264 fotos de obra en `src/content/obras/<slug>/` y 3 láminas de la portada (`03`, `04` y `05` de `src/assets/portada/`). Son WebP calidad 92, sin metadatos, de 1920 px de lado mayor (2880 en la portada). Se copian byte a byte.
- Quedan como están, porque no vienen en la entrega (fotos apartadas por sospecha de IA en el Rescatador): las láminas `00`, `01` y `02` de la portada, `casa-los-muermos/foto-06` y `foto-07`, `centro-dialisis-pudahuel-sur/foto-05` y `colegio-ecole-noel/foto-01` y `foto-04`.

**Fotos que salen del sitio** (`fuera.csv`)
- `bosque-golf-fotos-generales/foto-11` (`01.06/11`): el cliente prefiere `foto-12`, que es la misma vista. La obra queda con 22 fotos.
- `oficinas-urbana-la-serena/foto-05` (`18/05`): está movida. La obra queda con 10 fotos.
- Las fotos siguientes de cada obra se renumeran para no dejar huecos, sin cambiar su orden.
- `_sin-usar/…/Lote 2/IMG_4197` **no se agrega**: queda como pregunta para el usuario.

**Resguardo de las fotos de origen**
- Una verificación nueva falla si alguna foto de origen del sitio lleva metadatos o pasa el lado mayor permitido (2000 px en obras, 2880 en la portada). Hoy eso lo aseguraba `pnpm importar`; con este reemplazo las fotos ya no pasan por el importador.
- El README advierte que volver a correr `pnpm importar` desharía el reemplazo. Cómo evitarlo en el script queda como propuesta para el visto bueno del usuario, sin cambiarlo en este cambio.

**Fuera de alcance**
- Retocar, recortar o recomprimir cualquier foto.
- Cambiar qué fotos forman la portada (el pedido del cliente de dejar 5 proyectos va aparte).
- Subir el límite de peso AVIF de `verificar-imagenes.mjs` sin preguntar al usuario.
- Publicar, hacer merge a `develop` o desplegar antes de que el usuario apruebe las capturas.

## Capabilities

### New Capabilities
(ninguna)

### Modified Capabilities
- `imagenes`: requisito nuevo sobre las fotos de origen (sin metadatos y con lado mayor máximo), verificado al compilar, ahora que las fotos entran al sitio sin pasar por el importador.

## Impact

- Contenido: 267 archivos reemplazados en `src/content/obras/` y `src/assets/portada/`; 2 borrados y 12 renombrados (`bosque-golf-fotos-generales/foto-12…23` y `oficinas-urbana-la-serena/foto-06…11`). Las fuentes pasan de unos 68 MB a unos 150 MB en el repositorio.
- Build: las fotos que antes eran chicas ahora generan todos sus anchos (480 a 1600 px), así que el primer `pnpm build` tarda más; Cloudflare Pages corta a los 20 minutos. Hay que medirlo.
- Peso servido: con más detalle, algunas AVIF pueden pasar el límite de `scripts/verificar-imagenes.mjs` (300 KB, o 400 KB sobre 1600 px).
- Pruebas: `tests/e2e/humo.spec.ts` (`FOTOS_GENERALES.fotos` de 23 a 22) y una prueba unitaria nueva de las fotos de origen.
- Documentación: `README.md` (origen de las fotos, riesgo de reimportar, cifras de peso y tiempo de build, checklist).
- Sin cambios en componentes, páginas, `index.yaml` ni manifiestos (las dos obras afectadas tienen `portada: foto-01`).
