# Spec Delta

## MODIFIED Requirements

### Requirement: Sección de contacto en todas las páginas
Todas las páginas SHALL terminar con una sección de contacto sobre fondo azul, compuesta centrada, que muestra el rótulo «Contacto», el nombre de la oficina con sus integrantes tal como en el centro de la portada, la dirección de la oficina, el correo como enlace, el teléfono, el botón de WhatsApp, los enlaces a redes sociales y, al cierre, la marca de la oficina y el texto «Chile · Más de 30 años». El sitio MUST NOT incluir formulario de contacto ni mapa.

#### Scenario: Contacto al final del inicio
- **WHEN** la persona llega al final de la página de inicio
- **THEN** ve la sección de contacto completa

#### Scenario: Contacto al final de una ficha
- **WHEN** la persona llega al final de la ficha de cualquier obra
- **THEN** ve la misma sección de contacto

#### Scenario: Escribir un correo desde el pie
- **WHEN** la persona pulsa `buenovaldivia@gmail.com` en la sección de contacto
- **THEN** su programa de correo abre un mensaje nuevo dirigido a esa dirección

#### Scenario: Dirección explícita
- **WHEN** la persona lee la sección de contacto
- **THEN** encuentra «Comandante Whiteside 4903, oficina 402, San Miguel, Santiago», el correo y el teléfono `+56 9 9979 4109` como texto visible

#### Scenario: Composición centrada
- **WHEN** se abre cualquier página en pantallas de 390 px y de 1440 px de ancho
- **THEN** el nombre, los integrantes, la dirección, el correo, el teléfono, el botón de WhatsApp y las redes quedan centrados en la página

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

## ADDED Requirements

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
