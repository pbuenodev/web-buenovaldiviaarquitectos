# Proposal

## Why

Con el mapa de `quienes-somos-centrado-y-mapa` (hasta 960 px de ancho, 16:9) el pie quedó en una sola columna centrada muy alta: a 1440 × 900 mide más de una pantalla y media, y el mapa domina el cierre del sitio. Se pidió un mapa más chico y una distribución con armonía y simetría.

## What Changes

- El nombre de la oficina (mismo bloque que la portada) queda **centrado arriba**, seguido de una línea fina.
- Debajo, **tres columnas de igual ancho**, separadas por líneas finas verticales y con su contenido centrado:
  - **Oficina**: dirección y el mapa, que pasa a ocupar solo el ancho de la columna (como máximo unos 400 px, proporción 4:3), con «Abrir en Google Maps».
  - **Contacto**: correo, teléfono y el botón «Escribir por WhatsApp».
  - **Redes**: Instagram y Facebook.
- Cada columna lleva su rótulo pequeño («Oficina», «Contacto», «Redes»). El rótulo general «Contacto» de arriba queda solo para lectores de pantalla (el menú y `#contacto` siguen funcionando).
- Menos aire vertical: el pie completo, con el cierre (marca y «Chile · Más de 30 años»), cabe en una pantalla de escritorio de 900 px de alto.
- En teléfono: el nombre arriba y las tres columnas apiladas en el orden Oficina, Contacto, Redes, separadas por líneas finas horizontales; el mapa ocupa el ancho disponible en 4:3.
- **BREAKING (spec)**: reemplaza la composición en una sola columna centrada y los requisitos de espaciado de `quienes-somos-centrado-y-mapa` («Datos del pie con aire»); el mapa deja de medir hasta 960 px.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `contacto`: composición del pie (nombre arriba y tres columnas simétricas), tamaño del mapa y altura total del pie.

## Impact

- **Dependencia:** se apoya en `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie` y `quienes-somos-centrado-y-mapa`, todos sin archivar; este se archiva al final.
- Componentes: `src/components/Pie.astro` (marcado y estilos). Sin cambios en `NombreOficina.astro`, `src/lib/mapa.ts` ni en la carga diferida del mapa.
- Pruebas: `tests/e2e/humo.spec.ts` (pruebas del pie: composición, columnas, mapa, altura).
- Sin cambios en datos, dependencias ni otras páginas.
