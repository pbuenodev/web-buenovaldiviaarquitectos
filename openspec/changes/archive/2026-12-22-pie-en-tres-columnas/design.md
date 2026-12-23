# Design

## Context

`src/components/Pie.astro` hoy (tras `quienes-somos-centrado-y-mapa`): `.interior` con `.centro` (columna flex centrada, `gap` 40/48 px) que contiene `h2.rotulo.etiqueta` «Contacto», `<NombreOficina />`, `address.datos` (dirección, correo, teléfono), `figure.mapa[data-mapa]` (iframe diferido por `IntersectionObserver` + copia en `<noscript>`, `max-width: 960px`, 16:9 desde 720 px), el botón de WhatsApp y `ul.redes`; luego `.cierre` (marca y lema). Padding 64/112 px arriba y `gap` 56/96 px entre `.centro` y `.cierre`. A 1440 × 900 el pie mide unos 1530 px.

Ver proposal.md para la motivación.

## Goals / Non-Goals

**Goals:**
- Pie simétrico respecto del eje central y de no más de 900 px de alto a 1440 px.
- Mantener intactos el bloque del nombre, la carga diferida del mapa y los datos.

**Non-Goals:**
- Cambiar textos, datos de contacto, el nombre ni el cierre.
- Cambiar el comportamiento del mapa (URL, idioma, diferido, `<noscript>`).

## Decisions

### D1. Estructura del marcado
```
footer#contacto.pie
  .interior
    h2.solo-lectores  «Contacto»
    .encabezado      → <NombreOficina />
    .columnas (div con tres section)
      section.columna[aria-labelledby]  h3.rotulo «Oficina»   → address (dirección), figure.mapa
      section.columna[aria-labelledby]  h3.rotulo «Contacto»  → correo, teléfono, BotonWhatsApp
      section.columna[aria-labelledby]  h3.rotulo «Redes»     → ul.redes (vertical)
    .cierre
```
Los `h3` dan la estructura que piden los escenarios de lectores de pantalla. Como la dirección y el correo con teléfono quedan en columnas distintas, se usa un `<address>` en cada una: «Oficina» (dirección) y «Contacto» (correo y teléfono).

### D2. Rejilla y simetría
- `.columnas`: desde 720 px `display: grid; grid-template-columns: repeat(3, minmax(0, 1fr))`, `max-width: var(--ancho-fotos)` (1160 px) y `margin-inline: auto`, de modo que queda centrada bajo el nombre con la columna del medio en el eje. Borde superior fino (`rgb(238 240 243 / 0.16)`) y `border-left` fino en la 2.ª y 3.ª columna. `padding: 40px 32px 0` por columna.
- Cada columna: flex en columna, `align-items: center`, `text-align: center`, `gap: 16px`; el rótulo `h3` en gris claro y tamaño de rótulo.
- Las tres columnas se alinean arriba (`align-items: start` en la rejilla): la de «Oficina» es más alta por el mapa; las líneas verticales recorren todo el alto de la fila (`align-self: stretch` en las columnas).
- Teléfono: una columna; cada `section` con `border-top` fino y `padding: 32px 0`.

### D3. Mapa más chico
`figure.mapa`: `width: 100%`, `max-width: 420px`; iframe con `aspect-ratio: 4 / 3` en todos los anchos (se elimina el 16:9). En una columna de ~387 px (1160/3 − bordes y padding) el mapa mide ~323 × 242 px. Se conserva todo lo demás (data-src, noscript, `con-scripts`).

### D4. Altura contenida
- Padding de `.interior`: 56 px arriba en teléfono, 80 px desde 720 px; `gap` entre bloques: 40/48 px; cierre igual.
- `NombreOficina` sin cambios (su tamaño es el de la portada).
- Presupuesto a 1440: 80 (padding) + ~150 (nombre) + 48 + ~40 (rótulo y borde) + ~380 (dirección + mapa + enlace) + 48 + ~90 (cierre) ≈ 840 px ≤ 900. Se verifica con prueba e2e.

### D5. Redes en columna
`ul.redes` pasa a `flex-direction: column; align-items: center; gap: 8px` dentro de su columna, para que la columna «Redes» lea como lista vertical igual que las otras dos.

### D6. Pruebas
Reemplazar en `humo.spec.ts`:
- «el pie va centrado…» → nombre centrado a ±2 px; fila de columnas centrada a ±2 px; contenido centrado en cada columna.
- «en el pie, dirección, correo y teléfono van uno por línea y con aire» → columnas: orden y rótulos (`h3`), mismo ancho ±2 px y misma fila a 1440; apiladas en orden a 390; contenido de cada columna; sin « · ».
- Mapa: dentro de la columna «Oficina», ≤420 px de ancho y alto = 3/4 del ancho (±2 px) a 1440; a 320/390 px dentro de los márgenes.
- Nueva: alto de `#contacto` ≤ 900 px a 1440 × 900.
- Título «Contacto» accesible (encabezado de nivel 2 oculto) y `h3` «Oficina», «Contacto», «Redes».
- Se mantienen las de carga diferida, `<noscript>`, terceros, nombre igual a la portada y marca del pie (40/48 px).

## Risks / Trade-offs

- [La columna «Oficina» es más alta que las otras dos] → Se acepta: las líneas verticales de altura completa mantienen la rejilla simétrica; alternativa (mapa en columna central) rompería la lectura Oficina → Contacto → Redes.
- [A 720–900 px las columnas son estrechas (~200 px) y la dirección se parte en 3 líneas] → Aceptable; el mapa se ajusta al ancho de columna. Se revisa a 1080 px en capturas.
- [Dos `h2` «Contacto» y `h3` «Contacto»] → El `h2` es de la sección y el `h3` de la columna; ambos son correctos jerárquicamente.

## Migration Plan

Implementar sobre el árbol actual. Archivar en orden: `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie`, `quienes-somos-centrado-y-mapa` y este. Reversión: revertir el commit.
