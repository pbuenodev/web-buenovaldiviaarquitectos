# Spec Delta

## MODIFIED Requirements

### Requirement: Sección de contacto en todas las páginas
Todas las páginas SHALL terminar con una sección de contacto sobre fondo azul con, en este orden: el nombre de la oficina con sus integrantes centrado arriba, tal como en el centro de la portada; dos columnas «Oficina» y «Contacto»; y una franja de cierre con la marca de la oficina, el enlace a Facebook y el texto «Chile · Más de 30 años». La sección SHALL llevar el título «Contacto» para lectores de pantalla. El sitio MUST NOT incluir formulario de contacto.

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

### Requirement: Logos de marcas desde fuentes oficiales
Los logos de WhatsApp y Facebook SHALL provenir de los recursos de marca oficiales de cada empresa, en formato SVG, y SHALL servirse desde el propio sitio, sin alterar su forma ni sus proporciones.

#### Scenario: Carga del pie
- **WHEN** se abre cualquier página y se revisan las solicitudes de red
- **THEN** ningún logo de marca se solicita a un dominio de terceros

#### Scenario: Nitidez en pantallas de alta densidad
- **WHEN** se ve el pie en una pantalla de alta densidad
- **THEN** los logos se ven nítidos, sin pixelado

### Requirement: Dos columnas simétricas en el pie
Bajo el nombre, el pie SHALL mostrar dos columnas de igual ancho, cada una con su rótulo y en este orden: «Oficina» (dirección y mapa) y «Contacto» (correo, teléfono y botón «Escribir por WhatsApp»). Desde 720 px SHALL verse en una fila; por debajo, una bajo otra. Los datos SHALL ir uno por línea, sin separadores de puntuación.

#### Scenario: Columnas iguales en escritorio
- **WHEN** se abre cualquier página en una pantalla de 1440 px de ancho y se llega al pie
- **THEN** las columnas «Oficina» y «Contacto» se ven en una fila, de izquierda a derecha, con el mismo ancho (±2 px) y separadas por una línea fina vertical

#### Scenario: Simetría
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** la fila de columnas está centrada en la página (a ±2 px) y la línea que las separa cae bajo el centro del nombre (a ±2 px)

#### Scenario: Contenido de cada columna
- **WHEN** se lee el pie
- **THEN** «Oficina» tiene la dirección y el mapa, sin un enlace aparte «Abrir en Google Maps»; y «Contacto», el correo, el teléfono y el botón de WhatsApp, sin enlaces a redes

#### Scenario: Apiladas en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** las columnas se ven una bajo otra, en el orden Oficina, Contacto, centradas y sin desbordar

## ADDED Requirements

### Requirement: Enlace a Facebook
La sección de contacto SHALL incluir un enlace a la página de Facebook de la oficina, `https://www.facebook.com/p/Bueno-Valdivia-Arquitectos-100063503113082/`, que se abre en una pestaña nueva y muestra el logo oficial de Facebook junto a su nombre, en una versión monocromática clara legible sobre el fondo azul. El sitio MUST NOT enlazar a Instagram.

#### Scenario: Abrir Facebook
- **WHEN** la persona pulsa «Facebook» en el pie
- **THEN** la página de Bueno Valdivia Arquitectos en Facebook se abre en una pestaña nueva y el portafolio sigue abierto

#### Scenario: Sin Instagram
- **WHEN** se revisa el pie de cualquier página
- **THEN** no hay enlace ni logo de Instagram

#### Scenario: Red social sin dirección configurada
- **WHEN** una red social no tiene dirección configurada
- **THEN** su enlace no se muestra, ni su logo

### Requirement: Franja de cierre del pie
La franja de cierre SHALL mostrar la marca, el enlace a Facebook y el texto «Chile · Más de 30 años». Desde 720 px SHALL ir en una fila: la marca a la izquierda, Facebook al centro de la página y el texto a la derecha. Por debajo de 720 px, los tres SHALL apilarse centrados. El enlace MUST medir al menos 44 px de alto.

#### Scenario: Cierre en escritorio
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** la marca, Facebook y «Chile · Más de 30 años» se ven en una fila, de izquierda a derecha, y el centro del enlace a Facebook está a ±2 px del centro de la página

#### Scenario: Cierre en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** la marca, Facebook y el texto se ven uno bajo otro, centrados y sin desbordar

## REMOVED Requirements

### Requirement: Redes integradas en «Contacto»
**Reason**: Al quitar Instagram, Facebook quedaba solo bajo el botón de WhatsApp. El usuario pidió redistribuir el pie para que se vea profesional.
**Migration**: El enlace a Facebook pasa a la franja de cierre («Franja de cierre del pie»). La columna «Contacto» conserva correo, teléfono y el botón de WhatsApp.

### Requirement: Redes sociales
**Reason**: El usuario pidió quitar Instagram y dejar solo el enlace directo a la página de Facebook de la oficina.
**Migration**: «Enlace a Facebook» lo reemplaza; Instagram deja de enlazarse y su logo se retira del sitio.
