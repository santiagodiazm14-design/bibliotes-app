import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";
import { URL } from "node:url";

interface Book {
  id: number;
  title: string;
  author: string;
  publicationYear: number;
  available: boolean;
}

const PORT = Number(process.env.PORT ?? 3000);

const books: Book[] = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    publicationYear: 2008,
    available: true,
  },
  {
    id: 2,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt y David Thomas",
    publicationYear: 1999,
    available: false,
  },
];

function sendJson(
  response: ServerResponse,
  statusCode: number,
  payload: unknown,
): void {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });

  response.end(JSON.stringify(payload));
}

async function readJsonBody(
  request: IncomingMessage,
): Promise<unknown> {
  const chunks: Buffer[] = [];

  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf-8"));
}

const server = createServer(async (request, response) => {
  try {
    const method = request.method ?? "GET";

    const requestUrl = new URL(
      request.url ?? "/",
      `http://${request.headers.host ?? "localhost"}`
    );

    const { pathname, searchParams } = requestUrl;

    if (method === "GET" && pathname === "/api/health") {
      sendJson(response, 200, {
        status: "ok",
        booksInMemory: books.length,
        timestamp: new Date().toISOString(),
      });

      return;
    }

    // TODO: implementar los endpoints de libros.
    // Utilice method, pathname, searchParams y readJsonBody().
    // TODO: implementar los endpoints de libros.

if (method === "GET" && pathname === "/api/books") {

  const author = searchParams.get("author");
  const available = searchParams.get("available");

  let result = books;

  // Filtro por autor
  if (author) {
    result = result.filter(book =>
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  // Filtro por disponibilidad
  if (available) {

    if (available !== "true" && available !== "false") {
      sendJson(response, 400, {
        error: "INVALID_FILTER",
        message: "El parámetro available solo acepta true o false"
      });

      return;
    }

    result = result.filter(
      book => book.available === (available === "true")
    );
  }

  sendJson(response, 200, {
    data: result,
    total: result.length,
  });

  return;
}
// GET /api/books/:bookId
if (method === "GET" && pathname.startsWith("/api/books/")) {

  const idString = pathname.split("/")[3];
  const bookId = Number(idString);

  // Validar que el ID sea un entero positivo
  if (
    !Number.isInteger(bookId) ||
    bookId <= 0
  ) {
    sendJson(response, 400, {
      error: "INVALID_BOOK_ID",
      message: "El identificador del libro es inválido"
    });

    return;
  }

  // Buscar el libro
  const book = books.find(b => b.id === bookId);

  // Si no existe
  if (!book) {
    sendJson(response, 404, {
      error: "BOOK_NOT_FOUND",
      message: "No existe un libro con el identificador solicitado"
    });

    return;
  }

  // Si existe
  sendJson(response, 200, {
    data: book
  });

  return;
}
// POST /api/books
if (method === "POST" && pathname === "/api/books") {

  const body = await readJsonBody(request) as Partial<Book>;

  // Validaciones
  if (!body.title || body.title.trim() === "") {
    sendJson(response, 400, {
      error: "INVALID_TITLE",
      message: "El título es obligatorio"
    });
    return;
  }

  if (!body.author || body.author.trim() === "") {
    sendJson(response, 400, {
      error: "INVALID_AUTHOR",
      message: "El autor es obligatorio"
    });
    return;
  }

  const currentYear = new Date().getFullYear();

  if (
    typeof body.publicationYear !== "number" ||
    body.publicationYear < 1450 ||
    body.publicationYear > currentYear
  ) {
    sendJson(response, 400, {
      error: "INVALID_PUBLICATION_YEAR",
      message: "El año de publicación es inválido"
    });
    return;
  }

  if (typeof body.available !== "boolean") {
    sendJson(response, 400, {
      error: "INVALID_AVAILABLE",
      message: "El campo available debe ser true o false"
    });
    return;
  }

  // Generar ID automáticamente
  const newId =
    books.length > 0
      ? Math.max(...books.map(book => book.id)) + 1
      : 1;

  const newBook: Book = {
    id: newId,
    title: body.title,
    author: body.author,
    publicationYear: body.publicationYear,
    available: body.available
  };

  books.push(newBook);

  sendJson(response, 201, {
    message: "Libro creado correctamente",
    data: newBook
  });

  return;
}
// PATCH /api/books/:bookId
if (method === "PATCH" && pathname.startsWith("/api/books/")) {

  const idString = pathname.split("/")[3];
  const bookId = Number(idString);

  if (!Number.isInteger(bookId) || bookId <= 0) {
    sendJson(response, 400, {
      error: "INVALID_BOOK_ID",
      message: "El identificador es inválido"
    });
    return;
  }

  const book = books.find(b => b.id === bookId);

  if (!book) {
    sendJson(response, 404, {
      error: "BOOK_NOT_FOUND",
      message: "Libro no encontrado"
    });
    return;
  }

  const body = await readJsonBody(request) as Partial<Book>;

  // No permitir cambiar el id
  if ("id" in body) {
    sendJson(response, 400, {
      error: "INVALID_UPDATE",
      message: "No se permite modificar el id"
    });
    return;
  }

  // Validar title
  if (body.title !== undefined) {
    if (body.title.trim() === "") {
      sendJson(response, 400, {
        error: "INVALID_TITLE",
        message: "El título no puede estar vacío"
      });
      return;
    }

    book.title = body.title;
  }

  // Validar author
  if (body.author !== undefined) {
    if (body.author.trim() === "") {
      sendJson(response, 400, {
        error: "INVALID_AUTHOR",
        message: "El autor no puede estar vacío"
      });
      return;
    }

    book.author = body.author;
  }

  // Validar publicationYear
  if (body.publicationYear !== undefined) {

    const currentYear = new Date().getFullYear();

    if (
      body.publicationYear < 1450 ||
      body.publicationYear > currentYear
    ) {
      sendJson(response, 400, {
        error: "INVALID_PUBLICATION_YEAR",
        message: "Año inválido"
      });
      return;
    }

    book.publicationYear = body.publicationYear;
  }

  // Validar available
  if (body.available !== undefined) {

    if (typeof body.available !== "boolean") {
      sendJson(response, 400, {
        error: "INVALID_AVAILABLE",
        message: "available debe ser boolean"
      });
      return;
    }

    book.available = body.available;
  }

  sendJson(response, 200, {
    message: "Libro actualizado correctamente",
    data: book
  });

  return;
}
// DELETE /api/books/:bookId
if (method === "DELETE" && pathname.startsWith("/api/books/")) {

  const idString = pathname.split("/")[3];
  const bookId = Number(idString);

  if (!Number.isInteger(bookId) || bookId <= 0) {
    sendJson(response, 400, {
      error: "INVALID_BOOK_ID",
      message: "El identificador del libro es inválido"
    });
    return;
  }

  const index = books.findIndex(book => book.id === bookId);

  if (index === -1) {
    sendJson(response, 404, {
      error: "BOOK_NOT_FOUND",
      message: "Libro no encontrado"
    });
    return;
  }

  books.splice(index, 1);

  response.writeHead(204);
  response.end();

  return;
}
sendJson(response, 404, {
  error: "ROUTE_NOT_FOUND",
  message: "La ruta solicitada no existe",
  method,
  path: pathname,
});


  } catch (error: unknown) {

    if (error instanceof SyntaxError) {
      sendJson(response, 400, {
        error: "INVALID_JSON",
        message: "El body contiene un JSON inválido",
      });

      return;
    }

    console.error("Error inesperado:", error);

    sendJson(response, 500, {
      error: "INTERNAL_SERVER_ERROR",
      message: "Ocurrió un error interno",
    });
  }
});

server.listen(PORT, () => {
  console.log(`Servidor disponible en http://localhost:${PORT}`);
});