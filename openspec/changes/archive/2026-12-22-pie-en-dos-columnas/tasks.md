# Tasks

## 1. Pie en dos columnas

- [x] 1.1 En `Pie.astro`, quitar la columna «Redes» y mover `ul.redes` al final de la columna «Contacto», bajo el botón de WhatsApp (D1); rejilla de 2 columnas iguales (D2) y redes en fila (D3); verificar `pnpm check` y con capturas del pie en 390, 1080 y 1440 px que la línea divisoria cae bajo el centro del nombre y que nada se parte de forma extraña
- [x] 1.2 Actualizar en `humo.spec.ts` las pruebas del pie según D4 (dos columnas iguales y simétricas, encabezados sin «Redes», redes en fila bajo el botón dentro de «Contacto», apilado en teléfono); verificar `pnpm test:e2e -g "contacto|cabecera|mapa"`

## 2. Integración

- [x] 2.1 Ejecutar `pnpm verificar` y verificar que pasa completo
- [x] 2.2 Actualizar las capturas del pie (inicio y una ficha, 390, 1080 y 1440 px, con el mapa cargado) en `~/Descargas/capturas-observaciones-2026-12-08/`

## 3. Ajuste tras revisión: equilibrio y sin enlace a Maps

- [x] 3.1 En `Pie.astro`, envolver el contenido de cada columna en `div.contenido` centrado verticalmente (D2b), bajar el mapa a 380 px y quitar «Abrir en Google Maps»; quitar `urlAbrirEnMaps` de `src/lib/mapa.ts` y su prueba; verificar `pnpm check`, `pnpm test` y capturas en 390, 1080 y 1440 px
- [x] 3.2 Actualizar `humo.spec.ts`: sin enlace «Abrir en Google Maps», mapa ≤380 px en 4:3, rótulos alineados y contenido de «Contacto» centrado frente a «Oficina» (±4 px); verificar `pnpm verificar` y actualizar las capturas del pie en `~/Descargas/capturas-observaciones-2026-12-08/`

## Workflow follow-up

- Archivar en orden: `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie`, `quienes-somos-centrado-y-mapa`, `pie-en-tres-columnas` y este cambio.
