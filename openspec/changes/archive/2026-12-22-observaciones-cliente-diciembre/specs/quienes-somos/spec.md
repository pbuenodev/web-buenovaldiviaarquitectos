# Spec Delta

## Purpose

Presenta a la oficina Bueno Valdivia Arquitectos con un texto breve escrito por el cliente: su formación, su trayectoria, su calidad de revisores y dónde se encuentra, accesible desde el menú de cualquier página.

## ADDED Requirements

### Requirement: Sección «Quiénes somos» en el inicio
La página de inicio SHALL incluir, entre la portada y la grilla de obras, una sección con el rótulo «Quiénes somos» y el texto de presentación de la oficina. La sección SHALL tener la dirección de ancla `#quienes-somos`.

#### Scenario: Ver la presentación
- **WHEN** la persona se desplaza bajo la portada del inicio
- **THEN** ve el rótulo «Quiénes somos» y el texto de la oficina antes de los filtros y la grilla de obras

#### Scenario: Enlace directo
- **WHEN** una persona abre la dirección del inicio terminada en `#quienes-somos`
- **THEN** la página se abre posicionada en la sección «Quiénes somos»

### Requirement: Contenido de la presentación
El texto SHALL decir que la oficina está formada por arquitectos titulados en 1993 y 2024 en la Universidad de Chile, que desde 1994 diseñan viviendas, oficinas y establecimientos educacionales, que cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar, que son arquitectos Revisores de Primera Categoría y que la oficina está en Comandante Whiteside 4903, oficina 402, San Miguel, Santiago.

#### Scenario: Datos de la oficina
- **WHEN** la persona lee la sección «Quiénes somos»
- **THEN** encuentra la Universidad de Chile, los años 1993, 2024 y 1994, la mención «Revisores de Primera Categoría» y la dirección «Comandante Whiteside 4903, oficina 402, San Miguel, Santiago»

#### Scenario: Ortografía corregida
- **WHEN** se revisa el texto publicado
- **THEN** lleva tildes y mayúsculas correctas («También», «Categoría») aunque el documento del cliente no las traiga

### Requirement: Contacto en la presentación
La sección «Quiénes somos» SHALL mostrar el correo de la oficina como enlace que abre un mensaje nuevo y el teléfono de la oficina, tomados del mismo lugar que los demás datos de contacto.

#### Scenario: Escribir un correo
- **WHEN** la persona pulsa el correo en la sección «Quiénes somos»
- **THEN** su programa de correo abre un mensaje nuevo dirigido a `buenovaldivia@gmail.com`

#### Scenario: Teléfono visible
- **WHEN** la persona lee la sección «Quiénes somos»
- **THEN** ve el número `+56 9 9979 4109`

### Requirement: Presentación legible en todos los anchos
La sección SHALL leerse en un ancho de línea cómodo (como máximo unos 70 caracteres por línea) y MUST NOT desbordar la pantalla desde 320 px de ancho.

#### Scenario: Teléfono
- **WHEN** se abre el inicio en una pantalla de 390 px de ancho
- **THEN** la sección «Quiénes somos» se lee completa sin desplazamiento horizontal

#### Scenario: Escritorio
- **WHEN** se abre el inicio en una pantalla de 1440 px de ancho
- **THEN** el texto no se extiende a todo el ancho de la página, sino en una columna de lectura
