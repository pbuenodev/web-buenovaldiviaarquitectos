# Spec Delta

## ADDED Requirements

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
