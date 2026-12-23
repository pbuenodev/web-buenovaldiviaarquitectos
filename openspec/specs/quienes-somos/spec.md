# quienes-somos Specification

## Purpose
Presenta a la oficina Bueno Valdivia Arquitectos con un texto breve escrito por el cliente: su formación, su trayectoria, su calidad de revisores y dónde se encuentra, accesible desde el menú de cualquier página.

## Requirements

### Requirement: Contenido de la presentación
La frase destacada SHALL ser «Cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar.», en un tamaño claramente mayor que el texto. El texto SHALL decir que la oficina diseña viviendas, oficinas y establecimientos educacionales. La formación en la Universidad de Chile (1993 y 2024), el año de inicio (1994) y la calidad de Revisores de Primera Categoría SHALL decirse solo en los datos clave: la sección MUST NOT repetir ninguno de esos datos en el texto ni en la frase destacada. La sección MUST NOT mostrar la dirección de la oficina, su correo ni su teléfono.

#### Scenario: Datos de la oficina
- **WHEN** la persona lee la sección «Quiénes somos»
- **THEN** encuentra el logo de la Universidad de Chile, los años 1993, 2024 y 1994 y la mención «Revisores» de «Primera Categoría», y no encuentra «Comandante Whiteside», `buenovaldivia@gmail.com` ni `+56 9 9979 4109`

#### Scenario: Sin información repetida
- **WHEN** se cuenta en el texto visible de la sección cuántas veces aparecen «1994», «1993», «2024» y «Revisores»
- **THEN** cada uno aparece exactamente una vez, en los datos clave, y «Universidad de Chile» no aparece como texto fuera del logo

#### Scenario: Ortografía corregida
- **WHEN** se revisa el texto publicado
- **THEN** lleva tildes y mayúsculas correctas («Categoría», «conversación») aunque el documento del cliente no las traiga

#### Scenario: Frase destacada
- **WHEN** se compara el tamaño de letra de la frase destacada con el del texto
- **THEN** la frase es al menos 1,5 veces más grande

### Requirement: Presentación legible en todos los anchos
La sección SHALL leerse en un ancho de línea cómodo (como máximo unos 70 caracteres por línea en el texto) y MUST NOT desbordar la pantalla desde 320 px de ancho.

#### Scenario: Teléfono
- **WHEN** se abre el inicio en una pantalla de 390 px de ancho
- **THEN** la sección «Quiénes somos» se lee completa sin desplazamiento horizontal

#### Scenario: Escritorio
- **WHEN** se abre el inicio en una pantalla de 1440 px de ancho
- **THEN** la columna del texto no supera unos 70 caracteres por línea

### Requirement: Datos clave de la oficina
Bajo la frase y el texto, la sección SHALL mostrar tres datos clave, centrados y en este orden: «Diseñando desde» **arriba** de «1994»; el logo de la Universidad de Chile con «Titulados en 1993 y 2024» debajo; y «Revisores» con «de Primera Categoría» debajo. Desde 720 px SHALL verse en una fila, separados por líneas finas; por debajo de 720 px, uno bajo otro.

#### Scenario: Tres datos en una fila
- **WHEN** se abre el inicio en una pantalla de 1440 px de ancho
- **THEN** los tres datos clave se ven en una misma fila, en ese orden, separados por líneas finas y con su contenido centrado

#### Scenario: Datos en teléfono
- **WHEN** se abre el inicio en una pantalla de 390 px de ancho
- **THEN** los tres datos clave se ven uno bajo otro, centrados, completos y sin desbordar

#### Scenario: Leyenda sobre el año
- **WHEN** se lee el primer dato clave
- **THEN** «Diseñando desde» está encima de «1994»

#### Scenario: Lectura accesible
- **WHEN** un lector de pantalla recorre los datos clave
- **THEN** los anuncia como una lista de tres elementos: «Diseñando desde 1994», «Universidad de Chile, Titulados en 1993 y 2024» y «Revisores de Primera Categoría»

### Requirement: Sección «Quiénes somos» centrada en el inicio
La página de inicio SHALL incluir, entre la portada y la grilla de obras, una sección con la frase destacada, el texto de presentación de la oficina y sus datos clave, todo centrado en una sola columna y en ese orden. La sección MUST NOT mostrar un rótulo visible «Quiénes somos», pero SHALL llevar ese título para lectores de pantalla y la dirección de ancla `#quienes-somos`.

#### Scenario: Ver la presentación
- **WHEN** la persona se desplaza bajo la portada del inicio
- **THEN** ve la frase destacada, el texto de la oficina y sus datos clave, centrados, antes de los filtros y la grilla de obras, y no ve el rótulo «Quiénes somos»

#### Scenario: Enlace directo
- **WHEN** una persona abre la dirección del inicio terminada en `#quienes-somos`, o pulsa «Quiénes somos» en el menú
- **THEN** la página se posiciona en la sección

#### Scenario: Una columna centrada
- **WHEN** se abre el inicio en pantallas de 390 px y de 1440 px de ancho
- **THEN** la frase destacada queda sobre el texto y ambos están centrados en la página (a ±2 px del centro horizontal), con el texto alineado al centro

#### Scenario: Sección anunciada
- **WHEN** un lector de pantalla recorre los encabezados del inicio
- **THEN** encuentra la sección como «Quiénes somos»

### Requirement: Logo de la Universidad de Chile
El dato clave de la formación SHALL mostrar el logo oficial de la Universidad de Chile (escudo con el nombre), servido desde el propio sitio sin alterar sus colores ni proporciones, con «Universidad de Chile» como texto alternativo y «Titulados en 1993 y 2024» como leyenda debajo.

#### Scenario: Logo visible
- **WHEN** se abre el inicio en una pantalla de 1440 px de ancho
- **THEN** el segundo dato clave muestra el escudo de la Universidad de Chile con su nombre, nítido, con la leyenda «Titulados en 1993 y 2024» debajo

#### Scenario: Logo accesible
- **WHEN** un lector de pantalla llega al logo
- **THEN** lo anuncia como «Universidad de Chile»

#### Scenario: Logo servido desde el sitio
- **WHEN** se revisan las solicitudes de red del inicio
- **THEN** el logo se pide al dominio del propio sitio
