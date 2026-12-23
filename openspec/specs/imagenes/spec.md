# imagenes Specification

## Purpose

Define cómo se entregan las fotografías al visitante para que el portafolio cargue rápido en teléfonos con datos móviles sin perder calidad visible, que es el principal riesgo de un sitio cuyo contenido son las fotos.

## Requirements

### Requirement: Formatos modernos con respaldo
Cada fotografía SHALL ofrecerse en AVIF y en WebP, de modo que el navegador use AVIF cuando lo admite y WebP en caso contrario.

#### Scenario: Navegador con AVIF
- **WHEN** un navegador que admite AVIF carga una fotografía
- **THEN** descarga la versión AVIF

#### Scenario: Navegador sin AVIF
- **WHEN** un navegador que no admite AVIF carga una fotografía
- **THEN** descarga la versión WebP y la fotografía se ve igualmente

### Requirement: Tamaño según la pantalla
Cada fotografía SHALL ofrecerse en varios anchos para que el navegador descargue el adecuado al espacio que ocupa y a la densidad de la pantalla. Ninguna versión MUST superar el ancho del archivo de origen.

#### Scenario: Miniatura en teléfono
- **WHEN** un teléfono carga la grilla de obras, donde cada portada ocupa media pantalla
- **THEN** descarga una versión cercana a ese tamaño y no la de ancho completo

#### Scenario: Fotografía de origen pequeña
- **WHEN** una fotografía de origen mide 800 px de ancho
- **THEN** no se genera ni se sirve ninguna versión de más de 800 px

### Requirement: Peso máximo
La versión AVIF más grande de cada fotografía MUST pesar 1000 KB o menos, cualquiera sea su ancho. La única excepción es la lámina de Casa San Cristóbal de la portada del inicio, cuya versión AVIF más grande MUST pesar 1200 KB o menos.

#### Scenario: Verificación del peso
- **WHEN** se construye el sitio y se revisan las imágenes generadas
- **THEN** ninguna versión AVIF supera su límite; si alguna lo hace, la verificación falla nombrando el archivo, su peso, su ancho y su límite

#### Scenario: Lámina ancha de la portada
- **WHEN** una lámina de la portada se sirve a 2560 px y su versión AVIF pesa 930 KB
- **THEN** la verificación pasa, porque las versiones de más de 1600 px tienen el mismo límite que las demás

#### Scenario: Lámina de Casa San Cristóbal
- **WHEN** la lámina de Casa San Cristóbal de la portada se sirve a 2560 px y su versión AVIF pesa 1105 KB
- **THEN** la verificación pasa, porque esa lámina tiene un límite de 1200 KB

#### Scenario: Otra lámina sobre 1000 KB
- **WHEN** cualquier otra lámina de la portada tiene una versión AVIF de 1105 KB
- **THEN** la verificación falla nombrando el archivo

### Requirement: Sin saltos de contenido
Toda fotografía SHALL reservar su espacio antes de cargar, de forma que el contenido no se desplace cuando la imagen aparece.

#### Scenario: Carga lenta de una ficha
- **WHEN** una ficha se abre con una conexión lenta
- **THEN** los espacios de las fotografías ya tienen su tamaño final, con un fondo neutro, y el texto no se mueve al completarse la carga

### Requirement: Prioridad de carga
La fotografía de la primera lámina del carrusel SHALL cargarse con prioridad. Las demás fotografías del sitio SHALL cargarse de forma diferida, a medida que se acercan a la zona visible o a su turno en el carrusel.

#### Scenario: Primera pantalla del inicio
- **WHEN** se abre la página de inicio
- **THEN** la primera fotografía del carrusel se solicita de inmediato y con prioridad, y las portadas de la grilla quedan marcadas para carga diferida, de modo que el navegador las solicita al acercarse a la zona visible

#### Scenario: Láminas siguientes del carrusel
- **WHEN** se abre la página de inicio y aún no ha cambiado la lámina
- **THEN** no se han descargado las fotografías de todas las láminas; cada una se obtiene antes de su turno para que el fundido no muestre una imagen a medio cargar

### Requirement: Texto alternativo
Toda fotografía de contenido SHALL tener un texto alternativo que incluya el nombre de la obra. Las imágenes decorativas SHALL marcarse como tales.

#### Scenario: Lector de pantalla en la grilla
- **WHEN** un lector de pantalla recorre la grilla de obras
- **THEN** cada portada se anuncia con el nombre de su obra

### Requirement: Fotografías de origen sin metadatos
Ninguna fotografía de origen del sitio, de obra ni de la portada, MUST llevar metadatos (EXIF ni XMP), para que no se publiquen datos de ubicación o de la cámara. La verificación del sitio SHALL fallar nombrando cada archivo que los lleve.

#### Scenario: Foto con ubicación
- **WHEN** una fotografía de una obra lleva datos EXIF con su ubicación
- **THEN** la verificación del sitio falla y nombra ese archivo

#### Scenario: Fotos limpias
- **WHEN** ninguna fotografía de origen lleva metadatos
- **THEN** la verificación pasa este control

### Requirement: Lado mayor de las fotografías de origen
El lado mayor de cada fotografía de origen MUST medir 2000 px o menos en las obras y 2880 px o menos en la portada del inicio, sin importar cómo llegó la foto al sitio. La verificación del sitio SHALL fallar nombrando cada archivo que pase su límite y su medida.

#### Scenario: Foto de obra demasiado grande
- **WHEN** una fotografía de una obra mide 4032 × 3024 px
- **THEN** la verificación del sitio falla, nombra el archivo y dice que su lado mayor es de 4032 px, con límite de 2000

#### Scenario: Lámina de portada a 2880 px
- **WHEN** una fotografía de la portada del inicio mide 2880 × 2160 px
- **THEN** la verificación pasa este control

#### Scenario: Foto de obra a 1920 px
- **WHEN** una fotografía de una obra mide 1920 × 1440 px
- **THEN** la verificación pasa este control

### Requirement: Portada a la resolución de la pantalla
Cada fotografía de la portada del inicio SHALL declarar al navegador el ancho con que se pinta al cubrir la portada: el ancho de la pantalla si la pantalla es más ancha (en proporción) que la foto, y el alto de la pantalla por la proporción de la foto si es más alta. Así el navegador SHALL descargar, según la densidad de la pantalla, una versión que cubra ese ancho, o la mayor que exista si ninguna alcanza.

#### Scenario: Teléfono de alta densidad
- **WHEN** un teléfono de 390 × 844 px con densidad 3 abre el inicio
- **THEN** la primera fotografía de la portada se descarga en la versión más ancha que se genera de ella, y no en la de 1200 px

#### Scenario: Notebook de alta densidad
- **WHEN** una pantalla de 1440 × 900 px con densidad 2 abre el inicio
- **THEN** la primera fotografía se descarga en la versión más ancha que se genera de ella

#### Scenario: Monitor de densidad normal
- **WHEN** una pantalla de 1920 × 1080 px con densidad 1 abre el inicio
- **THEN** la primera fotografía se descarga en una versión de al menos 1920 px de ancho y no en la más ancha si hay una menor que basta

### Requirement: Láminas de portada ampliadas
Una fotografía de la portada del inicio MAY ser una ampliación de la foto de una obra hecha con `pnpm reescalar`, para que no se vea pixelada a pantalla completa. La ampliación SHALL respetar el lado mayor y la ausencia de metadatos de las fotos de origen de la portada. La foto de la obra MUST NOT cambiar.

#### Scenario: Lámina ampliada
- **WHEN** la foto de una obra mide 1920 × 1440 px y se usa en la portada
- **THEN** su lámina mide 2880 × 2160 px, sin metadatos, y la foto de la ficha sigue midiendo 1920 × 1440 px

#### Scenario: Lámina que ya tiene resolución
- **WHEN** una lámina de la portada ya mide 2880 px de ancho
- **THEN** no se amplía
