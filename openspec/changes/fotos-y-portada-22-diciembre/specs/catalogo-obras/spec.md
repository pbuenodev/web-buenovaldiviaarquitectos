# Spec Delta

## ADDED Requirements

### Requirement: Portada de Casa Punta del Lacho
La portada de «Casa Punta del Lacho» SHALL ser la fotografía de la casa blanca tras la reja blanca, con la calle de tierra en primer plano (hoy `foto-03`), elegida por el usuario el 22 de diciembre de 2026.

#### Scenario: Tarjeta de Punta del Lacho
- **WHEN** se mira la tarjeta de «Casa Punta del Lacho» en la grilla de obras
- **THEN** muestra la fotografía `foto-03` de esa obra

### Requirement: Galerías sin vistas casi repetidas
Una ficha MUST NOT mostrar dos fotografías casi iguales de la misma vista cuando el usuario pidió retirar una. Las fotografías que quedan SHALL seguir numeradas sin huecos desde `foto-01`.

#### Scenario: Punta del Lacho sin la foto repetida
- **WHEN** se abre la ficha de «Casa Punta del Lacho»
- **THEN** se ven 4 fotografías, `foto-01` a `foto-04`, sin la versión casi igual de `foto-03` que llegó en la entrega del 22 de diciembre

#### Scenario: Panamericana sin el pasillo repetido
- **WHEN** se abre la ficha de «Edificio Panamericana»
- **THEN** se ven 17 fotografías, `foto-01` a `foto-17`, con un solo pasillo de alfombra de colores

### Requirement: Lote 5 en obra entre las fotos generales
La fotografía del Lote 5 en obra (2019) SHALL mostrarse en «Fotos generales del condominio» y MUST NOT mostrarse en «Bosque Golf, Lote 5».

#### Scenario: Foto movida de obra
- **WHEN** se abren las fichas de «Bosque Golf, Lote 5» y de «Fotos generales del condominio»
- **THEN** Lote 5 muestra 14 fotografías, y Fotos generales muestra 24, con la del Lote 5 en obra al final y «Fotos generales del condominio» como texto alternativo

### Requirement: Aérea del condominio con la piscina terminada
La vista aérea del condominio SHALL mostrarse en su versión con agua en la piscina de la derecha, en la ficha de «Fotos generales del condominio» y en la primera lámina de la portada del inicio.

#### Scenario: Aérea en la ficha y en la portada
- **WHEN** se mira la vista aérea en la ficha de «Fotos generales del condominio» o en la primera lámina de la portada
- **THEN** la piscina de la derecha se ve con agua
