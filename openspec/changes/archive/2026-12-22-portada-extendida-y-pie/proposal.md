# Proposal

## Why

Con las fotografías rescatadas, la portada del inicio quedó con 3 láminas, dos de ellas verticales de Edificio Panamericana, y además se ven completas y achicadas sobre franjas azules. El usuario quiere la portada otra vez a pantalla completa, con una selección nueva de las mejores fotos del catálogo. También eligió la foto de portada de cuatro obras, y pide quitar Instagram del pie, enlazar el Facebook real de la oficina y reordenar el pie para que se vea profesional.

## What Changes

**Portadas de cuatro obras** (la foto de su tarjeta en la grilla o en el álbum)
- `bosque-golf-lote-3`: `foto-09` (render de la casa con el estacionamiento techado).
- `casa-santo-domingo`: `foto-02` (fachada blanca sobre el pasto, con neblina).
- `casa-foresta-zapallar`: `foto-10` (estructura de acero en obra).
- `oficinas-urbana-la-serena`: `foto-02` (fachada de frente, número 1645).
- Se identificaron por huella contra las imágenes del usuario. La portada elegida debe sobrevivir a `pnpm importar`, que hoy la reescribe con la primera foto.

**Portada del inicio extendida** (**BREAKING (spec)**: deshace «fotos completas, sin recorte» de `observaciones-cliente-diciembre`)
- Cada lámina vuelve a cubrir toda la portada, recortándose sin deformarse y sin franjas azules. No vuelve el acercamiento lento.
- Cada lámina puede indicar qué zona conservar al recortar, para que la obra se vea en teléfono vertical (390 × 844) y en escritorio (1440 × 900).
- Selección nueva de **5 láminas de 4 proyectos**, todas horizontales y tomadas del catálogo rescatado, copiadas byte a byte:
  1. Bosque Golf, El Condominio: la aérea del condominio (`bosque-golf-fotos-generales/foto-01`). El cliente pidió conservarla.
  2. Bosque Golf, Lote 4: `foto-02` (idea del cliente en la reunión del 2026-12-10).
  3. Casa en El San Cristóbal: la lámina actual, a 2880 px, que ya había elegido el cliente.
  4. Colegio Jean Jacques: `foto-02` (fachada de colores).
  5. Laboratorios Tecnolab: `foto-03` (estructura y celosías blancas).

  **Actualización del 2026-12-22** (pedido del usuario): la lámina `00` pasa a ser la aérea nueva `bosque-golf-fotos-generales/foto-23`, ampliada a 2880 px; sale Laboratorios Tecnolab y entra la casa del Lote 5 (`05-bosque-golf-lote-5.webp`, 2880 × 2059, entregada por RescatadorDeImagenes, enfoque `60% 50%`). Siguen cinco láminas, ahora de tres proyectos.
- Casa en Los Muermos (`foto-03`) se propuso y el usuario la descartó (2026-12-21).
- Salen las dos láminas verticales de Edificio Panamericana, que el cliente había pedido sacar.
- El hero ya no se arma desde la carpeta «00 PARA LA PORTADA» de la entrega del cliente: se retiran `scripts/portada.json` y el paso `portada` de `pnpm importar`.

**Pie**
- Se quita Instagram (enlace y logo). Facebook enlaza a `https://www.facebook.com/p/Bueno-Valdivia-Arquitectos-100063503113082/`.
- Redistribución: la columna «Contacto» queda con correo, teléfono y el botón de WhatsApp. Facebook, ahora la única red, pasa a la franja de cierre, entre la marca y «Chile · Más de 30 años», en vez de quedar solo bajo el botón. En teléfono, el cierre se apila centrado.

**Fuera de alcance**
- Retocar o ampliar fotos. Cuatro de las láminas miden 1920 px de ancho. Si se quieren a 2880 px, se piden al RescatadorDeImagenes.
- Cambiar el nombre, el velo, el avance o el fundido de la portada.
- Agregar otras redes.

## Capabilities

### New Capabilities
(ninguna)

### Modified Capabilities
- `pagina-inicio`: la portada vuelve a cubrir la pantalla, con zona de recorte por lámina y la selección nueva.
- `contacto`: solo Facebook, con su enlace real; Facebook pasa a la franja de cierre y la columna «Contacto» queda sin redes.
- `catalogo-obras`: la portada elegida de una obra se conserva al importar.

## Impact

- **Dependencia:** este cambio se apoya en cinco cambios terminados y sin archivar que modifican las mismas specs: `observaciones-cliente-diciembre`, `rediseno-quienes-somos-y-pie`, `quienes-somos-centrado-y-mapa`, `pie-en-tres-columnas` y `pie-en-dos-columnas`. Deben archivarse antes, en ese orden; este se archiva al final.
- Contenido: `index.yaml` y manifiestos de las 4 obras (`portada`); `src/assets/portada/`, donde salen 2 láminas y entran 4 copiadas del catálogo; se retira `scripts/portada.json`.
- Código: `src/components/Portada.astro` (cover y zona de recorte), configuración de las zonas de recorte, `src/components/Pie.astro`, `src/config/site.ts` (redes), `scripts/importar-obras.mjs` (campo `portada` del manifiesto; sin paso `portada`), `src/lib/catalogo.ts` (mensaje que nombra `pnpm importar portada`).
- Recursos: se borra `src/assets/redes/instagram.svg` y su línea en `FUENTES.md`.
- Pruebas: `tests/e2e/humo.spec.ts` (portada, pie, portadas de obra) y `tests/unit/importar-obras.test.ts`.
- Documentación: README (hero, importar, estructura).

> **Nota al archivar (2026-12-22):** el requisito «Portada de pantalla completa» de este cambio se quitó de su delta de `pagina-inicio` antes de archivarlo, porque ya lo reemplazaba la versión de `fotos-y-portada-22-diciembre`, archivada antes, que incluye lo de este cambio.
