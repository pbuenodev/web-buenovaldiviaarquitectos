# Spec Delta

## MODIFIED Requirements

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

### Requirement: Obras dentro del álbum de otra obra
Una obra MAY declarar que pertenece al álbum de otra obra, indicando el slug de esa obra. Una obra que pertenece a un álbum SHALL seguir teniendo todos los datos obligatorios, fotografías y ficha propia. Declarar la pertenencia SHALL requerir únicamente un dato en la carpeta de la obra interna, sin cambios en el código.

#### Scenario: Lotes del condominio
- **WHEN** los lotes 1, 2, 3, 4 y 5 de Bosque Golf y «Fotos generales del condominio» declaran pertenecer al álbum de «Bosque Golf, El Condominio»
- **THEN** el sitio se construye, el condominio tiene seis obras internas y cada una conserva su ficha en `/obras/<slug>/`

#### Scenario: Agregar un lote nuevo
- **WHEN** se añade una carpeta de obra válida que declara pertenecer al álbum del condominio y se reconstruye el sitio
- **THEN** el lote aparece en la ficha del condominio en la posición que indica su orden, sin cambios en ningún otro archivo

## ADDED Requirements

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
