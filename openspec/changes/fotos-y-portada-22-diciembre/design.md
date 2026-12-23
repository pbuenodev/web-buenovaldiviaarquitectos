# Design

## Context

- **Rama:** `fotos-nuevas-cliente` (última: `e288ab8`, sin push), hecha desde `fotos-rescatadas`.
- **Portada del inicio:**
  - Hoy tiene cinco láminas en `src/assets/portada/`: `00-bosque-golf-el-condominio`, `01-bosque-golf-lote-4`, `02-casa-san-cristobal`, `03-colegio-jean-jacques` y `05-bosque-golf-lote-5`.
  - `src/config/portada.ts` fija el enfoque (`enfoquePortada`) y el ancho máximo (`anchoMaximoPortada`) de cada lámina. Hoy las láminas `00` y `02` quedan en 2560 px.
  - El `<slug>` del nombre `NN-<slug>.webp` da el texto alternativo.
- **Fotos de las obras:** están en `src/content/obras/<slug>/foto-NN.webp`, numeradas sin huecos; la prueba e2e de Fotos generales comprueba `foto-01`…`foto-NN`. `index.yaml` solo nombra `portada:`; no lista las fotos una por una.
- **Enlaces del usuario:** apuntan a archivos de `dist/_astro/`. Los identifiqué por el HTML que los usa y comparándolos con las fuentes:

| Enlace | Fuente |
|---|---|
| `foto-03.D5308wk5…avif` | `casa-punta-del-lacho/foto-03.webp` |
| `foto-05.CdA2Cewq…avif` | `casa-punta-del-lacho/foto-05.webp`, la de la entrega del 22 de diciembre, casi igual a `foto-03` |
| `foto-01.7Kg14uLl…webp` | `edificio-central-trafico-alameda/foto-01.webp` (1873 × 1404); el renglón «Edificio Central Tráfico Alameda» del pedido nombra esta obra |
| `foto-10.QzaeJup1…avif` | `edificio-panamericana/foto-10.webp`, el pasillo casi igual a `foto-09` |
| `foto-15.lGcOTN3O…avif` | `bosque-golf-lote-5/foto-15.webp`, el Lote 5 en obra |

- **Aérea nueva:** `foto-24.webp` de `entrega-dic22` se volvió a entregar el 22 de diciembre a las 23:08. Según `entrega.csv`, la piscina de la derecha ahora tiene agua, puesta con IA, y con el vaso más ancho que el real.

## Goals / Non-Goals

**Goals:**
- Aplicar los seis pedidos tal como los describe la propuesta, con capturas para el visto bueno.
- Mantener el límite de peso de las imágenes AVIF (400 KB sobre 1600 px) y la numeración sin huecos.

**Non-Goals:**
- Retocar fotos: los retoques se hacen en RescatadorDeImagenes. Aquí solo se copian archivos y se amplían láminas con `pnpm reescalar`, como ya se hace con la portada.
- Cambiar `importar-obras.mjs`.
- Hacer push, merge o despliegue.

## Decisions

**D1. Portada de Punta del Lacho por `index.yaml`.**
- `portada: foto-01` pasa a `portada: foto-03`; el catálogo ya permite indicar la portada por nombre de archivo.
- `foto-03` no cambia de número, porque solo sale `foto-05`, que es la última.

**D2. Quitar fotos con `git rm` y renumerar con `git mv`.**
- **Punta del Lacho:** sale `foto-05` y no hay que renumerar.
- **Panamericana:** sale `foto-10` y se mueven `foto-11`…`foto-18` a `foto-10`…`foto-17`, en orden ascendente para no pisar archivos. Su portada (`foto-01`) no cambia.
- Alternativa descartada: dejar el hueco. La convención del catálogo es numerar sin huecos, y el importador y las pruebas la siguen.

**D3. Mover la foto de Lote 5 con `git mv`.**
- `bosque-golf-lote-5/foto-15.webp` pasa a `bosque-golf-fotos-generales/foto-24.webp`, sin recomprimir.
- Es la última en las dos obras, así que no hay huecos. El texto alternativo pasa solo a «Fotos generales del condominio», porque lo da la obra.

**D4. Aérea nueva: ficha y portada.**
- La ficha recibe la copia exacta de `entrega-dic22/…/foto-24.webp` como `bosque-golf-fotos-generales/foto-23.webp`.
- La lámina `00` se vuelve a generar con `pnpm reescalar` (1920 a 2880 px, mezcla 0,85) desde esa foto. Se conserva `anchoMaximoPortada['00-…'] = 2560`, salvo que el peso permita 2880.
- El enfoque `30% 50%` se revisa con capturas: la composición es la misma.

**D5. Lámina de Tráfico Alameda en lugar de Jean Jacques.**
- Sale `03-colegio-jean-jacques.webp` (con `git rm`), y con ella su entrada en `enfoquePortada`.
- Entra `03-edificio-central-trafico-alameda.webp`: `pnpm reescalar` sobre `edificio-central-trafico-alameda/foto-01.webp` (1873 a 2880 px, unas 1,54 veces), con mezcla 0,85 salvo que la revisión al 100 % muestre detalles inventados, como pasó con Jean Jacques (0,7).
- Mantiene el número `03` y el orden de la portada.
- **Encuadre:** se fija con capturas a 390 × 844 y 1440 × 900, y se agrega a `enfoquePortada` si el centro no sirve.
- **Peso:** si el AVIF supera 400 KB a 2880 px, se limita a 2560 px con `anchoMaximoPortada`, sin subir el límite.

**D6. Pruebas.**
- En `tests/e2e/humo.spec.ts`:
  - `PORTADA[3]` pasa a ser 'Edificio Central Tráfico Alameda';
  - `FOTOS_GENERALES.fotos` pasa a 24;
  - se agrega una prueba de que la tarjeta de Punta del Lacho usa `foto-03`.
- Las pruebas de enfoque (lámina 1 = `18% 50%`, lámina 4 = `60% 50%`) no cambian.

## Risks / Trade-offs

- [**La aérea es casi entera hecha por IA**, y la piscina con agua sale más ancha que la real.] Pedirle al cliente que la apruebe antes de publicar; se dirá en el resumen.
- [**Tráfico Alameda ampliada unas 1,54 veces** puede verse menos nítida que las otras láminas.] Se revisa al 100 % y en capturas; si se ve mal, se avisa antes de hacer commit.
- [**Reimportar con `pnpm importar --fotos`** desharía estos ajustes, como todas las fotos rescatadas.] El README ya advierte que no se use; no se cambia el importador.
- [**Este cambio y `portada-extendida-y-pie`** modifican el mismo requisito de `pagina-inicio`.] Este cambio debe archivarse después de ese.
