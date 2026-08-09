# API Biblioteca HTTP

## Descripción

API REST desarrollada con **Node.js** y **TypeScript**, que permite gestionar un catálogo de libros almacenados en memoria. Implementa las operaciones básicas de un CRUD utilizando únicamente el módulo nativo `http` de Node.js, sin frameworks como Express.

---

## Tecnologías utilizadas

- Node.js
- TypeScript
- tsx
- HTTP nativo de Node.js

---

## Requisitos

- Node.js 20 o superior
- npm

---

## Instalación

1. Clonar el repositorio.

```bash
git clone <url-del-repositorio>
```

2. Entrar al proyecto.

```bash
cd api-biblioteca-http
```

3. Instalar dependencias.

```bash
npm install
```

---

## Scripts disponibles

Iniciar el servidor en desarrollo:

```bash
npm run dev
```

Verificar errores de TypeScript:

```bash
npm run typecheck
```

Compilar el proyecto:

```bash
npm run build
```

Ejecutar la versión compilada:

```bash
npm start
```

---

## Endpoints

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| GET | `/api/health` | Estado del servidor |
| GET | `/api/books` | Lista todos los libros |
| GET | `/api/books/:bookId` | Consulta un libro por ID |
| POST | `/api/books` | Crea un libro |
| PATCH | `/api/books/:bookId` | Actualiza un libro |
| DELETE | `/api/books/:bookId` | Elimina un libro |

---

## Ejemplo de libro

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "publicationYear": 2008,
  "available": true
}
```

---

## Códigos de respuesta

| Código | Significado |
|---------|-------------|
| 200 | Solicitud exitosa |
| 201 | Recurso creado |
| 204 | Recurso eliminado |
| 400 | Datos inválidos |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

---

## Autor

Proyecto desarrollado por **Julieth Mahecha**.