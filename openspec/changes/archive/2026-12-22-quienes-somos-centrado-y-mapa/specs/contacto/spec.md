# Spec Delta

## MODIFIED Requirements

### Requirement: Sección de contacto en todas las páginas
Todas las páginas SHALL terminar con una sección de contacto sobre fondo azul, compuesta centrada, que muestra el rótulo «Contacto», el nombre de la oficina con sus integrantes tal como en el centro de la portada, la dirección de la oficina, el correo como enlace, el teléfono, un mapa de la ubicación de la oficina, el botón de WhatsApp, los enlaces a redes sociales y, al cierre, la marca de la oficina y el texto «Chile · Más de 30 años». El sitio MUST NOT incluir formulario de contacto.

#### Scenario: Contacto al final del inicio
- **WHEN** la persona llega al final de la página de inicio
- **THEN** ve la sección de contacto completa, con el mapa

#### Scenario: Contacto al final de una ficha
- **WHEN** la persona llega al final de la ficha de cualquier obra
- **THEN** ve la misma sección de contacto, con el mapa

#### Scenario: Escribir un correo desde el pie
- **WHEN** la persona pulsa `buenovaldivia@gmail.com` en la sección de contacto
- **THEN** su programa de correo abre un mensaje nuevo dirigido a esa dirección

#### Scenario: Dirección explícita
- **WHEN** la persona lee la sección de contacto
- **THEN** encuentra «Comandante Whiteside 4903, oficina 402, San Miguel, Santiago», el correo y el teléfono `+56 9 9979 4109` como texto visible

#### Scenario: Composición centrada
- **WHEN** se abre cualquier página en pantallas de 390 px y de 1440 px de ancho
- **THEN** el nombre, los integrantes, la dirección, el correo, el teléfono, el mapa, el botón de WhatsApp y las redes quedan centrados en la página

## ADDED Requirements

### Requirement: Datos del pie con aire
En el pie, la dirección, el correo y el teléfono SHALL ir cada uno en su propia línea, sin separadores de puntuación entre ellos, con al menos 12 px de separación vertical entre las cajas de líneas consecutivas. Entre el último de esos datos y el elemento que lo sigue (el mapa) SHALL haber al menos 40 px, y entre el mapa y el botón «Escribir por WhatsApp», al menos 40 px.

#### Scenario: Un dato por línea
- **WHEN** se abre cualquier página en pantallas de 390 px y de 1440 px de ancho y se llega al pie
- **THEN** la dirección, el correo y el teléfono se ven en tres líneas distintas, en ese orden, y no hay un « · » entre el correo y el teléfono

#### Scenario: Separación entre datos
- **WHEN** se miden las cajas de la dirección, el correo y el teléfono
- **THEN** entre cada una y la siguiente hay al menos 12 px de espacio libre

#### Scenario: Aire antes del botón
- **WHEN** se mide la distancia entre el teléfono y el mapa, y entre el mapa y el botón «Escribir por WhatsApp»
- **THEN** ambas son de al menos 40 px

### Requirement: Mapa de la oficina
El pie SHALL incluir, bajo los datos de la oficina, un mapa integrado de Google Maps centrado en su dirección, con un nombre accesible que indique que es el mapa de la oficina de Bueno Valdivia Arquitectos. El mapa SHALL medir como máximo 960 px de ancho y MUST NOT desbordar la pantalla desde 320 px. La dirección que busca el mapa SHALL definirse en el mismo lugar que los demás datos de contacto.

#### Scenario: Ver el mapa
- **WHEN** la persona llega al pie de cualquier página
- **THEN** ve un mapa de Google Maps con la ubicación de Comandante Whiteside 4903, San Miguel, Santiago, y puede moverlo y acercarlo

#### Scenario: Mapa accesible
- **WHEN** un lector de pantalla llega al mapa
- **THEN** lo anuncia como el mapa de la oficina de Bueno Valdivia Arquitectos

#### Scenario: Mapa en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** el mapa ocupa el ancho disponible entre los márgenes, sin desplazamiento horizontal

#### Scenario: Cambiar la dirección del mapa
- **WHEN** se cambia en la configuración la dirección que busca el mapa y se reconstruye el sitio
- **THEN** el mapa y el enlace «Abrir en Google Maps» de todas las páginas muestran la ubicación nueva

### Requirement: Carga diferida del mapa
El mapa SHALL cargarse solo cuando la persona se acerca al pie, no al abrir la página, para no pesar en la carga inicial ni pedir recursos a Google a quien no llega al pie.

#### Scenario: Carga diferida
- **WHEN** se abre la página de inicio y no se desplaza hasta el pie
- **THEN** no se hace ninguna solicitud a Google

#### Scenario: Carga al llegar
- **WHEN** la persona se desplaza hasta el pie
- **THEN** el mapa se carga y se ve

### Requirement: Abrir la ubicación en Google Maps
Junto al mapa SHALL haber un enlace «Abrir en Google Maps» que abre la ubicación de la oficina en Google Maps en una pestaña nueva, útil en teléfonos para pedir indicaciones con la aplicación.

#### Scenario: Abrir en Google Maps
- **WHEN** la persona pulsa «Abrir en Google Maps»
- **THEN** se abre Google Maps en una pestaña nueva con la ubicación de la oficina, y el portafolio sigue abierto

#### Scenario: Área pulsable
- **WHEN** se mide el enlace «Abrir en Google Maps»
- **THEN** mide al menos 44 px de alto
