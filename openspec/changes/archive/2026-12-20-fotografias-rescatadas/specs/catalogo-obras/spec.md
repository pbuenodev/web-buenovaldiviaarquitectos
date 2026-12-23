# Spec Delta

## ADDED Requirements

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
