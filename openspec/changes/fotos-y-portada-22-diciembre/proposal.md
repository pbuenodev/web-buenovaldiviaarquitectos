# Proposal

## Why

Al revisar el sitio con las fotos nuevas del 22 de diciembre de 2026, el usuario pidió ajustar la portada del inicio y algunas galerías: hay dos fotos casi repetidas, una foto en la obra equivocada, una tarjeta con una portada que no le gusta y la aérea del condominio todavía muestra la piscina sin terminar. Conviene hacerlo en la misma rama, antes de pedir el visto bueno a las capturas.

## What Changes

- **Casa Punta del Lacho:** su foto de portada (la de la tarjeta en la grilla y la vista previa al compartir) pasa de `foto-01` a `foto-03`.
- **Casa Punta del Lacho:** se quita `foto-05`, casi igual a `foto-03` y de peor calidad. Es la que llegó en la entrega del 22 de diciembre. La ficha queda con 4 fotos.
- **Portada del inicio:** sale «Colegio Jean Jacques» y en su lugar entra el Edificio Central Tráfico Alameda, con su `foto-01` ampliada a 2880 px, igual que las demás láminas.
- **Aérea del condominio:** la lámina `00` y la foto de la ficha `bosque-golf-fotos-generales/foto-23` pasan a la versión nueva de la entrega (`foto-24.webp`, actualizada a las 23:08), que tiene agua en la piscina.
- **Edificio Panamericana:** se quita `foto-10`, un pasillo casi igual a `foto-09`. Las fotos siguientes se renumeran sin huecos: la ficha queda con 17.
- **Bosque Golf, Lote 5:** su `foto-15` (el lote en obra, 2019) pasa a «Fotos generales del condominio» como `foto-24`. Lote 5 queda con 14 fotos y Fotos generales con 24.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `pagina-inicio`: la selección de la portada cambia: Colegio Jean Jacques se reemplaza por Edificio Central Tráfico Alameda.
- `catalogo-obras`: nuevo requisito con los ajustes de fotos pedidos el 22 de diciembre: portada de Punta del Lacho, fotos repetidas retiradas, foto movida de obra y aérea con piscina terminada.

## Impact

- **Fotos:**
  - `src/content/obras/casa-punta-del-lacho/`: se quita `foto-05`, y en `index.yaml` la portada pasa a `foto-03`.
  - `src/content/obras/edificio-panamericana/`: se quita `foto-10`, y `foto-11`…`foto-18` pasan a `foto-10`…`foto-17`.
  - `src/content/obras/bosque-golf-lote-5/foto-15.webp` pasa a `src/content/obras/bosque-golf-fotos-generales/foto-24.webp`.
  - `src/content/obras/bosque-golf-fotos-generales/foto-23.webp` se reemplaza por la nueva versión de la entrega.
- **Portada:**
  - En `src/assets/portada/` sale `03-colegio-jean-jacques.webp` y entra `03-edificio-central-trafico-alameda.webp`; `00-bosque-golf-el-condominio.webp` se vuelve a ampliar.
  - En `src/config/portada.ts` cambian el enfoque y el ancho máximo de esas láminas.
- **Pruebas:** en `tests/e2e/humo.spec.ts` cambian la lista `PORTADA`, la cantidad de Fotos generales (24) y la portada de Punta del Lacho.
- **README:** sección «Portada del inicio».
- **Rama:** se trabaja en `fotos-nuevas-cliente`, sin push, sin merge y sin despliegue hasta que el usuario apruebe las capturas.
- **Orden de archivo:** este cambio modifica el requisito «Portada de pantalla completa» en la versión de `portada-extendida-y-pie`, así que debe archivarse después de ese cambio.
