# Spec Delta

## MODIFIED Requirements

### Requirement: Sección de contacto en todas las páginas
Todas las páginas SHALL terminar con una sección de contacto sobre fondo azul que muestra el rótulo «Contacto», el nombre «Bueno Valdivia Arquitectos» en gran tamaño, el botón de WhatsApp, el número de teléfono, el correo de la oficina como enlace, los enlaces a redes sociales, la marca de la oficina y el texto «Chile · Más de 30 años». El sitio MUST NOT incluir formulario de contacto ni mapa.

#### Scenario: Contacto al final del inicio
- **WHEN** la persona llega al final de la página de inicio
- **THEN** ve la sección de contacto completa

#### Scenario: Contacto al final de una ficha
- **WHEN** la persona llega al final de la ficha de cualquier obra
- **THEN** ve la misma sección de contacto

#### Scenario: Escribir un correo desde el pie
- **WHEN** la persona pulsa `buenovaldivia@gmail.com` en la sección de contacto
- **THEN** su programa de correo abre un mensaje nuevo dirigido a esa dirección

### Requirement: Datos de contacto en un único lugar
El número de WhatsApp, el correo de la oficina, los mensajes ya escritos y las direcciones de las redes SHALL definirse en un único lugar del proyecto, de modo que cambiarlos allí los actualice en todas las páginas. El número SHALL ser el de la oficina, `+56 9 9979 4109`, y el correo `buenovaldivia@gmail.com`.

#### Scenario: Cambiar el número
- **WHEN** se cambia el número de WhatsApp en la configuración y se reconstruye el sitio
- **THEN** el botón del pie, el número visible, el número de «Quiénes somos» y el botón de todas las fichas usan el número nuevo

#### Scenario: Número real de la oficina
- **WHEN** la persona pulsa «Escribir por WhatsApp»
- **THEN** se abre una conversación con `56999794109` y junto al botón se lee `+56 9 9979 4109`

#### Scenario: Cambiar el correo
- **WHEN** se cambia el correo en la configuración y se reconstruye el sitio
- **THEN** el pie y la sección «Quiénes somos» muestran y enlazan el correo nuevo
