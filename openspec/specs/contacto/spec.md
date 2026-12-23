# contacto Specification

## Purpose

Describe cómo una persona que recorre el portafolio llega a contactar a la oficina: un contacto discreto pero siempre accesible, por WhatsApp y redes sociales, sin formulario.

## Requirements

### Requirement: Sección de contacto en todas las páginas
Todas las páginas SHALL terminar con una sección de contacto sobre fondo azul con, en este orden y en una sola columna centrada: el nombre de la oficina con sus integrantes, tal como en el centro de la portada; la dirección de la oficina; el mapa; el botón «Escribir por WhatsApp»; y una franja de cierre con la marca, el correo, el teléfono, el enlace a Facebook y el texto «Chile · Más de 30 años». La sección SHALL llevar el título «Contacto» para lectores de pantalla. El sitio MUST NOT incluir formulario de contacto.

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
- **THEN** el nombre, la dirección, el mapa y el botón de WhatsApp quedan centrados en la página (a ±2 px del centro horizontal), uno bajo otro en ese orden

#### Scenario: Título para lectores
- **WHEN** un lector de pantalla recorre los encabezados de cualquier página
- **THEN** encuentra la sección como «Contacto», sin encabezados «Oficina» ni «Redes»

### Requirement: Acceso al contacto desde la cabecera
La cabecera SHALL incluir un enlace "Contacto" que lleva a la sección de contacto de la página actual, con desplazamiento suave salvo cuando el dispositivo prefiere movimiento reducido.

#### Scenario: Ir al contacto desde una ficha
- **WHEN** la persona pulsa "Contacto" en la cabecera mientras ve una ficha
- **THEN** la página se desplaza hasta la sección de contacto sin salir de la ficha

#### Scenario: Enlace directo al contacto
- **WHEN** una persona abre la dirección del inicio terminada en `#contacto`
- **THEN** la página se abre posicionada en la sección de contacto

### Requirement: Escribir por WhatsApp
El botón "Escribir por WhatsApp" SHALL abrir, en una pestaña nueva, una conversación con el número de la oficina y el mensaje "Hola, vi su portafolio y me gustaría conversar sobre un proyecto." ya escrito. El botón SHALL mostrar el logo oficial de WhatsApp, en sus colores originales, a la izquierda del texto. El número SHALL mostrarse también como texto en el pie, en la franja de cierre.

#### Scenario: Abrir la conversación
- **WHEN** la persona pulsa "Escribir por WhatsApp"
- **THEN** se abre una conversación de WhatsApp con el número de la oficina y el mensaje general ya escrito

#### Scenario: Número con espacios y signo más
- **WHEN** el número configurado es `+56 9 0000 0000`
- **THEN** se muestra tal cual en la franja de cierre y el enlace de WhatsApp usa solo sus dígitos (`56900000000`)

#### Scenario: Botón reconocible como WhatsApp
- **WHEN** la persona llega a la sección de contacto
- **THEN** el botón muestra el logo oficial de WhatsApp en sus colores originales junto al texto "Escribir por WhatsApp"

#### Scenario: Nombre accesible del botón
- **WHEN** un lector de pantalla llega al botón
- **THEN** lo anuncia como "Escribir por WhatsApp", sin leer el logo por separado

### Requirement: Datos de contacto en un único lugar
El número de WhatsApp, el correo y la dirección de la oficina, los mensajes ya escritos y las direcciones de las redes SHALL definirse en un único lugar del proyecto, de modo que cambiarlos allí los actualice en todas las páginas. El número SHALL ser el de la oficina, `+56 9 9979 4109`, y el correo `buenovaldivia@gmail.com`.

#### Scenario: Cambiar el número
- **WHEN** se cambia el número de WhatsApp en la configuración y se reconstruye el sitio
- **THEN** el botón del pie, el número visible y el botón de todas las fichas usan el número nuevo

#### Scenario: Número real de la oficina
- **WHEN** la persona pulsa «Escribir por WhatsApp»
- **THEN** se abre una conversación con `56999794109` y en el pie se lee `+56 9 9979 4109`

#### Scenario: Cambiar el correo
- **WHEN** se cambia el correo en la configuración y se reconstruye el sitio
- **THEN** el pie muestra y enlaza el correo nuevo

#### Scenario: Cambiar la dirección
- **WHEN** se cambia la dirección de la oficina en la configuración y se reconstruye el sitio
- **THEN** el pie de todas las páginas muestra la dirección nueva

### Requirement: Logos de marcas desde fuentes oficiales
Los logos de WhatsApp y Facebook SHALL provenir de los recursos de marca oficiales de cada empresa, en formato SVG, y SHALL servirse desde el propio sitio, sin alterar su forma ni sus proporciones.

#### Scenario: Carga del pie
- **WHEN** se abre cualquier página y se revisan las solicitudes de red
- **THEN** ningún logo de marca se solicita a un dominio de terceros

#### Scenario: Nitidez en pantallas de alta densidad
- **WHEN** se ve el pie en una pantalla de alta densidad
- **THEN** los logos se ven nítidos, sin pixelado

### Requirement: Tamaño de la marca en el pie
La marca de Bueno Valdivia Arquitectos en el cierre del pie SHALL mostrarse con 40 px de alto en teléfono y 48 px de alto desde 720 px de ancho, conservando sus proporciones.

#### Scenario: Marca en escritorio
- **WHEN** se abre el sitio en una pantalla de 1440 px de ancho
- **THEN** la marca del cierre del pie mide 48 px de alto

#### Scenario: Marca en teléfono
- **WHEN** se abre el sitio en una pantalla de 390 px de ancho
- **THEN** la marca del cierre del pie mide 40 px de alto y nada desborda la pantalla

### Requirement: Nombre de la oficina en el pie igual que en la portada
El pie SHALL repetir el bloque del nombre del centro de la portada, con la misma composición y jerarquía: «BUENO VALDIVIA» en mayúsculas, debajo «Arquitectos» con solo la inicial en mayúscula y en un tamaño menor, y debajo, en un tamaño aún menor y en una línea, «Pablo A. Bueno Orellana – Teresa Y. Valdivia Ponce – Bruno A. Bueno Valdivia». El nombre del pie MUST NOT ser un título de la página (encabezado) para no repetir el título principal del inicio.

#### Scenario: Mismo nombre que la portada
- **WHEN** se comparan en el inicio, a 1440 px de ancho, el bloque del nombre de la portada y el del pie
- **THEN** ambos tienen los mismos textos, los mismos tamaños de letra para cada nivel y la misma alineación centrada

#### Scenario: Integrantes en el pie
- **WHEN** se abre una ficha en una pantalla de 1440 px de ancho y se llega al pie
- **THEN** los tres integrantes se leen en ese orden en una sola línea, separados por « – »

#### Scenario: Integrantes en teléfono
- **WHEN** se abre cualquier página en un teléfono de 390 px de ancho y se llega al pie
- **THEN** los tres integrantes se leen completos, sin desbordar la pantalla, aunque la línea deba partirse entre un integrante y otro

#### Scenario: Un solo título principal
- **WHEN** un lector de pantalla lista los encabezados del inicio
- **THEN** solo hay un encabezado de primer nivel, «Bueno Valdivia Arquitectos», el de la portada

### Requirement: Carga diferida del mapa
El mapa SHALL cargarse solo cuando la persona se acerca al pie, no al abrir la página, para no pesar en la carga inicial ni pedir recursos a Google a quien no llega al pie.

#### Scenario: Carga diferida
- **WHEN** se abre la página de inicio y no se desplaza hasta el pie
- **THEN** no se hace ninguna solicitud a Google

#### Scenario: Carga al llegar
- **WHEN** la persona se desplaza hasta el pie
- **THEN** el mapa se carga y se ve

### Requirement: Pie de altura contenida
El pie completo, desde su borde superior hasta el final del cierre, MUST NOT medir más de 900 px de alto en una pantalla de 1440 px de ancho, para que se pueda ver de una vez en un escritorio habitual.

#### Scenario: Pie en una pantalla
- **WHEN** se mide la sección de contacto en una pantalla de 1440 × 900 px
- **THEN** su alto total es de 900 px o menos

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
La franja de cierre SHALL mostrar la marca, un grupo de enlaces y el texto «Chile · Más de 30 años». El grupo SHALL tener, en este orden: el correo, con un ícono de sobre, que abre un mensaje nuevo; el teléfono, con un ícono de teléfono, que inicia una llamada (`tel:` con el número en formato internacional); y Facebook, con su logo. Los íconos de sobre y de teléfono SHALL ser dibujos de trazo simple servidos desde el propio sitio, en el color del texto y ocultos a los lectores de pantalla. Cada enlace MUST medir al menos 44 px de alto. Desde 1080 px, la franja SHALL ir en una fila: la marca a la izquierda, el grupo al centro de la página y el texto a la derecha. Entre 720 y 1079 px, SHALL apilarse centrada: la marca, el grupo en una fila y el texto. Por debajo de 720 px, SHALL apilarse centrada con un enlace por línea.

#### Scenario: Cierre en escritorio
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** la marca, el correo, el teléfono, Facebook y «Chile · Más de 30 años» se ven en una fila, de izquierda a derecha, y el centro del grupo de enlaces está a ±2 px del centro de la página

#### Scenario: Cierre en pantalla intermedia
- **WHEN** se abre el pie en una pantalla de 800 px de ancho
- **THEN** la marca, el grupo de enlaces en una fila y el texto se ven uno bajo otro, centrados y sin desbordar

#### Scenario: Cierre en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** la marca, el correo, el teléfono, Facebook y el texto se ven uno bajo otro, centrados y sin desbordar

#### Scenario: Llamar desde el teléfono
- **WHEN** la persona pulsa `+56 9 9979 4109` en el pie
- **THEN** el teléfono ofrece llamar a `+56999794109`

#### Scenario: Íconos reconocibles
- **WHEN** se revisa la franja de cierre
- **THEN** el correo lleva un ícono de sobre y el teléfono un ícono de teléfono, a la izquierda del texto, y un lector de pantalla anuncia solo el correo y el número

### Requirement: Pie en una columna centrada
Bajo el nombre, el pie SHALL mostrar, en una sola columna centrada, la dirección de la oficina, el mapa y el botón «Escribir por WhatsApp», uno bajo otro. El pie MUST NOT dividirse en columnas ni llevar líneas divisorias verticales o rótulos «Oficina» y «Contacto».

#### Scenario: Orden en escritorio
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** la dirección, el mapa y el botón de WhatsApp se ven uno bajo otro, centrados, sin línea vertical ni rótulos «Oficina» o «Contacto»

#### Scenario: Orden en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** la dirección, el mapa y el botón de WhatsApp se ven uno bajo otro, centrados y sin desbordar

### Requirement: Mapa bajo la dirección
Bajo la dirección, el pie SHALL incluir un mapa integrado de Google Maps centrado en la dirección de la oficina, con un nombre accesible que indique que es el mapa de la oficina de Bueno Valdivia Arquitectos. El mapa SHALL tener proporción 4:3 y medir como máximo 380 px de ancho, y MUST NOT desbordar la pantalla desde 320 px. La dirección que busca el mapa SHALL definirse en el mismo lugar que los demás datos de contacto.

#### Scenario: Ver el mapa
- **WHEN** la persona llega al pie de cualquier página
- **THEN** ve un mapa de Google Maps con la ubicación de Comandante Whiteside 4903, San Miguel, Santiago, y puede moverlo, acercarlo y abrirlo en Google Maps desde el propio mapa

#### Scenario: Mapa accesible
- **WHEN** un lector de pantalla llega al mapa
- **THEN** lo anuncia como el mapa de la oficina de Bueno Valdivia Arquitectos

#### Scenario: Mapa en teléfono
- **WHEN** se abre el pie en una pantalla de 390 px de ancho
- **THEN** el mapa ocupa el ancho disponible entre los márgenes, en proporción 4:3, sin desplazamiento horizontal

#### Scenario: Mapa en escritorio
- **WHEN** se abre el pie en una pantalla de 1440 px de ancho
- **THEN** el mapa mide 380 px de ancho y su alto es tres cuartos de su ancho

#### Scenario: Cambiar la dirección del mapa
- **WHEN** se cambia en la configuración la dirección que busca el mapa y se reconstruye el sitio
- **THEN** el mapa de todas las páginas muestra la ubicación nueva
