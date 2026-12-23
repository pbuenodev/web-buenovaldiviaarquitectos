# Design

## Context

Estado actual (cambios `observaciones-cliente-diciembre` y `rediseno-quienes-somos-y-pie`, implementados y sin archivar):
- `src/components/QuienesSomos.astro`: `h2.rotulo.titulo` visible con línea inferior; `.cuerpo` en grid 5fr/7fr desde 720 px (frase `.destacada` a la izquierda, `.texto` a la derecha); `ul.datos` de tres `li` con `.cifra` arriba y `.leyenda` abajo, en fila con bordes desde 720 px. Datos en `sitio.presentacion = { destacada, parrafos, datos: [{ cifra, leyenda }] }`.
- `src/components/Pie.astro`: `.centro` en columna centrada; `address.datos` con `.direccion` y `.vias` (correo · teléfono en una línea; en teléfono, uno bajo otro); `gap: 4px` dentro de `address` y 32/40 px entre bloques.
- `tests/e2e/humo.spec.ts`: prueba «ninguna página pide recursos a terceros» que se desplaza hasta el final de cada página y exige cero solicitudes ajenas.
- Logo de la universidad: `/home/nrp/Proyectos/ArquitectaElianaSanRoman/src/img/sobreMi/universidad-de-chile.svg`, 960×560, 41 KB, solo trazados con rellenos (escudo a color y nombre en negro), sin scripts ni enlaces externos.

## Goals / Non-Goals

**Goals:**
- Sección centrada, sin rótulo visible, con los mismos contenidos.
- Pie con datos legibles y separados, y un mapa útil que no penalice la carga inicial.

**Non-Goals:**
- API de Google Maps con clave, marcadores propios o estilos de mapa (se usa el embed público sin clave).
- Banner de cookies o consentimiento (fuera de alcance; ver Riesgos).
- Cambiar textos de la presentación.

## Decisions

### D1. Logo copiado a `src/assets/instituciones/`
Se copia el SVG sin modificarlo a `src/assets/instituciones/universidad-de-chile.svg`, con una nota `src/assets/instituciones/FUENTES.md` (origen del archivo, que es el logo institucional sin cambios). Se importa como recurso (`import logoUChile from …svg` y `<img src={logoUChile.src}>`), igual que la marca del pie, para que Astro lo sirva desde el propio sitio con huella en el nombre. Alto 64 px en teléfono y 80 px desde 720 px (ancho proporcional, 960:560); `alt="Universidad de Chile"`.
- *Alternativa*: incrustar el SVG en línea → 41 KB más en el HTML del inicio, sin caché.

### D2. Datos clave con orden por dato
`sitio.presentacion.datos` pasa a una forma que permite leyenda antes o después y logo:
```ts
datos: [
  { antes: 'Diseñando desde', cifra: '1994' },
  { logo: 'universidad-de-chile', despues: 'Titulados en 1993 y 2024' },
  { cifra: 'Revisores', despues: 'de Primera Categoría' },
]
```
`QuienesSomos.astro` resuelve `logo` contra un mapa local `{ 'universidad-de-chile': logoUChile }` y renderiza, en orden de DOM, `antes` → `cifra` o logo → `despues`, de modo que el lector de pantalla lea «Diseñando desde 1994». La leyenda usa el estilo `.rotulo` gris actual; la cifra, el tamaño actual.

### D3. Sección en una columna centrada
- El `h2` «Quiénes somos» pasa a `.solo-lectores` (se elimina la línea inferior); la sección conserva `id` y `aria-labelledby`.
- `.cuerpo` deja el grid: columna flex centrada, `text-align: center`; frase `.destacada` con `max-width: 28ch` y `text-wrap: balance`; texto con `max-width: 62ch`; ambos con `margin-inline: auto`.
- `ul.datos`: misma fila de 3 desde 720 px con bordes izquierdos finos, pero cada `li` centrado (`align-items: center`, `text-align: center`) y con el contenido centrado verticalmente en la fila (`justify-content: center`), porque el logo es más alto que las cifras. Se quita el `padding-left: 0` del primero. En teléfono, uno bajo otro, centrados, con línea superior.
- Padding superior de la sección se mantiene (72/128 px): el aire reemplaza al rótulo.

### D4. Datos del pie
`address.datos` pasa a tres líneas propias (`.direccion`, `.correo`, `.numero`) en columna con `gap: 12px`; se elimina `.vias` y el « · ». El correo conserva `min-height: 44px` (área pulsable). `.centro` sube su `gap` a 48 px desde 720 px (40 px en teléfono) para separar datos, mapa y botón.

### D5. Mapa de Google Maps
- Configuración: `sitio.mapa = { consulta: 'Comandante Whiteside 4903, San Miguel, Santiago, Chile' }` (sin «oficina 402», que no ayuda a ubicar). URLs derivadas en un helper puro `src/lib/mapa.ts`:
  - embed: `https://maps.google.com/maps?q=<consulta codificada>&z=16&output=embed` (no requiere clave),
  - enlace: `https://www.google.com/maps/search/?api=1&query=<consulta codificada>`.
  Con prueba unitaria de la codificación.
- Marcado en `Pie.astro`, entre `address` y el botón de WhatsApp: `<figure class="mapa">` con `<iframe src=… title="Mapa de la oficina de Bueno Valdivia Arquitectos" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen>` y, debajo, el enlace «Abrir en Google Maps» (`target="_blank" rel="noopener"`, ≥44 px).
- Tamaño: `width: 100%`, `max-width: 960px`, `aspect-ratio: 16 / 9` desde 720 px y `4 / 3` en teléfono; borde fino claro para que no flote sobre el azul.
- Carga diferida con un `IntersectionObserver` (margen de 400 px) que copia `data-src` a `src`. **Ajuste durante la implementación:** se probó primero `loading="lazy"` nativo, pero Chrome en teléfono pedía el mapa al abrir el inicio, a varias pantallas del pie, lo que incumple «Carga diferida». Se conserva `loading="lazy"` en el iframe y, para que funcione sin scripts, una copia del iframe con `src` dentro de `<noscript>`; el iframe sin dirección se oculta con `html:not(.con-scripts)`, la misma clase que usan los filtros.
- *Alternativas*: carga al pulsar (descartada por el usuario); `loading="lazy"` solo (se adelanta demasiado en teléfono).

### D6. Pruebas
- `humo.spec.ts`: reescribir las de «Quiénes somos» (sin rótulo visible y con encabezado accesible; frase y texto centrados a ±2 px; orden «Diseñando desde» sobre «1994»; logo con `alt` y servido desde el sitio; datos centrados; repetición contada sobre `innerText`).
- Pie: tres líneas con ≥12 px entre cajas, sin « · »; ≥40 px teléfono→mapa y mapa→botón; iframe con `title`, `loading="lazy"` y `src` que contiene la consulta; enlace «Abrir en Google Maps» con `target="_blank"` y ≥44 px; sin desborde a 320 y 390 px.
- Terceros: la prueba existente pasa a dos: (a) al abrir el inicio sin desplazarse, cero solicitudes ajenas; (b) al desplazarse al pie, las ajenas solo a dominios de Google (`google.com`, `google.cl`, `gstatic.com`, `googleapis.com`, `ggpht.com`, `googleusercontent.com`). Las pruebas no exigen que el mapa termine de cargar (puede no haber red en CI).

## Risks / Trade-offs

- [El mapa de Google pone cookies y rastreo de terceros] → Solo se carga al llegar al pie; queda anotado para revisar si el sitio necesita aviso de cookies antes de indexarse.
- [`loading="lazy"` en páginas cortas (404, fichas con pocas fotos) carga el mapa casi al abrir] → Aceptado: la persona ya está cerca del pie; la spec de carga diferida se verifica en el inicio.
- [El embed sin clave (`output=embed`) no es una API documentada para siempre] → Si Google lo retira, el cambio es solo la URL en `src/lib/mapa.ts` (p. ej., a Maps Embed API con clave).
- [Logo de terceros] → Es el logo institucional sin modificar, usado para indicar la formación de los arquitectos; se registra su origen.

## Migration Plan

Implementar sobre el árbol actual. Archivar en orden: `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie` y este. Reversión: revertir el commit.
