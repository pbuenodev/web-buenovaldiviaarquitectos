# Tasks

## 1. Portada nítida

- [x] 1.1 `Portada.astro`: `sizes` por lámina según su proporción (D1). Prueba e2e en `tests/e2e/humo.spec.ts`: en contextos de 390 × 844 a densidad 3 y de 1440 × 900 a densidad 2, la primera lámina descarga la versión más ancha de su `srcset` (ancho real de `currentSrc`); a 1920 × 1080 a densidad 1, una de al menos 1920 px que no es la más ancha si hay una menor que basta. Verificar `pnpm build && pnpm test:e2e`
- [x] 1.2 Ampliar `00`, `01`, `03` y `04` con `pnpm reescalar` desde sus fotos de obra (D2), con salida en el scratchpad. Revisar cada una al 100 % junto a la original; con `--mezcla 0.7` si se ve plastificada. Copiar a `src/assets/portada/` con el mismo nombre. Verificar las medidas (2880 de ancho), que `git status` no muestra cambios en `src/content/obras/` y `pnpm test` (sin metadatos, lado ≤ 2880)
- [x] 1.3 Ancho máximo y calidad AVIF del hero dentro de 400 KB (D3): probar `anchoMaximo` 2880 y luego calidad 55 y 60 (opción `calidad` en `Foto`, solo para la portada), con `pnpm build && pnpm verificar:imagenes` en cada paso. Dejar la combinación más alta que pase. Si ni 2560 px a calidad 50 pasa, detenerse y preguntar al usuario. Anotar los pesos medidos en el commit
- [x] 1.4 Repetir la medición de ampliación en pantalla de la propuesta (teléfono 390 × 844 a densidad 3 y 412 × 915 a 2,6, notebook 1440 × 900 a 2, monitor 1920 × 1080 a 1) y capturas de las 5 láminas a 390 × 844 (densidad 3) y 1440 × 900 (densidad 2). Verificar que ninguna se estire más de × 1,8 en teléfono ni de × 1,2 en el notebook, y revisar las capturas a ojo
- [x] 1.5 README, en «Portada del inicio»: las láminas `00`, `01`, `03` y `04` son ampliaciones con `pnpm reescalar` (el comando exacto) y la foto de la obra no cambia. Al cambiar una lámina de menos de 2880 px, ampliarla igual. Commit «feat: portada nítida en teléfonos y pantallas de alta densidad»

## 2. Pie en una columna

- [x] 2.1 Íconos `src/assets/iconos/correo.svg` y `telefono.svg` (D5). Verificar que se ven nítidos a 20 px en una captura a densidad 2
- [x] 2.2 `Pie.astro` (D4): sin columnas, línea vertical ni rótulos; nombre, dirección, mapa y botón de WhatsApp centrados en columna; franja de cierre con `ul.enlaces` (correo, teléfono `tel:` y Facebook) en fila desde 1080 px, apilada entre 720 y 1079 px y en columna bajo 720 px. Verificar `pnpm check` y capturas a 390, 720, 800, 1080 y 1440 px: sin desborde, con el grupo de enlaces en el eje y el botón de WhatsApp en una línea
- [x] 2.3 `tests/e2e/humo.spec.ts`:
  - reemplazar «las dos columnas…» y «las columnas quedan equilibradas…» por: el orden y centrado de dirección, mapa y botón (±2 px) en 390 y 1440, sin `h3` «Oficina» ni «Contacto»; el mapa de 380 px y 4:3 en 1440;
  - actualizar la prueba del cierre: los tres enlaces en orden, con su ícono `aria-hidden`, `mailto:`, `tel:+56999794109` y Facebook; en fila con el grupo centrado a ±2 px en 1440; apilado a 800; uno por línea a 390; cada enlace de al menos 44 px;
  - que la prueba del número de WhatsApp lo busque en la franja;
  - que siga pasando «el pie cabe en una pantalla de escritorio» (≤ 900 px).
  Verificar `pnpm build && pnpm test:e2e`
- [x] 2.4 README: descripción del pie, si la nombra. Commit «feat: pie centrado con correo, teléfono y Facebook en el cierre»

## 3. Integración

- [x] 3.1 `pnpm verificar` completo. Capturas finales en el scratchpad: cada lámina en teléfono (densidad 3) y escritorio, y el pie a 390, 800 y 1440 px. Verificar que pasa y revisar a ojo antes de mostrarlas al usuario con sus rutas completas

## Workflow follow-up

- Archivar antes, en orden: los cinco cambios anteriores (ver las tareas de `portada-extendida-y-pie`), `portada-extendida-y-pie` y después este.
- Sin push ni despliegue hasta que el usuario apruebe las capturas.
