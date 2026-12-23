# Tasks

## 1. Pie en tres columnas

- [x] 1.1 Reestructurar el marcado de `Pie.astro` según D1 (título oculto, nombre arriba, tres `section` con `h3` «Oficina», «Contacto», «Redes», cierre), conservando el mapa diferido, su `<noscript>` y el script; verificar `pnpm check` y que las pruebas de carga diferida y sin scripts siguen pasando (`pnpm test:e2e -g "mapa|terceros"`)
- [x] 1.2 Aplicar los estilos de D2–D5: rejilla de tres columnas iguales centrada con líneas finas, contenido centrado, mapa 4:3 de hasta 420 px, redes en columna, padding y separaciones reducidos; verificar con capturas del pie en 390, 1080 y 1440 px que se ve simétrico y que a 1440 × 900 cabe en una pantalla
- [x] 1.3 Reescribir en `humo.spec.ts` las pruebas del pie según D6 (composición centrada, columnas en orden y de igual ancho, contenido por columna, apilado en teléfono, mapa dentro de su columna y ≤420 px en 4:3, alto ≤900 px, encabezados accesibles); verificar `pnpm test:e2e -g "contacto|cabecera"`

## 2. Integración

- [x] 2.1 Ejecutar `pnpm verificar` y verificar que pasa completo
- [x] 2.2 Actualizar las capturas del pie (inicio y una ficha, 390, 1080 y 1440 px, con el mapa cargado) en `~/Descargas/capturas-observaciones-2026-12-08/`

## Workflow follow-up

- Archivar en orden: `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie`, `quienes-somos-centrado-y-mapa` y este cambio.
