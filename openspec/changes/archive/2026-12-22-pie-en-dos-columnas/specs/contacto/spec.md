# Spec Delta

## MODIFIED Requirements

### Requirement: Sección de contacto en todas las páginas
Todas las páginas SHALL terminar con una sección de contacto sobre fondo azul con, en este orden: el nombre de la oficina con sus integrantes centrado arriba, tal como en el centro de la portada; dos columnas «Oficina» y «Contacto»; y, al cierre, la marca de la oficina y el texto «Chile · Más de 30 años». La sección SHALL llevar el título «Contacto» para lectores de pantalla. El sitio MUST NOT incluir formulario de contacto.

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
- **THEN** encuentra la sección como «Contacto», y dentro de ella «Oficina» y «Contacto», sin un encabezado «Redes»

### Requirement: Mapa de la oficina
El pie SHALL incluir, en la columna «Oficina» y bajo la dirección, un mapa integrado de Google Maps centrado en la dirección de la oficina, con un nombre accesible que indique que es el mapa de la oficina de Bueno Valdivia Arquitectos. El mapa SHALL tener proporción 4:3, ocupar como máximo el ancho de su columna y medir como máximo 380 px de ancho, y MUST NOT desbordar la pantalla desde 320 px. La dirección que busca el mapa SHALL definirse en el mismo lugar que los demás datos de contacto.

#### Scenario: Ver el mapa
- **WHEN** la persona llega al pie de cualquier página
- **THEN** ve un mapa de Google Maps con la ubicación de Comandante Whiteside 4903, San Miguel, Santiago, y puede moverlo, acercarlo y abrirlo en Google Maps desde el propio mapa

#### Scenario: Mapa accesible
- **WHEN** un lector de pantalla llega al mapa
- **THEN** lo anuncia como el mapa de la oficina de Bueno Valdivia Arquitectos

#### Scenario: Mapa en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** el mapa ocupa el ancho disponible entre los márgenes, en proporción 4:3, sin desplazamiento horizontal

#### Scenario: Cambiar la dirección del mapa
- **WHEN** se cambia en la configuración la dirección que busca el mapa y se reconstruye el sitio
- **THEN** el mapa de todas las páginas muestra la ubicación nueva

#### Scenario: Mapa contenido en su columna
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** el mapa queda dentro de la columna «Oficina», mide como máximo 380 px de ancho y su alto es tres cuartos de su ancho

## ADDED Requirements

### Requirement: Dos columnas simétricas en el pie
Bajo el nombre, el pie SHALL mostrar dos columnas de igual ancho, cada una con su rótulo y en este orden: «Oficina» (dirección y mapa) y «Contacto» (correo, teléfono, botón «Escribir por WhatsApp» y, debajo, los enlaces a las redes). Desde 720 px SHALL verse en una fila; por debajo, una bajo otra. Los datos SHALL ir uno por línea, sin separadores de puntuación.

#### Scenario: Columnas iguales en escritorio
- **WHEN** se abre cualquier página en una pantalla de 1440 px de ancho y se llega al pie
- **THEN** las columnas «Oficina» y «Contacto» se ven en una fila, de izquierda a derecha, con el mismo ancho (±2 px) y separadas por una línea fina vertical

#### Scenario: Simetría
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** la fila de columnas está centrada en la página (a ±2 px) y la línea que las separa cae bajo el centro del nombre (a ±2 px)

#### Scenario: Contenido de cada columna
- **WHEN** se lee el pie
- **THEN** «Oficina» tiene la dirección y el mapa, sin un enlace aparte «Abrir en Google Maps»; y «Contacto», el correo, el teléfono, el botón de WhatsApp e Instagram y Facebook

#### Scenario: Apiladas en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** las columnas se ven una bajo otra, en el orden Oficina, Contacto, centradas y sin desbordar

### Requirement: Columnas equilibradas
Desde 720 px, los rótulos «Oficina» y «Contacto» SHALL quedar a la misma altura, y el contenido de la columna más baja SHALL quedar centrado verticalmente respecto del de la más alta, para que el espacio en blanco se reparta por igual arriba y abajo.

#### Scenario: Rótulos alineados
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** los rótulos «Oficina» y «Contacto» tienen el mismo borde superior (±2 px)

#### Scenario: Contenido centrado
- **WHEN** se mide en una pantalla de 1440 px el bloque de contenido de cada columna (todo lo que va bajo su rótulo)
- **THEN** el centro vertical del bloque de «Contacto» coincide con el centro vertical del bloque de «Oficina» (±4 px)

### Requirement: Redes integradas en «Contacto»
Los enlaces a las redes con dirección SHALL ir dentro de la columna «Contacto», debajo del botón «Escribir por WhatsApp», en una sola fila centrada y sin rótulo propio. Cada enlace SHALL conservar el logo de su red, abrirse en una pestaña nueva y medir al menos 44 px de alto.

#### Scenario: Redes bajo el botón
- **WHEN** se abre el pie en pantallas de 390 px y de 1440 px de ancho
- **THEN** Instagram y Facebook se ven en la columna «Contacto», debajo del botón de WhatsApp, uno al lado del otro y centrados

#### Scenario: Sin columna de redes
- **WHEN** se revisa el pie
- **THEN** no hay un rótulo ni una columna «Redes»

## REMOVED Requirements

### Requirement: Abrir la ubicación en Google Maps
**Reason**: El mapa integrado ya trae su propio botón «Abrir en Maps»; el enlace aparte «Abrir en Google Maps» sobraba.
**Migration**: Para abrir la ubicación en Google Maps se usa el botón del propio mapa.

### Requirement: Tres columnas simétricas en el pie
**Reason**: La columna «Redes» quedaba casi vacía; se pidió dividir el pie en dos columnas e integrar las redes bajo «Contacto».
**Migration**: «Dos columnas simétricas en el pie» y «Redes integradas en «Contacto»» la reemplazan; el contenido de «Oficina» y «Contacto» no cambia, y las redes pasan al final de «Contacto».
