# Spec Delta

## MODIFIED Requirements

### Requirement: Portada de pantalla completa
La página de inicio SHALL abrir con una portada que ocupa toda la altura de la primera pantalla, con la cabecera superpuesta. Cada fotografía de la selección SHALL cubrir toda la portada, recortándose sin deformarse y sin franjas, conservando la zona indicada para ella (por omisión, el centro) para que la obra se vea en cualquier proporción de pantalla. Sobre las fotografías SHALL verse el nombre de la oficina, igual mientras cambian, con un velo azul marino que se oscurece hacia abajo.

#### Scenario: Primera carga
- **WHEN** una persona abre la página de inicio
- **THEN** ve la primera fotografía cubriendo la portada, con su velo azul, la cabecera sobre ella y el nombre de la oficina

#### Scenario: Fotografía extendida en escritorio
- **WHEN** se abre la página de inicio en una pantalla de 1440 × 900 px
- **THEN** cada fotografía cubre toda la portada, de borde a borde, sin franjas azules y sin deformarse

#### Scenario: Fotografía extendida en teléfono
- **WHEN** se abre la página de inicio en un teléfono de 390 × 844 px
- **THEN** cada fotografía cubre toda la portada sin franjas ni deformación, y la obra queda dentro de la parte visible

#### Scenario: Zona que se conserva al recortar
- **WHEN** una fotografía de la portada indica que se conserve su lado izquierdo y se abre en un teléfono de 390 × 844 px
- **THEN** la parte visible de la foto es la de su lado izquierdo

#### Scenario: Selección del cliente
- **WHEN** se recorre la portada completa
- **THEN** pasan cinco fotografías horizontales: Bosque Golf, El Condominio; Bosque Golf, Lote 4; Casa en El San Cristóbal; Edificio Central Tráfico Alameda y Bosque Golf, Lote 5, en ese orden, cada una con el nombre de su obra como texto alternativo

#### Scenario: El nombre no cambia con la fotografía
- **WHEN** la portada pasa de una fotografía a la siguiente
- **THEN** el nombre de la oficina y los integrantes se mantienen en el mismo lugar sin parpadear ni cambiar

#### Scenario: Sin controles de lámina
- **WHEN** se revisa la portada
- **THEN** no hay botones de anterior y siguiente, ni contador, ni enlace a una obra concreta

#### Scenario: Pantalla alta y estrecha
- **WHEN** se abre la página de inicio en un teléfono de 390 px de ancho
- **THEN** la portada ocupa toda la altura visible y el nombre y los integrantes caben sin desbordar

#### Scenario: Colegio Jean Jacques fuera de la portada
- **WHEN** se recorre la portada completa
- **THEN** ninguna fotografía tiene «Colegio Jean Jacques» como texto alternativo, y el colegio sigue con su ficha y su tarjeta en la grilla de obras
