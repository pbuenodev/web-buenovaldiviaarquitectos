# Tasks

## 1. Fotos de las obras

- [x] 1.1 En `src/content/obras/casa-punta-del-lacho/index.yaml`, cambiar `portada: foto-01` por `portada: foto-03`
- [x] 1.2 `git rm src/content/obras/casa-punta-del-lacho/foto-05.webp` y comprobar que quedan `foto-01`…`foto-04`
- [x] 1.3 `git rm src/content/obras/edificio-panamericana/foto-10.webp` y renombrar con `git mv` `foto-11`…`foto-18` a `foto-10`…`foto-17`, en orden ascendente; comprobar 17 fotos sin huecos
- [x] 1.4 `git mv src/content/obras/bosque-golf-lote-5/foto-15.webp src/content/obras/bosque-golf-fotos-generales/foto-24.webp`; comprobar 14 fotos en Lote 5 y 24 en Fotos generales
- [x] 1.5 Copiar `entrega-dic22/01 - Bosque Golf, El Condominio/06 - Fotos generales del condominio/foto-24.webp` sobre `src/content/obras/bosque-golf-fotos-generales/foto-23.webp`, comprobar con `cmp` que es idéntica y que no trae EXIF ni XMP

## 2. Portada del inicio

- [x] 2.1 Volver a generar `src/assets/portada/00-bosque-golf-el-condominio.webp` con `pnpm reescalar` desde la nueva `foto-23` (mezcla 0,85) y revisarla al 100 %
- [x] 2.2 `git rm src/assets/portada/03-colegio-jean-jacques.webp` y quitar su entrada de `enfoquePortada` en `src/config/portada.ts`
- [x] 2.3 Generar `src/assets/portada/03-edificio-central-trafico-alameda.webp` con `pnpm reescalar` desde `edificio-central-trafico-alameda/foto-01.webp`, revisar al 100 % frente a una ampliación normal y bajar la mezcla a 0,7 si aparecen detalles inventados
- [x] 2.4 `pnpm build` y medir el AVIF más ancho de las láminas `00` y `03`; si alguna pasa de 400 KB a 2880 px, limitarla a 2560 px en `anchoMaximoPortada` (sin subir el límite)
- [x] 2.5 Fijar los enfoques de `00` y `03` con capturas a 390 × 844 y 1440 × 900 sobre el servidor de `pnpm preview` (puerto 4321), y dejarlos en `enfoquePortada` con su comentario

## 3. Pruebas y documentación

- [x] 3.1 En `tests/e2e/humo.spec.ts`: `PORTADA[3]` pasa a 'Edificio Central Tráfico Alameda' y `FOTOS_GENERALES.fotos` pasa a 24
- [x] 3.2 Agregar una prueba e2e de que la tarjeta de «Casa Punta del Lacho» en la grilla usa su `foto-03`
- [x] 3.3 Actualizar la sección «Portada del inicio» del README (láminas actuales, Tráfico Alameda en vez de Jean Jacques, aérea con la piscina terminada) y la cantidad de fotos de obra en la sección del build

## 4. Verificación y entrega

- [x] 4.1 `pnpm verificar` completo (tipos, pruebas unitarias, build, peso de imágenes y e2e) sin errores
- [x] 4.2 Capturas para el visto bueno:
  - láminas `00` y `03` de la portada a 1440 × 900 y 390 × 844;
  - la grilla con la tarjeta de Punta del Lacho;
  - las fichas de Punta del Lacho, Edificio Panamericana, Lote 5 y Fotos generales
- [x] 4.3 Commit en `fotos-nuevas-cliente`, sin push, sin merge y sin despliegue; en el resumen, avisar que la aérea con la piscina llena es casi entera de IA y conviene que el cliente la apruebe
