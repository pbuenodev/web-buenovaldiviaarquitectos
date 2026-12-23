# Design

## Context

El sitio es Astro estático. Cada obra es una carpeta `src/content/obras/<slug>/` con `index.yaml` (validado en `src/content.config.ts`) y fotos que escribe `pnpm importar` desde la entrega del cliente (`~/Descargas/webPabloBueno-fotografiasCierre`) según los manifiestos `scripts/obras/<slug>.json`. `src/lib/catalogo.ts` arma el catálogo (orden, portada, álbumes) y falla si una obra no tiene fotos. La portada del inicio está en `Portada.astro` + `src/scripts/portada.ts`, con fotos `object-fit: cover` y una animación de acercamiento (`data-acercar`). Los datos de contacto viven en `src/config/site.ts`. La tipografía es Archivo vía `@fontsource-variable/archivo` declarada en `src/styles/base.css`.

Fotos señaladas en el documento, identificadas por huella perceptual y revisión visual:
- Lote 2, «saca esta foto»: entrega `Bosque Golf - Marbella/Lote 2/14.webp` = sitio `bosque-golf-lote-2/foto-15.webp` (living con nichos vacíos y radiador).
- Central Tráfico, «tiene un palo»: entrega `Edificio Central Trafico Alameda/03.webp` = sitio `edificio-central-trafico-alameda/foto-04.webp`.
- Lotes 1 y 2, «fotos mejoradas en el drive»: la entrega local es del 21-nov y no las contiene.

## Goals / Non-Goals

**Goals:**
- Aplicar todas las observaciones del documento con los cambios mínimos de modelo de datos.
- Mantener «agregar una obra sin tocar código»: el texto de la obra y la portada prestada son datos del `index.yaml`.

**Non-Goals:**
- Redirecciones de las direcciones renombradas (el sitio no está indexado ni publicado al cliente final).
- Comprar o integrar Futura.
- Reordenar las fotos de cada obra a mano más allá de Los Muermos: el «desorden» general se ataca con la disposición de filas de igual altura (ver D6); si tras verlo el cliente sigue viendo desorden, se tratará obra por obra en otro cambio.
- Corregir datos de `ciudad`/`ubicacion` que el documento no da (lotes 1–5 heredan Marbella del texto del condominio; ver tabla).

## Decisions

### D1. Fotos de la portada completas: `object-fit: contain` sobre azul, sin acercamiento
Cada `img` de lámina pasa a `object-fit: contain` y la sección mantiene fondo `--azul`. Se elimina la animación `acercar`, el atributo `data-acercar` y su gestión en `portada.ts` (el fundido y el avance se quedan). El `sizes` deja de pedir `150vh` (ya no hay recorte que compensar): `(max-aspect-ratio: 4/3) 100vw, 133vh`.
- *Alternativas*: reducir zoom y ajustar `object-position` (el cliente eligió foto completa); hero más bajo (sigue recortando).
- El velo se mantiene sobre toda la sección: en las franjas azules no cambia nada y sobre la foto conserva el contraste del nombre.

### D2. Nombre de la portada
`h1` = «Bueno Valdivia» con `text-transform: uppercase` + `<span class="sub">Arquitectos</span>` con `text-transform: none`. El texto accesible sigue siendo «Bueno Valdivia Arquitectos». Tamaño: nuevo token `--titulo-portada: clamp(32px, 4.4vw, 64px)`. Integrantes: un solo `<p>` (o `ul` en línea) con separador « – » en `aria-hidden` entre elementos, `flex-wrap` para que en teléfono parta entre integrantes y nunca dentro de uno (`white-space: nowrap` por integrante). Bloque `.marca` anclado a `inset: auto 0 clamp(64px, 9svh, 96px)` para quedar más abajo sin tapar la flecha (`.bajar` a 20 px + 44 px).

### D3. Cabecera: logo a la izquierda
La grilla `1fr auto 1fr` pasa a `auto 1fr auto` (logo, hueco, menú). Se borra la columna «izquierda» reservada para el idioma. Logo 52 px (teléfono) / 64 px (≥720 px); `--alto-cabecera` sube a 80/104 px para conservar aire. El menú agrega «Quiénes somos» → `/#quienes-somos` como primera opción.

### D4. «Quiénes somos» como sección del inicio
Nuevo `src/components/QuienesSomos.astro`, insertado en `index.astro` entre `Portada` y los filtros, `id="quienes-somos"`, `aria-labelledby` a su rótulo. Columna de lectura `max-width: 62ch`. El texto vive en `src/config/site.ts` (`sitio.presentacion: string[]`, un párrafo por elemento) junto a `sitio.direccion` y `sitio.correo`, para que los datos de la oficina sigan en un solo lugar. Texto final (ortografía corregida):

> Somos una oficina de arquitectos titulados en 1993 y 2024 en la Universidad de Chile. Desde 1994 diseñamos viviendas, oficinas y establecimientos educacionales, entre otros. Cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar.
>
> También somos arquitectos Revisores de Primera Categoría.
>
> Nuestra oficina se encuentra en Comandante Whiteside 4903, oficina 402, San Miguel, Santiago.

Seguido de correo (`mailto:`) y teléfono.

### D5. Contacto
`sitio.whatsapp.numero = '+56 9 9979 4109'` (supuesto: es también el WhatsApp; el cliente lo dio como teléfono de contacto). Se quita el comentario «PROVISIONAL» solo para el número; las redes siguen provisionales. `sitio.correo = 'buenovaldivia@gmail.com'`, mostrado en `Pie.astro` bajo el número.

### D6. Fotos de la ficha: filas de igual altura en escritorio
Sobre 1080 px, `.fotos` deja la grilla de 2 columnas y pasa a filas flex de 2 elementos: el componente agrupa las fotos de a pares en el servidor (`<div class="fila">`), y cada `picture` recibe `flex: <ancho/alto> 1 0` con `aspect-ratio` propio, de modo que ambas quedan a la misma altura y llenan la fila. Para no ampliar fotos de baja resolución, cada fila recibe `max-width` = suma de los anchos de origen escalados a la altura de la más baja en relación ancho/alto (se calcula en el servidor con las medidas que ya se leen para `esAngosta`) y se centra. Una fila con una sola foto (cantidad impar) se limita a la mitad del ancho. En una columna (≤1080 px) no cambia nada.
- *Alternativa*: CSS `grid` con `grid-auto-rows` fijo y `object-fit: cover` → recorta, viola «sin recortes».
- `sizes` se ajusta por foto según su fracción de la fila.
- Los Muermos («mejorar la distribución»): hoy las filas mezclan 4:3, 16:9 y verticales (`foto-06`, `foto-08`) de a una. Se reordena para agrupar formatos: entrega `00, 01, 02, 08, 03, 04, 05, 07, 06` → filas (4:3+4:3), (4:3+4:3), (16:9+16:9), (vertical+vertical), (16:9 sola). Para no renombrar archivos en la carpeta del cliente, el manifiesto admite un campo opcional `secuencia` (lista de archivos de la entrega en el orden deseado); sin él, el orden sigue siendo el numérico. `secuencia` debe nombrar exactamente las fotos de la carpeta (sin faltantes ni sobrantes) o el importador falla.

### D7. Texto de la obra
Nuevo campo opcional `texto: z.string().trim().min(1).optional()` en el esquema y en `DatosObra`. La ficha muestra `obra.texto ?? obra.ubicacion` en un `<p>` sin clase `rotulo` (texto corrido, sin mayúsculas forzadas, color `--gris`, `max-width: 60ch`). La descripción de vista previa al compartir usa el texto cuando existe. El importador acepta `texto` en el manifiesto y lo escribe en el `index.yaml`.

### D8. Condominio: álbum sin fotos propias y portada prestada
- Nueva obra `bosque-golf-fotos-generales` («Fotos generales del condominio», `album: bosque-golf-el-condominio`, `orden: 6`, ciudad Marbella), con manifiesto cuyo `origen` es `Bosque Golf - Marbella/El Condominio` (las 23 fotos actuales del condominio pasan ahí, sin duplicados).
- `bosque-golf-el-condominio` queda sin fotos y declara `portadaDe: bosque-golf-fotos-generales`. Su manifiesto pierde `origen`; el importador escribe solo el `index.yaml` y vacía las fotos viejas de la carpeta.
- `armarCatalogo`: si una obra no tiene fotos, se permite solo si tiene obras internas y `portadaDe` apunta a una de ellas; su `fotoPortada` es la de esa interna; `fotos` queda vacío. Error en cualquier otro caso. `portadaDe` en una obra con fotos propias también es error (evita ambigüedad).
- Ficha de álbum: no renderiza `.fotos`; `ObrasDelAlbum` va justo después del encabezado, sin el `h2` «Lotes», con `aria-label="Obras de <nombre>"`.
- *Alternativas*: dejar una foto en el condominio solo como portada (esa foto quedaría fuera de toda ficha) o duplicarla en las dos carpetas (choca con «sin fotografías repetidas»).
- El hero sigue asociando `00.webp` a `bosque-golf-el-condominio` (texto alternativo); no cambia.

### D9. Renombres
`casa-ries-marbella` → `casa-marbella` («Casa en Marbella») y `colegio-jean-jeaques` → `colegio-jean-jacques` («Colegio Jean Jacques»): se renombran manifiesto, carpeta de contenido (`git mv`) y referencias en pruebas. El `origen` de la entrega se mantiene (`Casa Ries en Marbella`, `Colegio Jean Jeaques`) porque es el nombre de la carpeta del cliente. Se actualiza la memoria de nombres de colegios.

### D10. Tipografía Jost
`@fontsource-variable/jost` (OFL, eje de peso), `@font-face` autoalojado igual que hoy con el archivo `jost-latin-wght-normal.woff2`; `--fuente: 'Jost Variable', 'Futura', 'Century Gothic', sans-serif`. Jost no tiene eje de ancho: se eliminan los `font-stretch` condensados de `.titular` y se ajustan `letter-spacing`/`line-height` y los `clamp` de títulos para que los nombres largos sigan cabiendo en dos líneas a 64 px. Se quita la dependencia de Archivo.

### D11. Textos de las obras (ortografía corregida)

| Slug | Nombre | Ciudad (grilla) | Texto |
|---|---|---|---|
| bosque-golf-el-condominio | Bosque Golf, El Condominio | Marbella | 5 casas diseñadas en Marbella, Complejo Turístico Marbella, Quinta Región |
| bosque-golf-lote-1…5 | (sin cambio) | Marbella | — (ubicación: «Complejo Turístico Marbella, Quinta Región») |
| bosque-golf-fotos-generales | Fotos generales del condominio | Marbella | — (misma ubicación) |
| edificio-central-trafico-alameda | Edificio Central Tráfico Alameda | Santiago | Edificio de 1.110 m², ubicado en Exposición 295, de los Ferrocarriles del Estado |
| edificio-panamericana | Edificio Panamericana | Providencia | Ubicado en Los Leones 1071, comuna de Providencia, 386 m² construidos |
| casa-santo-domingo | Casa en Santo Domingo | Santo Domingo | Vivienda unifamiliar ubicada en Las Rocas de Santo Domingo, 389 m² construidos |
| local-sebastopol | Local Sebastopol | San Miguel | Local comercial ubicado en Sebastopol 596-B, comuna de San Miguel, 329 m² construidos |
| casa-san-cristobal | Casa en El San Cristóbal | Recoleta | Vivienda unifamiliar ubicada en Santos Dumont 47, comuna de Recoleta, a las faldas del cerro San Cristóbal, 84 m² construidos |
| oficinas-bodegas-cueto | Oficinas y Bodegas Cueto | Santiago | Ubicadas en Cueto 758, 767 m² construidos |
| pub-los-amigos | Pub Los Amigos | Providencia | Restaurante ubicado en Constitución 151, Providencia, barrio Bellavista, 320 m² construidos |
| casa-foresta-zapallar | Casa en La Foresta de Zapallar | Zapallar | Vivienda unifamiliar en construcción |
| colegio-charles-school | Colegio Charles School | Cerro Navia | Colegio de enseñanza básica ubicado en Cardenal Raúl Silva Henríquez 1201, comuna de Cerro Navia, 1.361 m² construidos |
| casa-los-muermos | Casa en Los Muermos | Los Muermos | Ubicada en el Lote A1 de la Hijuela N.º 2, Yerbas Buenas, comuna de Los Muermos, provincia de Llanquihue, Región de Los Lagos |
| casa-punta-del-lacho | Casa Punta del Lacho | El Tabo | Vivienda unifamiliar ubicada en Los Corsarios 462, comuna de El Tabo, 128 m² construidos |
| casa-marbella | Casa en Marbella | Marbella | Vivienda unifamiliar ubicada en Av. El Golf, Complejo Turístico Marbella, Quinta Región, 129 m² construidos |
| edificio-ocares | Edificio Ocares | Lo Prado | Edificio de oficinas ubicado en Neptuno 856, comuna de Lo Prado, 578 m² construidos |
| centro-dialisis-ohiggins | Centro de Diálisis O'Higgins | Cerro Navia | Ubicado en O'Higgins 948, comuna de Cerro Navia |
| centro-dialisis-pudahuel-sur | Centro de Diálisis Pudahuel Sur | Pudahuel | Ubicado en San Ignacio 297, comuna de Pudahuel, 321 m² construidos |
| laboratorios-tecnolab | Laboratorios Tecnolab | Quinta Normal | Laboratorio de mecánica de suelos ubicado en Óscar Chanks 4869, comuna de Quinta Normal, 582 m² construidos |
| oficinas-urbana-la-serena | Oficinas Urbana en La Serena | La Serena | Oficinas ubicadas en Las Rojas Poniente 1645, comuna de La Serena, Cuarta Región |
| colegio-ecole-noel | Colegio Ecole Noel | San Miguel | Colegio de enseñanza básica ubicado en San Nicolás 1520, comuna de San Miguel, 2.115 m² construidos |
| colegio-jean-jacques | Colegio Jean Jacques | Independencia | Colegio de enseñanza básica ubicado en Av. Independencia 2713, comuna de Independencia, 1.194 m² construidos |
| colegio-zoltan-dienes | Colegio Zoltan Dienes | Conchalí | Colegio de enseñanza básica ubicado en General Sandino 3650, comuna de Conchalí, 1.203 m² construidos |

`ubicacion` de cada obra pasa a «<comuna>, <región o ciudad>» a partir del texto (p. ej. «Providencia, Santiago»), y se quita `# PREGUNTA ABIERTA` donde el documento lo resuelve. Correcciones aplicadas: «em»→«en», «Vicienda»→«Vivienda», «commercial»→«comercial», «Doumont»→«Dumont», «Restaurant»→«Restaurante», «del Tabo»→«de El Tabo», mayúsculas normalizadas, «m2»→«m²», miles con punto. Supuestos: Central Tráfico y Cueto en comuna de Santiago (el documento no dice la comuna, la ciudad de la grilla queda «Santiago»).

## Risks / Trade-offs

- [Fotos mejoradas no disponibles] → Las tareas de lotes 1, 2 y Central Tráfico quedan bloqueadas hasta que el cliente comparta las versiones del drive; el resto del cambio se puede publicar antes. Si no llegan, se quita al menos la foto del poste (`03.webp`) para no publicarla.
- [Foto completa deja franjas azules grandes en pantallas muy anchas o fotos verticales] → La selección del hero es toda horizontal; se revisa en 1440×900, 1920×1080 y 390×844 antes de cerrar.
- [Jost es más ancha que Archivo condensada] → Nombres largos («Oficinas y Bodegas Cueto», «Centro de Diálisis Pudahuel Sur») pueden pasar de dos líneas a 64 px; se ajusta el `clamp` de `--titulo-m` y se verifica con la prueba de navegador existente.
- [El número podría no tener WhatsApp] → Se informa al cliente como supuesto al entregar; cambiarlo es una línea en `site.ts`.
- [Pruebas e2e acopladas al acercamiento, a «Lotes» y a nombres viejos] → Se reescriben en el mismo cambio.
- [Filas de igual altura con pares muy dispares (vertical + panorámica)] → La vertical queda angosta; se acepta porque es el comportamiento de la mayoría de portafolios y evita recortes.

## Migration Plan

1. Implementar código y datos sin las fotos mejoradas; reimportar condominio y renombres.
2. Cuando el cliente entregue las fotos mejoradas: copiarlas a la entrega con los mismos números, quitar `Lote 2/14.webp`, y `pnpm importar bosque-golf-lote-1 bosque-golf-lote-2 edificio-central-trafico-alameda`.
3. `pnpm verificar` y push a `develop` (Cloudflare Pages publica). Reversión: revertir el commit.

## Open Questions

- ¿Cuáles fotos de los lotes 1 y 2 son exactamente las «mejoradas»? Se resuelve comparando la entrega nueva con la actual por huella perceptual; no cambia el plan.
