# Proposal

## Why

La sección «Quiénes somos» que agregó `observaciones-cliente-diciembre` se ve como un bloque de texto plano, y mezcla la presentación de la oficina con sus datos de contacto. Se quiere una presentación más profesional, y que los datos de la oficina (dirección, correo, teléfono) queden explícitos en el pie, que además debe adoptar la misma composición que el centro de la portada para que el sitio abra y cierre con la misma firma.

## What Changes

**Quiénes somos**
- Nuevo diseño en dos columnas sobre 720 px: a la izquierda, el rótulo y una frase destacada en tamaño grande («Cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar.»); a la derecha, el resto del texto. Debajo, una franja con tres datos clave separados por líneas finas: «1994 — Diseñando desde», «Universidad de Chile — Titulados en 1993 y 2024» y «Revisores — de Primera Categoría». En teléfono todo se apila.
- **BREAKING (spec)**: se quitan de la sección la dirección de la oficina, el correo y el teléfono.

**Pie de página (contacto)**
- El pie se compone centrado, con el bloque del nombre idéntico al del centro de la portada: «BUENO VALDIVIA» en mayúsculas, «Arquitectos» debajo y los tres integrantes en una línea separados por « – ».
- Debajo, centrados y explícitos: la dirección (Comandante Whiteside 4903, oficina 402, San Miguel, Santiago), el correo como enlace, el teléfono, el botón «Escribir por WhatsApp» y las redes. Se mantiene el cierre con la marca y «Chile · Más de 30 años».
- **BREAKING (spec)**: el nombre del pie deja de ser el título gigante «BUENO VALDIVIA ARQUITECTOS» en dos líneas alineado a la izquierda.

## Capabilities

### New Capabilities
<!-- ninguna -->

### Modified Capabilities
- `quienes-somos`: nueva composición (frase destacada, dos columnas, tres datos clave) y retiro de dirección y contacto.
- `contacto`: el pie adopta la composición centrada del nombre de la portada e incluye la dirección de la oficina.

## Impact

- **Dependencia:** `quienes-somos` es una capacidad que crea `observaciones-cliente-diciembre`, aún sin archivar. Este cambio debe archivarse después de aquel.
- Componentes: `QuienesSomos.astro`, `Pie.astro`, `Portada.astro` (el bloque del nombre pasa a un componente compartido).
- Datos: `src/config/site.ts` (frase destacada, párrafos y datos clave de la presentación).
- Pruebas: `tests/e2e/humo.spec.ts` (sección «Quiénes somos» y pie).
- Sin cambios en dependencias, rutas ni contenido de obras.
