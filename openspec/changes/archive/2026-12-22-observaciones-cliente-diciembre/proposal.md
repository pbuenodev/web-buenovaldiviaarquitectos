# Proposal

## Why

El cliente revisó el sitio publicado y entregó un documento de observaciones (`Bueno_Valdivia_Arquitectos.docx`, diciembre de 2026): quiere presentar a la oficina («Quiénes somos» y datos de contacto reales), un texto bajo el título de cada obra con su ubicación y superficie, una portada donde los proyectos se aprecien completos, el condominio Bosque Golf organizado en carpetas, y corregir fotos y nombres puntuales. También pide probar una tipografía tipo Futura.

## What Changes

**Portada del inicio**
- El nombre de la oficina se achica un poco más y baja: «BUENO VALDIVIA» en mayúsculas y «Arquitectos» debajo en minúsculas con inicial mayúscula (ya no todo en mayúsculas).
- Los tres integrantes pasan a una sola línea, separados por « – ».
- Las fotos de la portada se muestran **completas, sin recorte** (sobre fondo azul cuando su proporción no coincide con la pantalla). **BREAKING (spec)**: se elimina el acercamiento lento de cada foto; se mantiene el avance automático con fundido.

**Cabecera y «Quiénes somos»**
- El logo deja el centro: pasa a la izquierda y un poco más grande.
- El menú suma «Quiénes somos», que lleva a una nueva sección del inicio con el texto de la oficina (titulados en la Universidad de Chile en 1993 y 2024, diseñan desde 1994, revisores de primera categoría, dirección de la oficina) y su contacto.

**Contacto**
- El número provisional se reemplaza por el real, `+56 9 9979 4109` (se asume que es también el WhatsApp de la oficina).
- La sección de contacto muestra el correo `buenovaldivia@gmail.com` como enlace.

**Fichas de obra**
- Cada obra puede tener un texto breve bajo el título (ubicación, superficie, tipo), dado por el cliente para 25 obras. **BREAKING (spec)**: se levanta la prohibición de texto descriptivo; reemplaza a la línea de ubicación cuando existe.
- La distribución de fotos en escritorio se ordena: las dos fotos de cada fila comparten la misma altura, para que verticales y horizontales no queden desalineadas (problema visible en Casa en Los Muermos y otras).
- «Casa Ries en Marbella» pasa a «Casa en Marbella» (dirección `/obras/casa-marbella/`).
- «Colegio Jean Jeaques» pasa a «Colegio Jean Jacques» (dirección `/obras/colegio-jean-jacques/`).

**Bosque Golf, El Condominio**
- Bajo el título: «5 casas diseñadas en Marbella, Complejo Turístico Marbella, Quinta Región».
- Al abrirlo se ven 6 carpetas: los 5 lotes y «Fotos generales del condominio» (nueva obra interna del álbum con las fotos que hoy se apilan en la ficha del condominio). La ficha del condominio deja de apilar fotos.

**Fotografías**
- Lote 2: se quita la foto del living con nichos vacíos (entrega `Lote 2/14.webp`, hoy `foto-15`).
- Edificio Central Tráfico Alameda: la foto con el poste de madera (entrega `03.webp`, hoy `foto-04`) se reemplaza por la versión mejorada del drive.
- Lotes 1 y 2: se reemplazan las fotos con imperfecciones de fachada por las versiones mejoradas del drive. **Bloqueado**: esas versiones no están en la entrega local; hay que descargarlas.

**Tipografía**
- Se reemplaza Archivo por **Jost** (libre, inspirada en Futura), autoalojada.

## Capabilities

### New Capabilities
- `quienes-somos`: sección de presentación de la oficina en el inicio y su acceso desde el menú.

### Modified Capabilities
- `pagina-inicio`: nombre y integrantes de la portada (tamaño, mayúsculas, una línea, posición), fotos completas sin recorte, eliminación del acercamiento lento.
- `estructura-sitio`: logo a la izquierda y más grande, «Quiénes somos» en el menú, tipografía Jost.
- `contacto`: correo electrónico en la sección de contacto y número real.
- `ficha-obra`: texto bajo el título, filas de fotos de igual altura en escritorio, ficha de álbum con carpetas en vez de fotos apiladas y rótulo del bloque.
- `catalogo-obras`: dato opcional de texto de la obra; fotos generales del condominio como obra interna del álbum.

## Impact

- Componentes: `Portada.astro`, `Cabecera.astro`, `Pie.astro`, `ObrasDelAlbum.astro`, `src/pages/obras/[slug].astro`, `src/pages/index.astro`, nuevo componente de «Quiénes somos».
- Datos: `src/config/site.ts`, `src/content.config.ts`, `index.yaml` de las obras, manifiestos `scripts/obras/*.json` (dos renombrados y uno nuevo), `src/lib/catalogo.ts` si cambia el tipo de datos.
- Estilos: `src/styles/tokens.css` y `base.css` (fuente y medidas del título).
- Dependencias: se agrega `@fontsource-variable/jost` y se quita `@fontsource-variable/archivo`.
- Contenido: reimportación de Bosque Golf (condominio, lotes 1 y 2) y Central Tráfico Alameda desde una entrega actualizada con las fotos mejoradas.
- Pruebas: `tests/unit/catalogo.test.ts`, `tests/unit/importar-obras.test.ts`, `tests/e2e/humo.spec.ts` (nombres, rutas y portada).
- Direcciones: `/obras/casa-ries-marbella/` y `/obras/colegio-jean-jeaques/` dejan de existir (el sitio no está indexado, no se agregan redirecciones).

> **Nota al archivar (2026-12-22):** el requisito «Portada de pantalla completa» de este cambio se quitó de su delta de `pagina-inicio` antes de archivarlo, porque ya lo reemplazaba la versión de `fotos-y-portada-22-diciembre`, archivada antes, que incluye lo de este cambio.
