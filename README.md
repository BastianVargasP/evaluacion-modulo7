# Evaluación 7 - Administración de Países

## Descripción

Aplicación web desarrollada con **Node.js**, **Express.js**, **PostgreSQL**, **pg**, **pg-cursor**, **EJS** y **ES6 Modules** para administrar información de países y su Producto Interno Bruto (PIB).

La aplicación permite consultar los países mediante un cursor para obtener los registros por bloques, además de agregar y eliminar países utilizando transacciones que garantizan la integridad de los datos.

## Objetivos

- Implementar un servidor web utilizando Express.js.
- Conectar una base de datos PostgreSQL mediante la librería `pg`.
- Utilizar `pg-cursor` para obtener registros por bloques.
- Aplicar transacciones (`BEGIN`, `COMMIT` y `ROLLBACK`) en las operaciones de inserción y eliminación.
- Implementar un manejo adecuado de errores en el backend.
- Desarrollar un frontend básico con EJS para interactuar con los servicios del backend.

## Funcionalidades

- Consultar la lista de países con:
  - Nombre
  - Continente
  - Población
  - PIB 2019
  - PIB 2020
- Seleccionar la cantidad de registros a visualizar (5, 10 o 20).
- Navegar por los resultados mediante un botón **Siguiente**.
- Agregar un nuevo país.
- Eliminar un país.
- Mostrar mensajes de éxito y errores enviados por el backend.

## Tecnologías utilizadas

- Node.js
- Express.js
- PostgreSQL
- pg
- pg-cursor
- EJS
- JavaScript (ES6 Modules)
- pnpm

## Autor

**Bastián Vargas**

## URL del repositorio

https://github.com/BastianVargasP/evaluacion-modulo7
