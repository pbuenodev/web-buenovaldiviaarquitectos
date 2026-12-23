# Spec Delta

## MODIFIED Requirements

### Requirement: Movimiento reducido
Cuando el dispositivo indica preferencia por movimiento reducido, la portada MUST NOT avanzar sola ni aplicar fundido, y SHALL mostrar de forma fija la primera fotografía.

#### Scenario: Preferencia de movimiento reducido
- **WHEN** una persona con esa preferencia activa abre la página de inicio
- **THEN** ve la primera fotografía fija con el nombre de la oficina y la cabecera, y la fotografía no cambia

### Requirement: Nombre de la oficina en dos niveles con sus integrantes
En la portada, el nombre de la oficina SHALL presentarse en dos líneas: «BUENO VALDIVIA» en mayúsculas y debajo «Arquitectos», con solo la inicial en mayúscula y en un tamaño claramente menor. Bajo el nombre SHALL leerse, en una sola línea y en un tamaño aún menor, «Pablo A. Bueno Orellana – Teresa Y. Valdivia Ponce – Bruno A. Bueno Valdivia». El nombre MUST ser más pequeño que antes de este cambio y el bloque SHALL quedar más cerca del borde inferior de la portada. Los integrantes MUST NOT formar parte del título principal de la página.

#### Scenario: Jerarquía de tamaños
- **WHEN** se abre la página de inicio en una pantalla de 1440 px de ancho
- **THEN** «BUENO VALDIVIA» se ve más grande que «Arquitectos», «Arquitectos» más grande que los nombres de los integrantes, y «BUENO VALDIVIA» mide como máximo 64 px de alto de letra

#### Scenario: Mayúsculas solo en el apellido de la oficina
- **WHEN** se lee el nombre en la portada
- **THEN** «BUENO VALDIVIA» está en mayúsculas y «Arquitectos» se ve con inicial mayúscula y el resto en minúsculas

#### Scenario: Integrantes en la portada
- **WHEN** se abre la página de inicio en una pantalla de 1440 px de ancho
- **THEN** los tres integrantes se leen en ese orden en una sola línea, separados por « – »

#### Scenario: Integrantes en teléfono
- **WHEN** se abre la página de inicio en un teléfono de 390 px de ancho
- **THEN** los tres integrantes se leen completos en ese orden, sin desbordar la pantalla, aunque la línea deba partirse entre un integrante y otro

#### Scenario: Más cerca del borde inferior
- **WHEN** se abre la página de inicio en una pantalla de 1440 × 900 px
- **THEN** el borde inferior del bloque del nombre y los integrantes queda a no más de 120 px del borde inferior de la portada, sin tapar la flecha para bajar

#### Scenario: Título accesible
- **WHEN** un lector de pantalla anuncia el título principal del inicio
- **THEN** anuncia «Bueno Valdivia Arquitectos» sin los nombres de los integrantes

#### Scenario: Contraste de los integrantes
- **WHEN** se mide el contraste de los nombres de los integrantes sobre cada fotografía de la portada con su velo
- **THEN** cumple al menos la relación 4,5:1

## REMOVED Requirements

### Requirement: Acercamiento lento de cada fotografía de la portada
**Reason**: El cliente indicó que las fotos de la portada se ven demasiado grandes y no se aprecian los proyectos; con las fotografías completas y sin recorte, el acercamiento volvería a cortar los bordes.
**Migration**: Las fotografías quedan fijas en su tamaño completo mientras se ven; el avance automático y el fundido cruzado se mantienen sin cambios.
