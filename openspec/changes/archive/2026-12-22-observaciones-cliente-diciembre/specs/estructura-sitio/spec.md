# Spec Delta

## MODIFIED Requirements

### Requirement: Cabecera común
Todas las páginas SHALL mostrar una cabecera con el logo de la oficina (su marca) a la izquierda, que enlaza al inicio, y un botón de menú tipo hamburguesa a la derecha. El logo SHALL medir 52 px de alto en teléfono y 64 px desde 720 px de ancho. En el inicio la cabecera SHALL ir superpuesta y transparente sobre la fotografía de la portada; en las demás páginas SHALL tener fondo azul marino. El menú SHALL listar «Quiénes somos», «Obras», «Contacto» y las redes de la oficina que tengan dirección, y SHALL poder abrirse y cerrarse sin scripts.

#### Scenario: Volver al inicio desde el logo
- **WHEN** la persona pulsa el logo desde una ficha
- **THEN** navega a la página de inicio

#### Scenario: Logo accesible
- **WHEN** un lector de pantalla llega al logo
- **THEN** lo anuncia como «Bueno Valdivia Arquitectos»

#### Scenario: Logo a la izquierda
- **WHEN** se abre cualquier página en pantallas de 390 px y de 1440 px de ancho
- **THEN** el logo queda alineado con el margen izquierdo de la página y el botón de menú con el derecho

#### Scenario: Logo más grande
- **WHEN** se abre cualquier página en una pantalla de 1440 px de ancho
- **THEN** el logo de la cabecera mide 64 px de alto, conservando sus proporciones

#### Scenario: Cabecera sobre la portada
- **WHEN** se abre la página de inicio
- **THEN** el logo y el botón de menú se ven sobre la fotografía, sin franja de color propia, y siguen legibles sobre cualquier fotografía de la portada

#### Scenario: Cabecera en otras páginas
- **WHEN** se abre la ficha de una obra o la página de «no encontrado»
- **THEN** la cabecera tiene fondo azul marino con el mismo logo a la izquierda y el mismo botón de menú

#### Scenario: Abrir y usar el menú
- **WHEN** la persona pulsa el botón de menú y luego «Contacto»
- **THEN** el menú se cierra y la página se desplaza al bloque de contacto del pie

#### Scenario: Ir a «Quiénes somos» desde una ficha
- **WHEN** la persona abre el menú en la ficha de una obra y pulsa «Quiénes somos»
- **THEN** navega al inicio, posicionado en la sección «Quiénes somos»

#### Scenario: Orden del menú
- **WHEN** la persona abre el menú
- **THEN** «Quiénes somos» es la primera opción, seguida de «Obras» y «Contacto»

#### Scenario: Menú anunciado
- **WHEN** un lector de pantalla llega al botón de menú
- **THEN** lo anuncia con un nombre como «Menú» y, si está abierto, lo indica

### Requirement: Identidad visual
El sitio SHALL usar azul marino `#0d1828` en la cabecera de las páginas interiores, el velo de la portada y el pie; fondo claro `#f4f3ef` en el contenido; y la tipografía geométrica Jost, de estilo Futura, con títulos grandes en mayúsculas y texto pequeño en mayúsculas espaciadas para rótulos y enlaces. El logo SHALL usarse en su versión clara sobre fondo azul o fotografía.

#### Scenario: Coherencia entre páginas
- **WHEN** se comparan el inicio, una ficha y la página de «no encontrado»
- **THEN** las tres usan los mismos colores, la misma tipografía y la misma cabecera y pie

#### Scenario: Tipografía de estilo Futura
- **WHEN** se revisa cualquier texto del sitio
- **THEN** se ve en Jost, servida desde el propio sitio, y ningún texto usa Archivo

#### Scenario: Contraste del texto
- **WHEN** se mide el contraste del texto pequeño sobre sus fondos
- **THEN** cumple al menos la relación 4,5:1

#### Scenario: Contraste sobre la portada
- **WHEN** se mide el contraste del nombre de la oficina y del logo sobre cada fotografía de la portada con su velo
- **THEN** cumple al menos la relación 4,5:1 para el texto pequeño y 3:1 para el título y el logo
