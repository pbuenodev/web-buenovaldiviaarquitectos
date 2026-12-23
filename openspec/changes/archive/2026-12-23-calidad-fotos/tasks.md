# Tasks

## 1. Verificador: 1000 KB y excepción de San Cristóbal

- [x] 1.1 En `scripts/verificar-imagenes.mjs`, usar un límite por omisión de 1000 KB, que se puede pasar como argumento, más una tabla de excepciones por prefijo de nombre: `02-casa-san-cristobal.` con 1200 KB (D4). El mensaje de error debe nombrar el archivo, su peso, su ancho y su límite. Actualizar el comentario de uso y el mensaje final. Verificar que `node scripts/verificar-imagenes.mjs 100` falle nombrando archivos con su límite
- [x] 1.2 Actualizar en `README.md` la fila de `pnpm verificar:imagenes` de la tabla de comandos (1000 KB, y 1200 KB para la lámina de San Cristóbal). Verificar con `grep -n "300 KB\|400 KB\|700 KB" README.md`, que no debe encontrar menciones

## 2. Calidad 85 en todo el sitio

- [x] 2.1 En `src/components/Foto.astro`, usar calidad 85 en AVIF y en WebP, y quitar la opción `calidad` (D2). En `src/config/portada.ts` y `Portada.astro`, quitar `CALIDAD_PORTADA`. Verificar con `pnpm check`
- [x] 2.2 En `README.md`, dejar la nota de calidad en 85 para todo el sitio y explicar qué hacer si una foto pasa los 1000 KB. Verificar leyendo la sección

## 3. Anchos de la portada

- [x] 3.1 En `src/config/portada.ts`, fijar en 2560 px la aérea del condominio, Lote 4, San Cristóbal y Central Tráfico, y dejar Lote 5 a 2880 (D5). Actualizar los comentarios con los pesos medidos a calidad 85
- [x] 3.2 Con `pnpm build && pnpm verificar:imagenes`, confirmar que cada lámina queda en su límite (San Cristóbal bajo 1200 KB y las demás bajo 1000) y que ninguna foto de ficha pasa 1000 KB. Si alguna lámina pasa su límite a 2560 px, detenerse y preguntar al usuario. Anotar los pesos en el commit
- [x] 3.3 En la sección «Portada del inicio» del `README.md`, describir los límites nuevos (1000 KB, y la excepción de San Cristóbal en el verificador) en la descripción y en el paso 3 de «Para cambiar una lámina». Verificar leyendo la sección

## 4. Integración

- [x] 4.1 Correr `pnpm check`, `pnpm test` y `pnpm test:e2e` sobre el build de 3.2. Las pruebas de resolución de la portada (`tests/e2e/humo.spec.ts`, «la primera foto de la portada se descarga con resolución suficiente») deben seguir pasando sin cambios, porque la primera lámina mantiene 2560 px
- [x] 4.2 Generar recortes al 100 % lado a lado, de una ficha (Casa Los Muermos) y de la lámina de San Cristóbal, con la calidad publicada (50) y la nueva (85). Mostrárselos al usuario antes de cerrar el cambio

## 5. Build dentro del límite de Cloudflare

- [x] 5.1 En `astro.config.mjs`, fijar el esfuerzo AVIF en 3 en el servicio de imágenes (`image.service.config.avif.effort`, D6). Verificar con un build desde cero (borrando `dist/` y `node_modules/.astro/`): debe tardar bastante menos de 20 minutos, `pnpm verificar:imagenes` debe pasar y `pnpm test:e2e` también. Anotar el tiempo en el commit
- [x] 5.2 En el README, actualizar el tiempo del primer build, explicar por qué el esfuerzo AVIF está en 3, y anotar que la caché de build de Cloudflare Pages debe estar activa (Settings > Build > Build cache) y que se borra tras 7 días sin builds. Verificar leyendo las secciones de build y despliegue

## Workflow follow-up

- El usuario activa la caché de build en el panel de Cloudflare Pages antes del push.

- Al archivar, sincronizar la spec `imagenes` (Peso máximo pasa a 1000 KB, con la excepción de San Cristóbal).
- Actualizar la memoria del proyecto sobre la excepción de 400 KB del verificador: la reemplaza la excepción de 1200 KB de San Cristóbal.
