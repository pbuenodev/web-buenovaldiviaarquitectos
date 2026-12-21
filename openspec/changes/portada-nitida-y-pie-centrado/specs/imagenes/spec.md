# Spec Delta

## ADDED Requirements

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
