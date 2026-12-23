# Spec Delta

## MODIFIED Requirements

### Requirement: Sección de contacto en todas las páginas
Todas las páginas SHALL terminar con una sección de contacto sobre fondo azul con, en este orden: el nombre de la oficina con sus integrantes centrado arriba, tal como en el centro de la portada; tres columnas «Oficina», «Contacto» y «Redes»; y, al cierre, la marca de la oficina y el texto «Chile · Más de 30 años». La sección SHALL llevar el título «Contacto» para lectores de pantalla. El sitio MUST NOT incluir formulario de contacto.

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
- **THEN** el nombre y los integrantes quedan centrados en la página (a ±2 px del centro horizontal) y el contenido de cada columna queda centrado en su columna

#### Scenario: Título para lectores
- **WHEN** un lector de pantalla recorre los encabezados de cualquier página
- **THEN** encuentra la sección como «Contacto», y dentro de ella «Oficina», «Contacto» y «Redes»

### Requirement: Mapa de la oficina
El pie SHALL incluir, en la columna «Oficina» y bajo la dirección, un mapa integrado de Google Maps centrado en la dirección de la oficina, con un nombre accesible que indique que es el mapa de la oficina de Bueno Valdivia Arquitectos. El mapa SHALL tener proporción 4:3, ocupar como máximo el ancho de su columna y medir como máximo 420 px de ancho, y MUST NOT desbordar la pantalla desde 320 px. La dirección que busca el mapa SHALL definirse en el mismo lugar que los demás datos de contacto.

#### Scenario: Ver el mapa
- **WHEN** la persona llega al pie de cualquier página
- **THEN** ve un mapa de Google Maps con la ubicación de Comandante Whiteside 4903, San Miguel, Santiago, y puede moverlo y acercarlo

#### Scenario: Mapa accesible
- **WHEN** un lector de pantalla llega al mapa
- **THEN** lo anuncia como el mapa de la oficina de Bueno Valdivia Arquitectos

#### Scenario: Mapa en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** el mapa ocupa el ancho disponible entre los márgenes, en proporción 4:3, sin desplazamiento horizontal

#### Scenario: Cambiar la dirección del mapa
- **WHEN** se cambia en la configuración la dirección que busca el mapa y se reconstruye el sitio
- **THEN** el mapa y el enlace «Abrir en Google Maps» de todas las páginas muestran la ubicación nueva

#### Scenario: Mapa contenido en su columna
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** el mapa queda dentro de la columna «Oficina», mide como máximo 420 px de ancho y su alto es tres cuartos de su ancho

## ADDED Requirements

### Requirement: Tres columnas simétricas en el pie
Bajo el nombre, el pie SHALL mostrar tres columnas de igual ancho, cada una con su rótulo y en este orden: «Oficina», «Contacto» y «Redes». Desde 720 px SHALL verse en una fila separada por líneas finas; por debajo, una bajo otra. Los datos de cada columna SHALL ir uno por línea, sin separadores de puntuación.

#### Scenario: Columnas iguales en escritorio
- **WHEN** se abre cualquier página en una pantalla de 1440 px de ancho y se llega al pie
- **THEN** las columnas «Oficina», «Contacto» y «Redes» se ven en una fila, de izquierda a derecha, con el mismo ancho (±2 px) y separadas por líneas finas

#### Scenario: Contenido de cada columna
- **WHEN** se lee el pie
- **THEN** «Oficina» tiene la dirección, el mapa y «Abrir en Google Maps»; «Contacto», el correo, el teléfono y el botón de WhatsApp; y «Redes», Instagram y Facebook

#### Scenario: Apiladas en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** las columnas se ven una bajo otra, en el orden Oficina, Contacto, Redes, centradas y sin desbordar

#### Scenario: Simetría
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** la fila de columnas está centrada en la página (a ±2 px), igual que el nombre, y la columna «Contacto» queda bajo el centro del nombre

### Requirement: Pie de altura contenida
El pie completo, desde su borde superior hasta el final del cierre, MUST NOT medir más de 900 px de alto en una pantalla de 1440 px de ancho, para que se pueda ver de una vez en un escritorio habitual.

#### Scenario: Pie en una pantalla
- **WHEN** se mide la sección de contacto en una pantalla de 1440 × 900 px
- **THEN** su alto total es de 900 px o menos

## REMOVED Requirements

### Requirement: Datos del pie con aire
**Reason**: Pensado para la columna única centrada, que se reemplaza por tres columnas; las distancias teléfono→mapa y mapa→botón ya no aplican.
**Migration**: «Tres columnas simétricas en el pie» mantiene un dato por línea y sin separadores de puntuación; el aire lo dan las columnas y sus líneas.
