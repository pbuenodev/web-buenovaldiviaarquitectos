# Proposal

## Why

Al revisar el rediseño de `rediseno-quienes-somos-y-pie`, se pidió simplificar «Quiénes somos» (sin rótulo visible, todo centrado en una columna), dar más presencia a la Universidad de Chile con su logo, ordenar el dato «Diseñando desde 1994» de modo que se lea en ese orden, aflojar los datos del pie, que se ven demasiado juntos, y mostrar dónde está la oficina con un mapa de Google Maps.

## What Changes

**Quiénes somos**
- Se quita el rótulo visible «QUIÉNES SOMOS» y su línea; el título queda solo para lectores de pantalla (el enlace del menú y `#quienes-somos` siguen funcionando).
- Frase destacada y texto pasan a una sola columna centrada (antes, dos columnas).
- Datos clave, centrados:
  - «Diseñando desde» va **arriba** de «1994».
  - «Universidad de Chile» se reemplaza por el **logo oficial** de la universidad (escudo con su nombre), copiado a este proyecto desde `/home/nrp/Proyectos/ArquitectaElianaSanRoman/src/img/sobreMi/universidad-de-chile.svg`, con «Titulados en 1993 y 2024» debajo.
  - «Revisores / de Primera Categoría» sin cambios.

**Pie (contacto)**
- Dirección, correo y teléfono, cada uno en su propia línea con más separación entre sí; se quita el punto « · » entre correo y teléfono; más aire antes del botón «Escribir por WhatsApp».
- Nuevo **mapa integrado de Google Maps** con la ubicación de la oficina, bajo los datos, centrado, que se carga solo al llegar al pie; con un enlace «Abrir en Google Maps».
- **BREAKING (spec)**: se levanta la prohibición de mapa en `contacto` y se agrega una excepción acotada a «Recursos servidos desde el propio sitio» para el mapa de Google.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `quienes-somos`: sin rótulo visible, una columna centrada, orden de los datos y logo de la Universidad de Chile.
- `contacto`: separación de los datos del pie y mapa integrado de Google Maps.
- `estructura-sitio`: excepción para que el mapa del pie cargue recursos de Google.

## Impact

- **Dependencia:** se apoya en `observaciones-cliente-diciembre` y `rediseno-quienes-somos-y-pie`, ambos sin archivar; archivar en ese orden y este al final.
- Componentes: `QuienesSomos.astro`, `Pie.astro`.
- Datos: `src/config/site.ts` (consulta del mapa; datos clave con logo y orden de leyenda).
- Recursos: nuevo `src/assets/instituciones/universidad-de-chile.svg` y su nota de origen.
- Pruebas: `tests/e2e/humo.spec.ts` (sección, pie, mapa y la prueba de recursos de terceros).
- Privacidad y rendimiento: al llegar al pie, el navegador pide el mapa a Google (cookies y peticiones de terceros); se mitiga con carga diferida.
