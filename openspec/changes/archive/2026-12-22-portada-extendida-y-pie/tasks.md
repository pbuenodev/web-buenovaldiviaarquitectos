# Tasks

## 1. Portadas de cuatro obras

- [x] 1.1 `scripts/importar-obras.mjs`: campo opcional `portada` del manifiesto (D1), escrito en `index.yaml` en ambos modos, con fallo que nombra la obra y el archivo si la foto no está. Casos en `tests/unit/importar-obras.test.ts`: con portada elegida, portada inexistente y sin el campo. Documentar el campo en la sección de manifiestos del README. Verificar `pnpm test`
- [x] 1.2 `"portada"` en los manifiestos de `bosque-golf-lote-3` (`foto-09`), `casa-santo-domingo` (`foto-02`), `casa-foresta-zapallar` (`foto-10`) y `oficinas-urbana-la-serena` (`foto-02`). Ejecutar `pnpm importar` y verificar que solo cambia la línea `portada:` de esos 4 `index.yaml` y ninguna foto (`git status`)
- [x] 1.3 Prueba e2e: la tarjeta de cada una de las 4 obras (grilla del inicio, o álbum del condominio para el Lote 3) muestra su foto elegida (nombre de archivo en `src`). Verificar `pnpm build && pnpm test:e2e`
- [x] 1.4 Commit «feat: portadas elegidas para cuatro obras»

## 2. Portada del inicio extendida

- [x] 2.1 `src/assets/portada/`: `git rm` de `04-` y `05-edificio-panamericana`; `git mv` de `03-casa-san-cristobal` a `02-casa-san-cristobal`; copiar byte a byte las otras 4 láminas de la tabla D3. Verificar con sha256 que cada copia es idéntica a su foto de obra y que quedan exactamente 5 archivos, `00` a `04`
- [x] 2.2 Retirar la importación del hero (D4): borrar `scripts/portada.json`, `importarPortada`, el paso `portada` (si se pide, error que explica cómo cambiar el hero) y sus pruebas; sin la mención a `pnpm importar portada` en `src/lib/catalogo.ts`. Verificar `pnpm test` y `pnpm importar` (sin fallos, ninguna foto cambia)
- [x] 2.3 `Portada.astro` (D2): `object-fit: cover`, `sizes="100vw"` y `object-position` desde el nuevo `src/config/portada.ts` (`enfoquePortada`, `50% 50%` por omisión). Verificar `pnpm check`
- [x] 2.4 Fijar el enfoque de cada lámina con capturas a 390 × 844 y 1440 × 900 (scratchpad): la obra debe quedar dentro de lo visible en ambas. Anotar en `portada.ts` solo los que no son `50% 50%`. Verificar revisando las 10 capturas
- [x] 2.5 `tests/e2e/humo.spec.ts`: `PORTADA` con las 5 láminas en orden; reemplazar las pruebas de «foto completa / contain» por: la imagen cubre la portada (`object-fit: cover` y caja igual a la de la portada) a 1440 × 900 y 390 × 844, y una lámina con enfoque aplica su `object-position`; la prueba de contraste de integrantes pasa en las 5. Actualizar en el README la descripción del hero y la sección de fotos del hero. Verificar `pnpm build && pnpm test:e2e`
- [x] 2.6 Commit «feat: portada del inicio extendida con cinco láminas del catálogo»

## 3. Pie

- [x] 3.1 `src/config/site.ts`: `redes` solo con Facebook (`https://www.facebook.com/p/Bueno-Valdivia-Arquitectos-100063503113082/`), sin el comentario de relleno; borrar `src/assets/redes/instagram.svg` y su fila de `FUENTES.md`. Verificar que `grep -ri instagram src` no encuentra nada
- [x] 3.2 `Pie.astro` (D5): sin redes en «Contacto»; Facebook en `.cierre`, con grilla `1fr auto 1fr` desde 720 px (marca, Facebook, lema) y apilado centrado por debajo; enlace de al menos 44 px de alto, `target="_blank"` y `rel="noopener"`. Verificar en 390, 720, 1080 y 1440 px con capturas que nada desborda y que Facebook queda en el eje de la página
- [x] 3.3 `tests/e2e/humo.spec.ts`: la prueba de redes en «Contacto» pasa a probar el cierre (Facebook centrado a ±2 px en 1440, apilado en 390, dirección real, pestaña nueva, ningún Instagram); el contenido de «Contacto» ya no tiene redes; siguen pasando «columnas equilibradas» y «el pie cabe en una pantalla de escritorio». Verificar `pnpm build && pnpm test:e2e`
- [x] 3.4 Commit «feat: pie con Facebook en el cierre y sin Instagram»

## 4. Integración

- [x] 4.1 `pnpm verificar` completo. Capturas finales en el scratchpad: cada lámina a 1440 × 900 y 390 × 844, inicio completo, el álbum del condominio y el pie a 390 y 1440 px. Verificar que pasa y revisar a ojo antes de mostrarlas al usuario con sus rutas completas

## Workflow follow-up

- Archivar antes, en este orden: `observaciones-cliente-diciembre` (sus tareas 8.2 y 8.3 quedaron resueltas por `fotografias-rescatadas`; marcarlas con esa nota), `rediseno-quienes-somos-y-pie`, `quienes-somos-centrado-y-mapa`, `pie-en-tres-columnas` y `pie-en-dos-columnas`. Después, este.
- Si el usuario quiere más nitidez en pantallas grandes, pedir al Rescatador versiones de 2880 px de las 4 láminas de 1920 px y reemplazarlas con el mismo nombre.
- Sin push ni despliegue hasta que el usuario apruebe las capturas.
