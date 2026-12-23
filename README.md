# Web Bueno Valdivia Arquitectos

Portafolio de obras de la oficina Bueno Valdivia Arquitectos. Sitio estático hecho con [Astro](https://astro.build): una página de inicio con un hero a pantalla completa (fotos que cubren la pantalla, recortadas sin deformarse, que cambian solas cada 5 segundos, bajo una cabecera con menú), la presentación «Quiénes somos» y la grilla de obras, una ficha por obra y un pie centrado con la dirección, el mapa, WhatsApp, el correo, el teléfono y Facebook.

## Requisitos

- Node 22.12 o superior
- pnpm 12 (`npm install -g pnpm`)
- Para la prueba de navegador, una sola vez: `pnpm exec playwright install chromium`

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Servidor de desarrollo en `http://localhost:4321` |
| `pnpm build` | Construye el sitio en `dist/` |
| `pnpm preview` | Sirve `dist/` para revisarlo como quedará publicado |
| `pnpm check` | Revisa tipos en archivos `.astro` y `.ts` |
| `pnpm test` | Pruebas unitarias (catálogo de obras, enlaces de WhatsApp y medidas y metadatos de las fotos de origen) |
| `pnpm test:e2e` | Prueba de humo en navegador, en teléfono y escritorio. Requiere `pnpm build` antes |
| `pnpm reescalar:instalar` | Descarga Real-ESRGAN (IA) a `tools/`, una sola vez. Ver «Reescalar fotos» |
| `pnpm reescalar` | Amplía fotos con IA para usarlas de fondo. Ver «Reescalar fotos» |
| `pnpm verificar:imagenes` | Falla si alguna imagen AVIF de `dist/` supera los 1000 KB, cualquiera sea su ancho (la lámina de San Cristóbal, hasta 1200 KB) |
| `pnpm verificar` | Todo lo anterior en orden: tipos, pruebas, build, peso de imágenes y navegador |

El primer `pnpm build` tarda unos 5 minutos en este equipo (4 min 31 s medidos el 23 de diciembre de 2026, con calidad 85; hoy son 265 fotos de obra y 5 del hero, con `dist/` de 342 MB) porque genera todas las versiones de las fotos. El esfuerzo AVIF está en 3 en `astro.config.mjs`: con el 4 de sharp por omisión, el mismo build tardaba 21 min 36 s, con los mismos pesos y una diferencia de calidad que no se ve; los siguientes reutilizan la caché de `node_modules/.astro/` y tardan segundos. Las fotos fuente pesan 150 MB en `src/content/obras/` y 4 MB en `src/assets/portada/`. Cloudflare Pages corta los builds a los 20 minutos: si se acerca a ese límite, reducir las fotos de origen (bajar `LADO_MAXIMO` en `scripts/importar-obras.mjs` y reimportar ya no sirve: desharía las fotos rescatadas, ver «Origen de las fotos»).

## Estructura

```
public/                  favicon
scripts/                 importar-obras, reescalar-imagenes y verificar-imagenes
tools/                   herramientas descargadas (Real-ESRGAN); no se versiona
src/
  assets/logo/           variantes del logo (original.svg es la fuente)
  assets/portada/        fotos del hero, NN-<slug>.webp (ver «Portada del inicio»)
  config/portada.ts      zona de cada foto del hero que se conserva al recortarla
  content/obras/<slug>/  una carpeta por obra: index.yaml y sus fotos
  content.config.ts      esquema que valida cada index.yaml
  config/site.ts         nombre, WhatsApp, mensajes y redes
  lib/                   reglas del catálogo y enlaces de WhatsApp
  styles/                tokens.css (colores, tipografía, medidas) y base.css
  layouts/Base.astro     <head>, metadatos, cabecera y pie
  components/            piezas de las páginas; Foto.astro es la única que emite fotografías
  scripts/               hero (portada.ts) y filtros (lo único que corre en el navegador)
  pages/                 inicio, obras/[slug], 404 y robots.txt
tests/
  unit/                  Vitest
  e2e/                   Playwright
openspec/                especificaciones y cambios del proyecto
```

## Agregar una obra

No hace falta tocar código: se añade una carpeta y el sitio hace el resto.

1. Crear `src/content/obras/<slug>/`. El nombre de la carpeta es la dirección de la obra (`/obras/<slug>/`): minúsculas, sin tildes y con guiones.
2. Copiar ahí las fotos (`.webp`, `.jpg`, `.png` o `.avif`). Se muestran **en orden alfabético de nombre de archivo**, así que el nombre decide el orden: `foto-01.webp`, `foto-02.webp`, `foto-03.webp`… Para reordenar, renombrar.
3. Crear `index.yaml` en la misma carpeta:

   ```yaml
   nombre: Casa La Quebrada
   ciudad: Viña del Mar # se ve en la grilla
   ubicacion: Viña del Mar, Valparaíso # se ve en la ficha
   categoria: casas # casas | edificios | comercial | colegios
   orden: 2 # posición en la grilla y en "Siguiente obra"
   portada: foto-02 # opcional; por defecto, la primera foto
   album: bosque-golf-el-condominio # opcional; la obra va dentro del álbum de esa obra (ver abajo)
   texto: Vivienda unifamiliar, 128 m² construidos # opcional; se ve bajo el título de la ficha
   ```

   Una obra con `album` no aparece en la grilla del inicio: se ve como tarjeta en la ficha de la obra madre, ordenada por su `orden` entre sus hermanas, y su «Siguiente obra» recorre solo las obras de ese álbum. Los álbumes tienen un solo nivel. La ficha de una obra con álbum no apila fotos: muestra solo las tarjetas de sus obras internas. Si no tiene fotos propias, su `index.yaml` lleva `portadaDe: <slug>` con la obra interna que le presta la portada.

4. Ejecutar `pnpm build`. Si falta un dato, la categoría no existe, la carpeta no tiene fotos o `portada` nombra un archivo que no está, el build falla y dice qué obra y qué dato corregir.

Para quitar una obra, borrar su carpeta.

Sobre las fotos:

- Subir un archivo de buena calidad por foto, de **hasta 2000 px de lado mayor** (el sitio no sirve más de 1600 px en las fichas y la grilla; `pnpm importar` ya reduce las fotos a ese tamaño). Una fuente de 4096 px solo pesa más en el repositorio y alarga el build. Las **fotos del hero** son la excepción: se ven a pantalla completa, así que pueden tener hasta **2880 px** y el sitio sirve hasta **2880 px** (ver «Portada del inicio»). Los originales sin comprimir se guardan fuera del repositorio.
- Las fotos verticales y las de menos de 900 px de ancho se muestran más angostas y centradas en la ficha, sin ampliarse.
- Las fotos se sirven en AVIF a calidad 85, con WebP 85 de respaldo (`src/components/Foto.astro`). Se prioriza la calidad sobre el peso: cada AVIF puede pesar hasta 1000 KB. Si `pnpm verificar:imagenes` falla con una foto de una ficha, revisar su origen (ruido o grano que AVIF no comprime bien) antes de bajar la calidad de todo el sitio. Si falla con una lámina de la portada, ver «Portada del inicio».
- `pnpm test` falla, nombrando el archivo, si una foto de origen lleva metadatos (EXIF o XMP, que pueden traer la ubicación) o pasa su lado mayor: 2000 px en las obras y 2880 px en el hero. Lo revisa venga la foto de donde venga, porque no todas pasan por `pnpm importar`.

## Origen de las fotos

Desde diciembre de 2026 las fotos del sitio son las versiones trabajadas en el proyecto aparte RescatadorDeImagenes (`/home/nrp/Proyectos/RescatadorDeImagenes/entrega/`): resolución rescatada, luz y color, encuadre, limpieza y nitidez, cada etapa aprobada. Se copiaron tal cual sobre las del sitio, con el mismo nombre, según su `entrega.csv`, sin volver a comprimirlas. No queda en el sitio ninguna foto que no venga de esa entrega: las que no venían (el hero `00` a `02`, dos de Casa en Los Muermos, una de Centro de Diálisis Pudahuel Sur y dos de Colegio Ecole Noel) se quitaron. En la misma fecha se rehízo el hero con fotos del catálogo (ver «Portada del inicio»).

## Portada del inicio

El hero muestra las fotos de `src/assets/portada/`, en el orden de su nombre, `NN-<slug>.webp`: el número da el orden y `<slug>` la obra, cuyo nombre es el texto alternativo. Cada foto cubre toda la portada, recortada sin deformarse. Desde el 22 de diciembre de 2026 son cinco láminas de cuatro proyectos: la aérea de Bosque Golf (`bosque-golf-fotos-generales/foto-23`, la versión de la entrega del 22 de diciembre con agua en la piscina, casi entera rehecha con IA), Bosque Golf Lote 4 (`foto-02`), Casa en El San Cristóbal (sin el cooler ni la caja eléctrica, editada en RescatadorDeImagenes), Edificio Central Tráfico Alameda (`foto-01`) y la casa del Lote 5 (`05-bosque-golf-lote-5`, 2880 × 2059, entregada por el Rescatador el 22 de diciembre). Ese día salieron Laboratorios Tecnolab y Colegio Jean Jacques. Los números de archivo pueden tener huecos: solo dan el orden.

Las fotos de obra miden unos 1900 px y a pantalla completa se veían pixeladas en teléfonos y pantallas retina, así que las láminas `00`, `01` y `03` son **ampliaciones a 2880 px** hechas con `pnpm reescalar` (ver «Reescalar fotos»). La foto de la ficha no cambia. Se ampliaron con mezcla 0,85, salvo Tráfico Alameda, que quedó con 0,7 porque con 0,85 el hormigón tomaba una trama de puntitos. Para rehacerlas:

```sh
pnpm reescalar src/content/obras/bosque-golf-lote-4/foto-02.webp --salida /tmp/reescaladas   # mezcla 0,85 por defecto
cp /tmp/reescaladas/foto-02.webp src/assets/portada/01-bosque-golf-lote-4.webp
```

Cada pantalla descarga la versión que la cubre a su densidad: `Portada.astro` calcula el `sizes` de cada lámina según su proporción. El sitio sirve hasta 2880 px de cada lámina, salvo las que pasen los 1000 KB en AVIF a ese ancho: esas quedan en `anchoMaximoPortada` de `src/config/portada.ts` (hoy todas a 2560 px menos Lote 5). San Cristóbal pesa unos 1093 KB a 2560 px y tiene un límite propio de 1200 KB, en `EXCEPCIONES` de `scripts/verificar-imagenes.mjs`; si se renombra la lámina, hay que renombrarla también ahí.

Para cambiar una lámina:

1. Ampliar la foto a 2880 px con `pnpm reescalar src/content/obras/<slug>/foto-NN.webp --salida /tmp/reescaladas`, revisarla al 100 % junto a la original y copiarla como `src/assets/portada/NN-<slug>.webp`. Si ya mide 2880 px, copiarla tal cual. La obra puede ser un lote de un álbum.
2. Si en un teléfono vertical (390 × 844) la obra queda fuera, indicar en `src/config/portada.ts` qué zona conservar, como `object-position` (p. ej. `'18% 50%'` conserva el lado izquierdo). Sin entrada se conserva el centro.
3. Ejecutar `pnpm build && pnpm verificar:imagenes`. Si su AVIF de 2880 px pasa los 1000 KB, darle 2560 en `anchoMaximoPortada`. Si pasa también a 2560 px, preguntar antes de bajarla más o de darle una excepción.
4. Actualizar `PORTADA` en `tests/e2e/humo.spec.ts` y revisar el resultado a 390 × 844 y 1440 × 900. La prueba e2e falla si los integrantes no se leen sobre alguna foto (contraste 4,5:1).

El hero no se importa: `pnpm importar portada` falla y remite a esta sección.

**`pnpm importar` ya no toca las fotos.** Por omisión solo reescribe los `index.yaml` desde los manifiestos, y no necesita la entrega del cliente. **`pnpm importar --fotos` sí deshace el reemplazo**: trae las fotos de la entrega del cliente, sin rescatar. Úsalo solo si se decide volver a empezar desde esa entrega.

## Importar obras desde la entrega del cliente

El cliente entrega una carpeta, `~/Descargas/webPabloBueno-fotografiasCierre` (fuera del repositorio), y esa carpeta manda en las fotos:

- Cada obra es una carpeta con su nombre (`Casa en El San Cristobal/`). Puede ir dentro de otra (`Bosque Golf - Marbella/Lote 3/`).
- Dentro, las fotos se llaman `00.webp`, `01.webp`… El número es el orden en la ficha; los huecos (fotos que el cliente descartó) no importan. La primera es la portada de la obra.
- `00 PARA LA PORTADA/` trae las fotos del hero que propuso el cliente. El importador ya no la usa (ver «Portada del inicio»).
- `reescaladas/<carpeta de origen>/` puede traer una versión ampliada de una foto con el mismo nombre (por ejemplo `reescaladas/00 PARA LA PORTADA/01.webp`); si existe, se usa en su lugar.

Lo que no viene de la carpeta está en el repositorio:

- `scripts/obras/<slug>.json`, uno por obra. El nombre del archivo es el slug (la dirección `/obras/<slug>/`). Campos: `origen` (la carpeta de la obra en la entrega, p. ej. `"Bosque Golf - Marbella/Lote 3"`), `nombre`, `ciudad`, `ubicacion`, `categoria`, `orden` (posición en la grilla, o entre los lotes de un álbum), `pendientes` (los datos aún por confirmar salen marcados con `# PREGUNTA ABIERTA` en el `index.yaml`), `album: "<slug>"` si va dentro del álbum de otra obra, `repetidas` (ver abajo) y, opcionales: `texto` (una o dos frases bajo el título de la ficha: tipo, dirección y superficie; sin él se muestra la ubicación), `secuencia` (los archivos de la carpeta en otro orden que el numérico, p. ej. `["00.webp", "08.webp", "01.webp"]`; debe nombrar todas las fotos de la carpeta, sin renombrar nada en la entrega), `portada` (la foto de portada si no es la primera, con su nombre en el sitio, p. ej. `"foto-09"`; `pnpm importar` la conserva y falla si no existe) y `portadaDe: "<slug>"` en lugar de `origen` para un álbum sin fotos propias, que toma la portada de esa obra interna (así funciona «Bosque Golf, El Condominio», cuyas fotos están en «Fotos generales del condominio»).

```sh
pnpm importar                                      # solo datos: reescribe los index.yaml, ninguna foto cambia
pnpm importar casa-santo-domingo                   # solo datos de una obra
pnpm importar --fotos                              # trae las fotos de la entrega del cliente (deshace las rescatadas)
pnpm importar --fotos casa-santo-domingo           # las fotos de una sola obra
pnpm importar --fotos --entrega /ruta/a/la/entrega # si la entrega está en otro lugar
```

Sin `--fotos`, la portada de cada obra es la que elige su manifiesto (`portada`) o, si no elige, la primera foto que ya tiene en `src/content/obras/<slug>/`, y falla si una obra con `origen` no tiene fotos. La revisión de repetidas (abajo) solo corre con `--fotos`, porque compara las fotos de la entrega.

Con `--fotos`, el script renombra las fotos a `foto-01`, `foto-02`… (en el orden del cliente, sin huecos), las reduce a 2000 px de lado mayor (sin ampliar) y reescribe la carpeta de la obra. Falla, nombrando el archivo, si una foto no sigue el patrón `NN.webp`, si un número se repite o si la `portada` elegida no queda entre las fotos. Para cambiar el orden de las fotos, el cliente renombra en su carpeta y se vuelve a importar. Los originales y los `.DS_Store` no se guardan en el repositorio.

**Fotos repetidas.** Antes de importar, el script compara todas las fotos de obra de la entrega por su contenido (una huella perceptual), aunque tengan otro nombre o tamaño, y falla listando cada par repetido. Si las dos fotos son de la misma obra, se declara el par en su manifiesto, `"repetidas": [["00.webp", "07.webp"]]`, y queda una sola: la de mayor resolución, en la posición del número menor. Una repetida entre obras distintas no se puede declarar: se corrige en la entrega. En el cierre se declararon tres: Foresta de Zapallar (`00`/`07` y `03`/`04`) y Casa en Marbella (`00`/`01`).

## Reescalar fotos

Para una foto que se va a ver a pantalla completa (fondo del hero) y es más pequeña que el ancho necesario, `pnpm reescalar` la amplía con [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN-ncnn-vulkan), una red neuronal que corre en la GPU (Vulkan). Una sola vez por equipo:

```sh
pnpm reescalar:instalar        # descarga el release oficial a tools/realesrgan/ y comprueba su SHA-256
```

Después:

```sh
pnpm reescalar foto.webp otra.webp --salida ../reescaladas              # 2880 px de ancho
pnpm reescalar carpeta/ --salida ../reescaladas --ancho 2560 --mezcla 0.8
```

| Opción | Predeterminado | Qué hace |
|---|---|---|
| `--salida` | (obligatoria) | Carpeta de destino. Nunca se sobrescribe el original |
| `--ancho` | 2880 | Ancho final en px. Una foto que ya lo alcanza solo se convierte a WebP |
| `--mezcla` | 0.85 | Peso de la IA frente a la ampliación clásica (0 a 1). Bajarlo si la IA «plastifica» la textura |
| `--calidad` | 90 | Calidad WebP |
| `--modelo` | `realesrgan-x4plus` | Modelo para fotografía. No usar los `anime` |

La IA amplía 4× y el resultado se reduce con Lanczos al ancho pedido, lo que atenúa sus artefactos. **Ampliar no crea detalle real**: sirve para que un fondo no se vea blando, no para rescatar una foto mala. Revisar siempre el resultado al 100 %.

Las fotos de las fichas y la grilla se reducen igualmente a 2000 px al importar; solo las del hero conservan hasta 2880 px. El instalador solo cubre Linux.

## Datos de contacto

El número de WhatsApp, los mensajes ya escritos y las redes están en `src/config/site.ts`. Una red con la dirección vacía no se muestra.

## Variables de entorno

Ver `.env.example`.

| Variable | Por defecto | Para qué |
|---|---|---|
| `SITE_URL` | `http://localhost:4321` | Dirección pública del sitio. Las tarjetas que se ven al compartir un enlace por WhatsApp necesitan direcciones absolutas |
| `PUBLIC_INDEXABLE` | `false` | Con `true` se permite a los buscadores indexar el sitio. Mientras esté en prueba, todas las páginas llevan `noindex` y `robots.txt` lo bloquea |

## Datos provisionales por reemplazar

Antes de publicar para el cliente hay que cambiar:

- [x] Fotografías y portadas: entrega final del cliente (27 obras, 271 fotos, 6 láminas en el hero)
- [x] Fotos mejoradas de Bosque Golf lotes 1 y 2 y Edificio Central Tráfico Alameda (la del poste): resuelto con las fotografías rescatadas (ver «Origen de las fotos»), en lugar de las del drive
- [x] Ciudad, ubicación y texto de las obras: tomados del documento del cliente (diciembre de 2026)
- [ ] Confirmar la comuna del Edificio Central Tráfico Alameda (Exposición 295) y de Oficinas y Bodegas Cueto (Cueto 758): se asumió Santiago, marcada con `# PREGUNTA ABIERTA`
- [ ] Confirmar el orden de la grilla: las 10 obras anteriores conservan su posición y las 11 nuevas van al final, agrupadas por categoría (`orden` en cada manifiesto)
- [ ] Confirmar la escritura de «Edificio Ocares» («Colegio Jean Jacques» ya corregido según el cliente)
- [ ] Pedir mejores originales de Casa en Marbella (453–604 px) y Oficinas Urbana en La Serena (640–960 px): se ven angostas en la ficha
- [ ] Confirmar los rótulos de categoría "Edificios" y "Comercial" (diálisis, laboratorio y oficinas van en Comercial)
- [ ] Confirmar que el teléfono de la oficina `+56 9 9979 4109` (en `src/config/site.ts`) es también su WhatsApp
- [x] Dirección de Facebook en `src/config/site.ts` (Instagram se quitó en diciembre de 2026)
- [ ] `SITE_URL` con el dominio definitivo
- [ ] Decidir si hace falta un aviso de cookies: el mapa de Google Maps del pie (`src/lib/mapa.ts`) carga recursos de Google al llegar al pie

## Despliegue

El sitio se publica en Cloudflare Pages, en <https://web-buenovaldiviaarquitectos.pages.dev/>. Cloudflare construye y publica solo con cada push a la rama de producción; la configuración vive en el panel de Cloudflare, no en el repositorio.

Configuración del proyecto en Cloudflare:

| Campo | Valor |
|---|---|
| Rama de producción | `develop` |
| Comando de build | `pnpm build` |
| Carpeta de salida | `dist` |
| Variables | `SITE_URL` con la dirección pública; `NODE_VERSION` 22 o superior; `PNPM_VERSION` igual a la de `packageManager` en `package.json` |
| Caché de build | Activa (Settings > Build > Build cache). Guarda `node_modules/.astro/`, así que solo se codifican las fotos nuevas o cambiadas. Se borra tras 7 días sin builds: el build siguiente parte de cero (ver «Comandos») |

Mientras `PUBLIC_INDEXABLE` no se defina, el sitio publicado lleva `noindex` y los buscadores no lo muestran.

## Ramas

Se trabaja en `develop` y se integra a `main` (protegida) por pull request.

Cada pull request fusionado deja en `main` un commit de fusión que `develop` no tiene. Después de fusionar, y antes de empezar el cambio siguiente, hay que poner `develop` al día:

```sh
git switch develop
git fetch origin
git merge origin/main
git push
```

El `git push` a `develop` vuelve a publicar el sitio en Cloudflare Pages, aunque el contenido no cambie.
