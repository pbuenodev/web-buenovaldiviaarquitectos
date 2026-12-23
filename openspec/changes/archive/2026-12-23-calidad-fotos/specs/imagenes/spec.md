## MODIFIED Requirements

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
