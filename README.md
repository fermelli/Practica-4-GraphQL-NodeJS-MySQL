# Practica 4 - API GraphQL con Node.js + MySQL

Materia: Microservicios (COM600)

## Descripcion

Practica sobre construccion de APIs GraphQL usando Node.js, Express y MySQL. Incluye dos sistemas:

- **Parte 1:** Sistema de Gestion de Ventas (demostrativa)
- **Parte 2:** Sistema de Gestion de Inventario (ejercicios)

## Tecnologias

- Node.js
- Express
- GraphQL (express-graphql)
- MySQL (mysql2)

## Estructura

```
parte1-ventas/          -> Sistema de ventas
parte2-inventario/      -> Sistema de inventario
```

## Instalacion

1. Ejecutar los scripts SQL en MySQL (`script-ventas.sql` y `script-inventario.sql`)
2. Instalar dependencias en cada carpeta:

```bash
cd parte1-ventas && npm install
cd parte2-inventario && npm install
```

3. Iniciar el servidor:

```bash
# Parte 1
cd parte1-ventas && node app.js    # http://localhost:4000/graphql

# Parte 2
cd parte2-inventario && node app.js  # http://localhost:4001/graphql
```

4. Abrir la URL en el navegador para usar GraphiQL
