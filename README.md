# Catálogo de personajes

Este proyecto fue desarrollado en Angular y consiste en mostrar personajes de Rick and Morty utilizando una API pública.

## API utilizada

Rick and Morty API: https://rickandmortyapi.com/

## Endpoints utilizados

- `GET /api/character`: obtener los personajes.
- `GET /api/character?page=2`: consultar otras páginas.
- `GET /api/character/1`: consultar un personaje por su ID.

La API devuelve los datos en formato JSON. Los campos que se muestran son el nombre, la imagen, la especie y el estado de cada personaje.

## Funcionalidades

- Consumo de la API mediante HttpClient.
- Interfaces para manejar los datos.
- Listado de personajes mediante tarjetas.
- Manejo de estados de carga y error.
- Buscador por nombre en la página actual.
- Paginación con los botones Anterior y Siguiente.

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir el proyecto en Visual Studio Code.
3. Ejecutar `npm install`.
4. Ejecutar `ng serve`.
5. Entrar a http://localhost:4200.

