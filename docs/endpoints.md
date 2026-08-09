# Documentación de Endpoints

## 1. Verificar estado del servidor

### GET /api/health

**Descripción:** Verifica que el servidor esté funcionando.

### Respuesta (200)

```json
{
  "status": "ok",
  "booksInMemory": 2,
  "timestamp": "2026-08-06T00:00:00.000Z"
}
```

---

## 2. Obtener todos los libros

### GET /api/books

**Descripción:** Retorna todos los libros almacenados en memoria.

### Respuesta (200)

```json
{
  "data": [],
  "total": 0
}
```

---

## 3. Buscar un libro por ID

### GET /api/books/:bookId

**Descripción:** Retorna un libro específico.

### Respuesta (200)

```json
{
  "data": {
    "id": 1,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "publicationYear": 2008,
    "available": true
  }
}
```

### Error (404)

```json
{
  "error": "BOOK_NOT_FOUND",
  "message": "Libro no encontrado"
}
```

---

## 4. Crear un libro

### POST /api/books

### Body

```json
{
  "title": "Nuevo Libro",
  "author": "Autor",
  "publicationYear": 2024,
  "available": true
}
```

### Respuesta (201)

```json
{
  "message": "Libro creado correctamente",
  "data": {
    "id": 3,
    "title": "Nuevo Libro",
    "author": "Autor",
    "publicationYear": 2024,
    "available": true
  }
}
```

---

## 5. Actualizar un libro

### PATCH /api/books/:bookId

### Body

```json
{
  "title": "Nuevo título",
  "available": false
}
```

### Respuesta (200)

```json
{
  "message": "Libro actualizado correctamente",
  "data": {}
}
```

---

## 6. Eliminar un libro

### DELETE /api/books/:bookId

### Respuesta (204)

No retorna contenido.