# Tasks

## 1. Bloque del nombre compartido

- [x] 1.1 Crear `src/components/NombreOficina.astro` con el marcado y estilos del nombre y los integrantes que hoy están en `Portada.astro` (props `titulo` y `sobreFoto`, D1) y usarlo en la portada; verificar que las pruebas e2e de la portada («el nombre va en dos tamaños…», contraste, una línea) siguen pasando sin cambios

## 2. Quiénes somos

- [x] 2.1 Cambiar `sitio.presentacion` en `src/config/site.ts` a `{ destacada, parrafos, datos }` (D2); verificar `pnpm check`
- [x] 2.2 Reescribir `QuienesSomos.astro` con la composición de D3 (frase destacada, dos columnas desde 720 px, lista de tres datos clave) y sin dirección, correo ni teléfono; verificar en 390 y 1440 px con capturas que no desborda y que las columnas no se solapan
- [x] 2.3 Actualizar en `humo.spec.ts` las pruebas de «Quiénes somos»: textos presentes y ausencia de dirección, correo y teléfono; frase ≥1,5× el texto; dos columnas a 1440 y apilado a 390; tres datos en una fila a 1440 y uno bajo otro a 390, como lista de 3; verificar `pnpm test:e2e -g "quiénes somos"`

## 3. Pie centrado

- [x] 3.1 Reescribir `Pie.astro` según D4: rótulo, `NombreOficina` sin título, `address` con dirección, correo y teléfono, botón de WhatsApp, redes, todo centrado; cierre igual que hoy; verificar con capturas en 390 y 1440 px
- [x] 3.2 Actualizar en `humo.spec.ts` las pruebas del pie: dirección, correo (`mailto:`) y teléfono visibles; elementos centrados (centro horizontal a ±2 px del centro de la página); tamaños de cada nivel del nombre iguales a los de la portada; integrantes en una línea a 1440; un solo `h1` en el inicio; adaptar la prueba que usa `#contacto .nombre`; verificar `pnpm test:e2e -g "contacto|cabecera"`

## 4. Integración

- [x] 4.1 Ejecutar `pnpm verificar` y verificar que pasa completo
- [x] 4.2 Revisar en `pnpm preview` el inicio (sección y pie) y una ficha (pie) en 390, 1080 y 1440 px y agregar las capturas a `~/Descargas/capturas-observaciones-2026-12-08/`

## Workflow follow-up

- Archivar primero `observaciones-cliente-diciembre` y luego este cambio.
