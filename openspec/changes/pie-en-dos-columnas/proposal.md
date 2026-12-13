# Proposal

## Why

En el pie de tres columnas (`pie-en-tres-columnas`), la columna «Redes» queda casi vacía (dos enlaces) y desequilibra la fila frente a «Oficina», que lleva el mapa. Se pidió dividir el pie en dos columnas e integrar las redes bajo el contacto.

## What Changes

- Bajo el nombre centrado, **dos columnas de igual ancho** separadas por una línea fina vertical que cae en el eje central de la página, bajo el centro del nombre:
  - **Oficina**: dirección y mapa (4:3, hasta 380 px).
  - **Contacto**: correo, teléfono, botón «Escribir por WhatsApp» y, debajo, **Instagram y Facebook en una fila**, sin rótulo propio.
- Se elimina la columna «Redes» y su rótulo.
- **Columnas equilibradas** (ajuste tras revisar): rótulos a la misma altura y el contenido de «Contacto» centrado verticalmente frente al de «Oficina»; el mapa baja de 420 a 380 px de ancho para acortar la diferencia de alturas.
- **Se quita el enlace «Abrir en Google Maps»**: el mapa ya trae su propio botón «Abrir en Maps». **BREAKING (spec)**: se elimina el requisito «Abrir la ubicación en Google Maps».
- En teléfono: Oficina y Contacto apiladas, en ese orden, separadas por una línea fina; las redes siguen en fila bajo el botón.
- Se mantienen el nombre arriba, el título oculto «Contacto», la carga diferida del mapa, el cierre y el límite de 900 px de alto a 1440 px.
- **BREAKING (spec)**: reemplaza «Tres columnas simétricas en el pie» por «Dos columnas simétricas en el pie».

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `contacto`: el pie pasa de tres a dos columnas y las redes se integran en «Contacto».

## Impact

- **Dependencia:** se apoya en los cambios `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie`, `quienes-somos-centrado-y-mapa` y `pie-en-tres-columnas`, todos sin archivar; este se archiva al final.
- Componentes: `src/components/Pie.astro` (marcado y estilos).
- Pruebas: `tests/e2e/humo.spec.ts` (pruebas de columnas del pie y encabezados).
- Sin cambios en datos, mapa, dependencias ni otras páginas.
