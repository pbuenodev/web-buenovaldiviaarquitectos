# Spec Delta

## MODIFIED Requirements

### Requirement: Sección «Quiénes somos» en el inicio
La página de inicio SHALL incluir, entre la portada y la grilla de obras, una sección con el rótulo «Quiénes somos», una frase destacada, el texto de presentación de la oficina y sus datos clave. La sección SHALL tener la dirección de ancla `#quienes-somos`. Desde 720 px de ancho, la frase destacada SHALL ir en una columna a la izquierda y el texto en otra a la derecha; por debajo de 720 px SHALL apilarse: frase, texto y datos clave.

#### Scenario: Ver la presentación
- **WHEN** la persona se desplaza bajo la portada del inicio
- **THEN** ve el rótulo «Quiénes somos», la frase destacada, el texto de la oficina y sus datos clave antes de los filtros y la grilla de obras

#### Scenario: Enlace directo
- **WHEN** una persona abre la dirección del inicio terminada en `#quienes-somos`
- **THEN** la página se abre posicionada en la sección «Quiénes somos»

#### Scenario: Dos columnas en escritorio
- **WHEN** se abre el inicio en una pantalla de 1440 px de ancho
- **THEN** la frase destacada y el texto comparten fila: la frase a la izquierda y el texto a la derecha, sin solaparse

#### Scenario: Apilado en teléfono
- **WHEN** se abre el inicio en una pantalla de 390 px de ancho
- **THEN** la frase destacada va arriba, el texto debajo y los datos clave al final, uno bajo otro

### Requirement: Contenido de la presentación
La frase destacada SHALL ser «Cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar.», en un tamaño claramente mayor que el texto. El texto SHALL decir que la oficina diseña viviendas, oficinas y establecimientos educacionales. La formación en la Universidad de Chile (1993 y 2024), el año de inicio (1994) y la calidad de Revisores de Primera Categoría SHALL decirse solo en los datos clave: la sección MUST NOT repetir ninguno de esos datos en el texto ni en la frase destacada. La sección MUST NOT mostrar la dirección de la oficina, su correo ni su teléfono.

#### Scenario: Datos de la oficina
- **WHEN** la persona lee la sección «Quiénes somos»
- **THEN** encuentra la Universidad de Chile, los años 1993, 2024 y 1994 y la mención «Revisores» de «Primera Categoría», y no encuentra «Comandante Whiteside», `buenovaldivia@gmail.com` ni `+56 9 9979 4109`

#### Scenario: Sin información repetida
- **WHEN** se cuenta en la sección cuántas veces aparecen «1994», «1993», «2024», «Universidad de Chile» y «Revisores»
- **THEN** cada uno aparece exactamente una vez, en los datos clave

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

## ADDED Requirements

### Requirement: Datos clave de la oficina
Bajo la frase y el texto, la sección SHALL mostrar tres datos clave, cada uno con una cifra o nombre destacado y una leyenda breve: «1994» con «Diseñando desde», «Universidad de Chile» con «Titulados en 1993 y 2024», y «Revisores» con «de Primera Categoría». Desde 720 px SHALL verse en una fila, separados por líneas finas; por debajo de 720 px, uno bajo otro.

#### Scenario: Tres datos en una fila
- **WHEN** se abre el inicio en una pantalla de 1440 px de ancho
- **THEN** los tres datos clave se ven en una misma fila, en ese orden, separados por líneas finas

#### Scenario: Datos en teléfono
- **WHEN** se abre el inicio en una pantalla de 390 px de ancho
- **THEN** los tres datos clave se ven uno bajo otro, completos y sin desbordar

#### Scenario: Lectura accesible
- **WHEN** un lector de pantalla recorre los datos clave
- **THEN** los anuncia como una lista de tres elementos, cada uno con su cifra y su leyenda juntas

## REMOVED Requirements

### Requirement: Contacto en la presentación
**Reason**: Se pidió quitar de «Quiénes somos» la dirección, el correo y el teléfono para dejarlos explícitos en un solo lugar, el pie.
**Migration**: El correo, el teléfono y la dirección se muestran en la sección de contacto del pie, presente en todas las páginas.
