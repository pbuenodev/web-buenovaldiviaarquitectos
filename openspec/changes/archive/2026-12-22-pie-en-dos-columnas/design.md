# Design

## Context

`src/components/Pie.astro` hoy (tras `pie-en-tres-columnas`): `h2.solo-lectores` «Contacto», `.encabezado` con `<NombreOficina />`, `.columnas` (rejilla de 3 columnas iguales desde 720 px, `max-width: var(--ancho-fotos)`, borde superior fino) con tres `section.columna` (`h3` «Oficina», «Contacto», «Redes»), y `.cierre`. Las redes son un `ul.redes` vertical en su propia columna. Entre 720 y 1199 px se reduce el relleno de columnas y del botón. Alto a 1440 × 900: 863 px.

Ver proposal.md para la motivación.

## Goals / Non-Goals

**Goals:**
- Dos columnas simétricas respecto al eje central, con las redes dentro de «Contacto».

**Non-Goals:**
- Cambiar el mapa, la dirección, el nombre ni el cierre.
- Cambiar el aspecto de los enlaces de redes (logo + nombre + subrayado fino).

## Decisions

### D1. Marcado
Se elimina `section.redes-columna` y su `h3`. `ul.redes` pasa al final de `section.columna.contacto`, después de `<BotonWhatsApp>`. Sin rótulo nuevo: la columna se llama «Contacto» y las redes son una vía más de contacto.

### D2. Rejilla
- Desde 720 px: `grid-template-columns: repeat(2, minmax(0, 1fr))` dentro de `max-width: var(--ancho-fotos)` (1160 px), centrada: cada columna mide 580 px y la línea vertical (`border-left` de la segunda) cae en el eje de la página, bajo el centro del nombre.
- Columnas alineadas arriba; la línea vertical recorre el alto de la fila.
- Relleno de columna: `40px 32px 0`. Con 580 px ya no hace falta la regla de 720–1199 px para el botón; se conserva solo la reducción de relleno de columna para 720–900 px, donde cada columna mide ~300 px (se revisa en la captura de 1080 px y se elimina la regla si sobra).
- **Ajustes durante la implementación:** la regla de relleno reducido quedó en 720–899 px (a 1080 px las columnas miden ~490 px y el botón cabe sin ella). Con columnas de 580 px el mapa llega a sus 420 × 315 px y el pie medía 914 px a 1440 × 900; para cumplir «Pie de altura contenida» sin achicar el mapa se bajó el relleno superior de 80 a 64 px y la separación entre bloques de 48 a 40 px (pie: 882 px).

### D2b. Columnas equilibradas y sin enlace a Maps (ajuste tras revisar)
- Cada `section.columna` pasa a rejilla de dos filas (`grid-template-rows: auto 1fr`): el `h3` arriba y un `div.contenido` que ocupa el resto, en flex columna con `justify-content: center`. Como las dos columnas se estiran al alto de la fila, el contenido de «Contacto» queda centrado frente al de «Oficina» y los rótulos quedan alineados.
- `figure.mapa` baja a `max-width: 380px` (285 px de alto) para reducir la diferencia entre columnas y el alto del pie.
- Se elimina el `figcaption` con «Abrir en Google Maps», su estilo y `urlAbrirEnMaps` de `src/lib/mapa.ts` (y su prueba unitaria): el embed ya muestra «Abrir en Maps».

### D3. Redes en fila
`ul.redes` vuelve a `flex-direction: row`, `flex-wrap: wrap`, `justify-content: center`, `gap: 32px`, con `margin-top: 8px` para separarlas del botón. Los enlaces conservan `padding: 12px 0` (≥44 px) y su borde inferior.

### D4. Pruebas
En `humo.spec.ts`:
- Lista `columnasDelPie` = `['Oficina', 'Contacto']`; encabezados `h3` esperados: esos dos, y ningún «Redes».
- Columnas: misma fila y ancho a 1440; la línea (`border-left` de «Contacto») a ±2 px del centro del nombre; apiladas en orden a 390.
- Redes: dentro de «Contacto», bajo el botón de WhatsApp, en la misma fila (mismo `y` ±2 px), centradas en la columna, ≥44 px de alto, `target="_blank"`.
- Se mantienen: nombre centrado, contenido centrado por columna, mapa en «Oficina» ≤420 px 4:3, alto ≤900 px, carga diferida, sin scripts, terceros.

## Risks / Trade-offs

- [«Oficina» (dirección + mapa ≈ 380 px) es más alta que «Contacto» (≈ 300 px)] → Columnas alineadas arriba con la línea a toda altura; la diferencia es menor que con tres columnas.
- [Columnas de 580 px dejan el mapa (420 px) con márgenes laterales] → Es intencional: el mapa sigue siendo pequeño, como se pidió antes, y centrado en su columna.

## Migration Plan

Implementar sobre el árbol actual. Archivar en orden: `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie`, `quienes-somos-centrado-y-mapa`, `pie-en-tres-columnas` y este. Reversión: revertir el commit.
