# Spec Delta

## ADDED Requirements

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
