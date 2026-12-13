# Spec Delta

## MODIFIED Requirements

### Requirement: Recursos servidos desde el propio sitio
Las páginas MUST NOT solicitar tipografías, estilos, scripts ni imágenes a dominios de terceros, con una única excepción: el mapa integrado de Google Maps del pie, que MAY cargar sus propios recursos desde dominios de Google, y solo cuando la persona se acerca al pie.

#### Scenario: Carga de una página
- **WHEN** se abre cualquier página del sitio y se revisan las solicitudes de red sin desplazarse hasta el pie
- **THEN** todas van al dominio del propio sitio

#### Scenario: Llegar al pie
- **WHEN** la persona se desplaza hasta el pie y se revisan las solicitudes de red
- **THEN** las únicas solicitudes a otros dominios son las del mapa, a dominios de Google
