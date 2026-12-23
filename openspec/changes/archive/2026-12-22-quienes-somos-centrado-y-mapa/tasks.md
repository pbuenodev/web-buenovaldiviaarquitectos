# Tasks

## 1. Logo de la Universidad de Chile

- [x] 1.1 Copiar sin cambios `/home/nrp/Proyectos/ArquitectaElianaSanRoman/src/img/sobreMi/universidad-de-chile.svg` a `src/assets/instituciones/universidad-de-chile.svg` y crear `src/assets/instituciones/FUENTES.md` con su origen; verificar con `cmp` que es idéntico al original

## 2. Quiénes somos centrado

- [x] 2.1 Cambiar `sitio.presentacion.datos` en `src/config/site.ts` a la forma `{ antes?, cifra?, logo?, despues? }` de D2; verificar `pnpm check`
- [x] 2.2 Reescribir `QuienesSomos.astro` según D3: título solo para lectores, frase y texto en una columna centrada, datos centrados con «Diseñando desde» sobre «1994», logo de la universidad (D1) con leyenda debajo; verificar con capturas en 390, 1080 y 1440 px
- [x] 2.3 Reescribir en `humo.spec.ts` las pruebas de «Quiénes somos» (D6): sin rótulo visible y con encabezado accesible, centrado a ±2 px, orden de la leyenda, logo con `alt` servido desde el sitio, sin repeticiones, lista de 3 con la lectura esperada, ancla y menú; verificar `pnpm test:e2e -g "quiénes somos|cabecera"`

## 3. Pie con aire y mapa

- [x] 3.1 Crear `src/lib/mapa.ts` con las URLs de embed y de enlace a partir de `sitio.mapa.consulta` (D5) y su prueba unitaria en `tests/unit/mapa.test.ts` (codificación de tildes, comas y espacios); verificar `pnpm test`
- [x] 3.2 En `Pie.astro`: datos en tres líneas con 12 px entre ellos y sin « · », `gap` de 40/48 px en `.centro` (D4), y el mapa con su enlace «Abrir en Google Maps» entre los datos y el botón (D5); verificar con capturas en 390 y 1440 px
- [x] 3.3 Agregar a `humo.spec.ts` las pruebas del pie (D6): un dato por línea con ≥12 px, sin « · », ≥40 px datos→mapa y mapa→botón, iframe con `title`, `loading="lazy"` y la consulta en `src`, enlace con `target="_blank"` y ≥44 px, centrado y sin desborde a 320 y 390 px; verificar `pnpm test:e2e -g "contacto"`
- [x] 3.4 Reemplazar la prueba «ninguna página pide recursos a terceros» por las dos de D6 (inicio sin desplazarse: cero ajenas; al llegar al pie: solo dominios de Google); actualizar en el README la sección de contacto/despliegue que diga que el sitio no pide nada a terceros, si la hay; verificar `pnpm test:e2e -g "terceros|Google"`

## 4. Integración

- [x] 4.1 Ejecutar `pnpm verificar` y verificar que pasa completo
- [x] 4.2 Revisar en `pnpm preview` el inicio (sección y pie con mapa cargado) y una ficha en 390, 1080 y 1440 px, y actualizar las capturas en `~/Descargas/capturas-observaciones-2026-12-08/`

## Workflow follow-up

- Archivar en orden: `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie` y este cambio.
- Antes de indexar el sitio, decidir si hace falta aviso de cookies por el mapa de Google.
