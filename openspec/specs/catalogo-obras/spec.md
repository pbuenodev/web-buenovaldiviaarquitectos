# catalogo-obras Specification

## Purpose

Define qué es una obra dentro del sitio, qué datos y fotografías la componen y cómo se valida ese contenido, de modo que el equipo pueda agregar, quitar o reordenar obras sin modificar el código de las páginas.

## Requirements

### Requirement: Datos de una obra
Cada obra SHALL tener un identificador de URL (slug) único, un nombre, una ciudad, una ubicación completa, una categoría y una posición de orden. Una obra MAY tener además un texto breve, de una o dos frases, con su tipo, dirección y superficie construida.

#### Scenario: Obra completa
- **WHEN** una obra declara nombre, ciudad, ubicación, categoría y orden, y tiene al menos una fotografía
- **THEN** el sitio se construye e incluye esa obra en la grilla de inicio y con su propia ficha

#### Scenario: Obra con texto
- **WHEN** una obra declara además un texto
- **THEN** el sitio se construye y la ficha muestra ese texto bajo el título

#### Scenario: Texto vacío
- **WHEN** una obra declara un texto vacío
- **THEN** la construcción del sitio falla identificando la obra y el dato

#### Scenario: Falta un dato obligatorio
- **WHEN** una obra no declara alguno de los datos obligatorios
- **THEN** la construcción del sitio falla con un mensaje que identifica la obra y el dato faltante

#### Scenario: Slug repetido
- **WHEN** dos obras resuelven al mismo slug
- **THEN** la construcción del sitio falla identificando el slug en conflicto

### Requirement: Categorías cerradas
La categoría de una obra MUST ser exactamente una de cuatro: `casas` (rotulada "Casas"), `edificios` (rotulada "Edificios"), `comercial` (rotulada "Comercial") o `colegios` (rotulada "Colegios").

#### Scenario: Categoría desconocida
- **WHEN** una obra declara una categoría distinta de `casas`, `edificios`, `comercial` o `colegios`
- **THEN** la construcción del sitio falla indicando la obra y el valor no admitido

#### Scenario: Obra comercial
- **WHEN** una obra declara la categoría `comercial`
- **THEN** el sitio se construye y la obra aparece en la grilla y en el filtro "Comercial"

#### Scenario: Obra de colegio
- **WHEN** una obra declara la categoría `colegios`
- **THEN** el sitio se construye y la obra aparece en la grilla y en el filtro "Colegios"

### Requirement: Fotografías de una obra
Cada obra SHALL tener al menos una fotografía, salvo una obra que tiene obras en su álbum. Las fotografías de una obra SHALL presentarse en el orden alfabético de sus nombres de archivo, y todas las fotografías presentes en la carpeta de una obra sin álbum propio SHALL mostrarse en su ficha. Un número de dos dígitos al final del nombre decide el orden entre fotos con el mismo prefijo.

#### Scenario: Obra con diez fotos
- **WHEN** la carpeta de una obra contiene diez fotos `foto-01` a `foto-10`
- **THEN** la ficha muestra las diez en orden numérico, de `foto-01` a `foto-10`

#### Scenario: Cambiar el orden de una foto
- **WHEN** se renombra `foto-05` como `foto-01` y `foto-01` como `foto-05` en la carpeta de una obra
- **THEN** la ficha muestra ambas fotos con sus posiciones intercambiadas

#### Scenario: Obra sin fotos
- **WHEN** la carpeta de una obra sin obras en su álbum no contiene ninguna fotografía
- **THEN** la construcción del sitio falla identificando la obra

#### Scenario: Álbum sin fotos propias
- **WHEN** la carpeta de «Bosque Golf, El Condominio» no contiene fotografías y el condominio tiene obras en su álbum
- **THEN** el sitio se construye

### Requirement: Portada de una obra
Cada obra SHALL tener una fotografía de portada. Por defecto es la primera fotografía de la obra; la obra MAY indicar otra por su nombre de archivo. Una obra con álbum y sin fotografías propias SHALL indicar cuál de sus obras internas le presta la portada, y su portada SHALL ser la portada de esa obra interna.

#### Scenario: Portada por defecto
- **WHEN** una obra no indica portada
- **THEN** su portada es la primera fotografía según el orden de la obra

#### Scenario: Portada inexistente
- **WHEN** una obra indica como portada un archivo que no existe en su carpeta
- **THEN** la construcción del sitio falla identificando la obra y el archivo

#### Scenario: Portada prestada por una obra interna
- **WHEN** el condominio Bosque Golf, sin fotografías propias, indica que su portada es la de «Fotos generales del condominio»
- **THEN** la tarjeta del condominio en la grilla y su vista previa al compartir usan la portada de «Fotos generales del condominio»

#### Scenario: Álbum sin portada indicada
- **WHEN** una obra con álbum y sin fotografías propias no indica de qué obra interna toma su portada, o indica una que no está en su álbum
- **THEN** la construcción del sitio falla identificando la obra

### Requirement: Fotografías de la portada del inicio
La portada del inicio SHALL tener su propio conjunto de fotografías, presentadas en el orden de sus nombres de archivo. Cada fotografía SHALL indicar a qué obra del catálogo corresponde. Una misma obra MAY aportar varias fotografías, y estas MUST NOT agregarse a la ficha de esa obra. El conjunto MUST tener al menos una fotografía.

#### Scenario: Varias fotos de una obra
- **WHEN** la selección de la portada incluye dos fotografías del Edificio Central Tráfico Alameda
- **THEN** la portada muestra ambas, cada una en su posición

#### Scenario: Foto de portada que no está en la ficha
- **WHEN** una fotografía de la portada no está entre las fotografías de su obra
- **THEN** la ficha de esa obra no la muestra

#### Scenario: Portada sin fotografías
- **WHEN** la selección de la portada está vacía
- **THEN** la construcción del sitio falla indicando que la portada no tiene fotografías

#### Scenario: Obra inexistente
- **WHEN** una fotografía de la portada se asocia a un slug que no corresponde a ninguna obra
- **THEN** la construcción del sitio falla identificando la fotografía y el slug

### Requirement: Sin fotografías repetidas
El catálogo MUST NOT mostrar dos veces la misma imagen, ni dentro de una obra ni entre obras distintas, aunque tengan otro nombre, otro tamaño u otra compresión. Al importar la entrega del cliente, dos fotografías que se ven iguales SHALL hacer fallar la importación, salvo que la obra declare el par como repetido. En ese caso se conserva una sola: la de mayor resolución, en la posición más temprana del par. Las fotografías de la portada del inicio quedan fuera de esta comparación.

#### Scenario: Misma foto en dos tamaños
- **WHEN** una obra trae la misma imagen como `00.webp` (576 px) y `07.webp` (1024 px) y declara el par como repetido
- **THEN** la ficha la muestra una sola vez, en la primera posición, con la versión de 1024 px

#### Scenario: Repetida no declarada
- **WHEN** dos fotografías de la entrega se ven iguales y ninguna obra declara el par
- **THEN** la importación falla nombrando ambos archivos

#### Scenario: Fotos parecidas pero distintas
- **WHEN** una obra trae dos tomas del mismo edificio desde ángulos o con luces distintas
- **THEN** la importación no las trata como repetidas y la ficha muestra ambas

### Requirement: Orden de las obras
Las obras SHALL listarse en orden ascendente según su posición de orden, tanto en la grilla de inicio como al determinar cuál es la obra siguiente. Las obras de un mismo álbum SHALL listarse entre sí con la misma regla.

#### Scenario: Reordenar obras
- **WHEN** se intercambian las posiciones de orden de dos obras
- **THEN** ambas intercambian su lugar en la grilla y cambia en consecuencia la obra siguiente de cada una

#### Scenario: Reordenar obras de un álbum
- **WHEN** se intercambian las posiciones de orden de dos lotes del condominio Bosque Golf
- **THEN** ambos intercambian su lugar en la ficha del condominio

### Requirement: Agregar una obra sin tocar código
Agregar una obra nueva SHALL requerir únicamente añadir su carpeta con sus datos y fotografías.

#### Scenario: Obra nueva
- **WHEN** se añade una carpeta de obra válida y se reconstruye el sitio
- **THEN** la obra aparece en la grilla, responde al filtro de su categoría y tiene ficha propia, sin cambios en ningún otro archivo

### Requirement: Obras dentro del álbum de otra obra
Una obra MAY declarar que pertenece al álbum de otra obra, indicando el slug de esa obra. Una obra que pertenece a un álbum SHALL seguir teniendo todos los datos obligatorios, fotografías y ficha propia. Declarar la pertenencia SHALL requerir únicamente un dato en la carpeta de la obra interna, sin cambios en el código.

#### Scenario: Lotes del condominio
- **WHEN** los lotes 1, 2, 3, 4 y 5 de Bosque Golf y «Fotos generales del condominio» declaran pertenecer al álbum de «Bosque Golf, El Condominio»
- **THEN** el sitio se construye, el condominio tiene seis obras internas y cada una conserva su ficha en `/obras/<slug>/`

#### Scenario: Agregar un lote nuevo
- **WHEN** se añade una carpeta de obra válida que declara pertenecer al álbum del condominio y se reconstruye el sitio
- **THEN** el lote aparece en la ficha del condominio en la posición que indica su orden, sin cambios en ningún otro archivo

### Requirement: Validación de los álbumes
La construcción del sitio MUST fallar si una obra declara pertenecer al álbum de un slug que no existe, al suyo propio o al de una obra que a su vez pertenece a otro álbum. Los álbumes tienen un solo nivel.

#### Scenario: Álbum inexistente
- **WHEN** una obra declara pertenecer al álbum de un slug que no corresponde a ninguna obra
- **THEN** la construcción del sitio falla identificando la obra y el slug

#### Scenario: Álbum anidado
- **WHEN** una obra declara pertenecer al álbum de otra obra que a su vez pertenece a un álbum
- **THEN** la construcción del sitio falla identificando ambas obras

#### Scenario: Obra en su propio álbum
- **WHEN** una obra declara pertenecer a su propio álbum
- **THEN** la construcción del sitio falla identificando la obra

### Requirement: La importación no sobrescribe fotografías sin pedirlo
Importar los datos de las obras SHALL reescribir solo sus datos (`index.yaml`) y MUST NOT modificar, agregar ni borrar ninguna fotografía de obra ni de la portada del inicio. Traer las fotografías desde la entrega del cliente SHALL requerir una opción explícita. Sin esa opción, la importación MUST NOT necesitar la carpeta de la entrega.

#### Scenario: Importar datos con fotos ya trabajadas
- **WHEN** se importa una obra sin la opción de fotos y su carpeta ya tiene fotografías
- **THEN** se reescribe su `index.yaml` con la primera fotografía de la carpeta como portada, y todas las fotografías quedan idénticas byte a byte

#### Scenario: Obra con origen y sin fotos
- **WHEN** se importa sin la opción de fotos una obra que declara carpeta de origen y no tiene fotografías en el sitio
- **THEN** la importación falla nombrando la obra e indicando que las fotos se traen con la opción explícita

#### Scenario: Portada del inicio sin la opción
- **WHEN** se importa todo sin la opción de fotos
- **THEN** las fotografías de la portada del inicio no cambian y la importación lo informa

#### Scenario: Traer las fotos de la entrega
- **WHEN** se importa una obra con la opción de fotos
- **THEN** sus fotografías se reemplazan por las de la entrega, renumeradas y reducidas como antes

### Requirement: Portada de Casa Punta del Lacho
La portada de «Casa Punta del Lacho» SHALL ser la fotografía de la casa blanca tras la reja blanca, con la calle de tierra en primer plano (hoy `foto-03`), elegida por el usuario el 22 de diciembre de 2026.

#### Scenario: Tarjeta de Punta del Lacho
- **WHEN** se mira la tarjeta de «Casa Punta del Lacho» en la grilla de obras
- **THEN** muestra la fotografía `foto-03` de esa obra

### Requirement: Galerías sin vistas casi repetidas
Una ficha MUST NOT mostrar dos fotografías casi iguales de la misma vista cuando el usuario pidió retirar una. Las fotografías que quedan SHALL seguir numeradas sin huecos desde `foto-01`.

#### Scenario: Punta del Lacho sin la foto repetida
- **WHEN** se abre la ficha de «Casa Punta del Lacho»
- **THEN** se ven 4 fotografías, `foto-01` a `foto-04`, sin la versión casi igual de `foto-03` que llegó en la entrega del 22 de diciembre

#### Scenario: Panamericana sin el pasillo repetido
- **WHEN** se abre la ficha de «Edificio Panamericana»
- **THEN** se ven 17 fotografías, `foto-01` a `foto-17`, con un solo pasillo de alfombra de colores

### Requirement: Lote 5 en obra entre las fotos generales
La fotografía del Lote 5 en obra (2019) SHALL mostrarse en «Fotos generales del condominio» y MUST NOT mostrarse en «Bosque Golf, Lote 5».

#### Scenario: Foto movida de obra
- **WHEN** se abren las fichas de «Bosque Golf, Lote 5» y de «Fotos generales del condominio»
- **THEN** Lote 5 muestra 14 fotografías, y Fotos generales muestra 24, con la del Lote 5 en obra al final y «Fotos generales del condominio» como texto alternativo

### Requirement: Aérea del condominio con la piscina terminada
La vista aérea del condominio SHALL mostrarse en su versión con agua en la piscina de la derecha, en la ficha de «Fotos generales del condominio» y en la primera lámina de la portada del inicio.

#### Scenario: Aérea en la ficha y en la portada
- **WHEN** se mira la vista aérea en la ficha de «Fotos generales del condominio» o en la primera lámina de la portada
- **THEN** la piscina de la derecha se ve con agua

### Requirement: Nombres y textos de las obras según el cliente
Los nombres y textos de las obras SHALL seguir el documento de observaciones del cliente de diciembre de 2026, con la ortografía corregida (tildes, mayúsculas de nombres propios, «m²»). En particular, «Casa Ries en Marbella» SHALL llamarse «Casa en Marbella» con la dirección `/obras/casa-marbella/`, y «Colegio Jean Jeaques» SHALL llamarse «Colegio Jean Jacques» con la dirección `/obras/colegio-jean-jacques/`.

#### Scenario: Casa en Marbella
- **WHEN** se busca la casa de Av. El Golf en la grilla
- **THEN** su nombre es «Casa en Marbella», su ficha está en `/obras/casa-marbella/` y ningún texto del sitio dice «Ries»

#### Scenario: Colegio Jean Jacques
- **WHEN** se elige el filtro «Colegios»
- **THEN** aparece «Colegio Jean Jacques», con ficha en `/obras/colegio-jean-jacques/`, y ninguna obra se llama «Colegio Jean Jeaques»

#### Scenario: Direcciones antiguas
- **WHEN** una persona abre `/obras/casa-ries-marbella/` o `/obras/colegio-jean-jeaques/`
- **THEN** ve la página de «no encontrado» del sitio

#### Scenario: Ortografía del texto
- **WHEN** se lee el texto de «Casa Punta del Lacho»
- **THEN** dice «Vivienda unifamiliar ubicada en Los Corsarios 462, comuna de El Tabo, 128 m² construidos»

### Requirement: Fotografías retiradas o mejoradas por el cliente
El catálogo MUST NOT mostrar las fotografías que el cliente pidió retirar o reemplazar: la del living con nichos vacíos de «Bosque Golf, Lote 2» y la del Edificio Central Tráfico Alameda con el poste de madera delante de la fachada. Las fotos de los lotes 1 y 2 que el cliente reemplazó por versiones mejoradas SHALL mostrarse en su versión mejorada.

#### Scenario: Lote 2 sin la foto retirada
- **WHEN** se abre la ficha de «Bosque Golf, Lote 2»
- **THEN** no aparece la fotografía del living con nichos vacíos, radiador y cables colgando del cielo

#### Scenario: Central Tráfico sin el poste
- **WHEN** se abre la ficha del Edificio Central Tráfico Alameda
- **THEN** la fachada curva de hormigón se ve en su versión mejorada, sin el poste de madera y el plástico negro delante

#### Scenario: Fachadas mejoradas de los lotes
- **WHEN** se comparan las fotos de las fichas de los lotes 1 y 2 con la entrega mejorada del cliente
- **THEN** cada foto que el cliente mejoró se ve en su versión mejorada

### Requirement: La portada elegida de una obra se conserva al importar
Cuando una obra tiene una fotografía de portada elegida, distinta de la primera, importar sus datos SHALL conservar esa elección. Si la portada elegida no está entre las fotografías de la obra, la importación MUST fallar nombrando la obra y el archivo.

#### Scenario: Reimportar una obra con portada elegida
- **WHEN** Casa en Santo Domingo tiene como portada `foto-02` y se importan sus datos
- **THEN** su portada sigue siendo `foto-02` y su tarjeta en la grilla muestra esa fotografía

#### Scenario: Portada elegida que no existe
- **WHEN** una obra elige como portada `foto-30` y no tiene ese archivo
- **THEN** la importación falla nombrando la obra y `foto-30`

#### Scenario: Obra sin portada elegida
- **WHEN** una obra no elige portada y se importan sus datos
- **THEN** su portada es su primera fotografía, como antes
