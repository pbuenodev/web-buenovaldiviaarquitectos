# Design

## Context

Estado actual (cambio `observaciones-cliente-diciembre`, implementado y sin archivar):
- `src/components/QuienesSomos.astro`: rótulo con línea inferior, párrafos de `sitio.presentacion`, una frase con `sitio.direccion` y una lista con correo y teléfono, en una columna de 62ch.
- `src/components/Pie.astro`: rótulo «Contacto», nombre gigante en dos líneas (`.titular`, `--titulo-xl`) alineado a la izquierda; botón de WhatsApp con número y correo debajo; redes a la derecha; cierre con marca y lema.
- `src/components/Portada.astro`: bloque `.marca` con `h1.titular.nombre` («Bueno Valdivia» + `span.sub` «Arquitectos») y `ul.integrantes` con separadores « – » `aria-hidden`; tamaños `--titulo-portada`, `.sub` a 0,5em, integrantes a 14/15 px con halo de sombra para contraste sobre foto.

Ver proposal.md para la motivación.

## Goals / Non-Goals

**Goals:**
- Un solo componente para el bloque del nombre, usado por la portada y el pie, para que no puedan divergir.
- Presentación de la oficina con jerarquía clara (frase, texto, datos) usando solo contenido que dio el cliente.

**Non-Goals:**
- Cambiar textos de la presentación más allá de separar la frase destacada (no se inventan cifras nuevas: los tres datos salen del texto del cliente).
- Cambiar la cabecera, la grilla o las fichas.
- Agregar mapa o formulario.

## Decisions

### D1. Componente compartido `NombreOficina.astro`
Se extrae de `Portada.astro` el marcado y los estilos del nombre y los integrantes a `src/components/NombreOficina.astro`, con la prop `titulo: boolean`: con `true` el nombre es `h1` (portada); con `false`, `p` (pie), cumpliendo «un solo título principal». Los tamaños (`--titulo-portada`, `.sub` 0,5em, integrantes 14/15 px), el separador `aria-hidden` y el `nowrap` por integrante viven en el componente. El halo de sombra de los integrantes es solo para foto: prop `sobreFoto` que lo activa. `Portada.astro` conserva solo la posición absoluta del bloque (`.marca`).
- *Alternativa*: copiar los estilos en el pie → se desincronizarían con el próximo ajuste de la portada.

### D2. Datos de la presentación en `site.ts`
`sitio.presentacion` pasa de `string[]` a:
```ts
presentacion: {
  destacada: 'Cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar.',
  parrafos: [
    'Somos una oficina de arquitectos que diseña viviendas, oficinas y establecimientos educacionales, entre otros.',
  ],
  datos: [
    { cifra: '1994', leyenda: 'Diseñando desde' },
    { cifra: 'Universidad de Chile', leyenda: 'Titulados en 1993 y 2024' },
    { cifra: 'Revisores', leyenda: 'de Primera Categoría' },
  ],
}
```
La frase destacada sale del primer párrafo actual (no se repite en el texto). Los tres datos clave también: la formación (Universidad de Chile, 1993 y 2024), el inicio (1994) y la calidad de Revisores de Primera Categoría se dicen solo en la franja de datos, y el texto queda con lo que ellos no dicen (qué diseña la oficina). Así ningún dato se lee dos veces en la sección. `sitio.direccion` y `sitio.correo` se quedan y pasan a usarse solo en el pie.

### D3. Composición de «Quiénes somos»
- Rótulo «Quiénes somos» (`.rotulo`) con línea inferior fina, como hoy.
- Desde 720 px: `grid-template-columns: 5fr 7fr`, `gap: 48px` (64 px desde 1080). Izquierda: frase destacada en `<p class="destacada">` (no encabezado), Jost peso 350, `font-size: clamp(24px, 2.6vw, 36px)`, `line-height: 1.25`, sin mayúsculas forzadas, `text-wrap: balance`. Derecha: párrafos a 17 px, `max-width: 62ch`.
- Datos clave: `<ul class="datos">` de tres `<li>`, cada uno con `<span class="cifra">` (Jost 400, `clamp(22px, 2.2vw, 30px)`) y `<span class="rotulo leyenda">` (gris). Desde 720 px: `grid-template-columns: repeat(3, 1fr)`, borde superior fino en la lista y borde izquierdo fino entre elementos (`li + li`), padding 24/32 px. En teléfono: una columna, cada `li` con borde superior.
- Por debajo de 720 px: una sola columna en el orden frase → texto → datos; frase a 24 px.
- Más aire vertical que hoy: padding 72 px (teléfono) / 128 px (escritorio) arriba.
- *Alternativas*: bloque centrado o banda azul (descartadas por el usuario).

### D4. Composición del pie
Una sola columna centrada (`text-align: center`, `align-items: center`), en este orden:
1. `h2.rotulo` «Contacto» (gris claro), como hoy.
2. `<NombreOficina titulo={false} />` — reemplaza el nombre gigante.
3. `<address>` (sin cursiva) con la dirección en una línea y, debajo, correo (`mailto:`) y teléfono separados por « · »; en teléfono, correo y teléfono en líneas separadas (flex-wrap). Áreas pulsables ≥44 px.
4. Botón «Escribir por WhatsApp» (variante clara), centrado.
5. Redes en línea, centradas.
6. Cierre: se mantiene como hoy (marca a la izquierda, lema a la derecha, borde superior), porque es una franja de firma, no parte del bloque central.
- Se elimina `--titulo-xl` si no queda en uso (lo usa también `404.astro`: se mantiene).
- `.numero` suelto junto al botón desaparece: el teléfono queda en el bloque de datos. El escenario «Número con espacios y signo más» de `contacto` sigue cumpliéndose (se muestra tal cual en el pie).

### D5. Pruebas
Se actualizan en `humo.spec.ts`: sección «Quiénes somos» (sin dirección, correo ni teléfono; frase ≥1,5× el texto; dos columnas a 1440 y apilado a 390; tres datos en fila / en columna), pie (dirección, correo, teléfono; centrado; mismos tamaños por nivel que la portada; integrantes en una línea a 1440; un solo `h1`). La prueba existente que busca `#contacto .nombre` se adapta al nuevo marcado.

## Risks / Trade-offs

- [El pie pierde el «golpe» del nombre gigante] → Es lo pedido (mismo diseño que el hero); el fondo azul y el aire vertical mantienen el peso del cierre.
- [Este cambio modifica una capacidad aún no archivada] → Archivar primero `observaciones-cliente-diciembre`; `openspec validate` ya lo advierte.
- [«Universidad de Chile» es más largo que las otras cifras] → La cifra admite dos líneas; en la fila de tres se alinean arriba.

## Migration Plan

Implementar sobre el árbol actual (el cambio anterior está sin commit). Archivar en orden: `observaciones-cliente-diciembre`, luego este. Reversión: revertir el commit.
