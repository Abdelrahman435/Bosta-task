import { OpenAPIV3 } from "openapi-types";

export const swaggerDefinition: OpenAPIV3.Document = {
  openapi: "3.0.0",
  info: {
    title: "Library Management API",
    version: "1.0.0",
    description: "REST API for managing books, borrowers and borrowings",
  },
  servers: [
    { url: "http://localhost:3000", description: "Local" },
    { url: "http://localhost:4000", description: "Docker/production" },
  ],
  components: {
    securitySchemes: {
      basicAuth: {
        type: "http",
        scheme: "basic",
      },
    },
    schemas: {
      Book: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          title: { type: "string", example: "1984" },
          author: { type: "string", example: "George Orwell" },
          category: { type: "string", example: "Dystopian" },
          quantity: { type: "integer", example: 3 },
          available_quantity: { type: "integer", example: 2 },
          isbn: { type: "string", example: "9780143128540" },
          created_at: { type: "string", format: "date-time" },
          updated_at: { type: "string", format: "date-time" },
        },
      },
      Borrower: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          name: { type: "string", example: "Jane Doe" },
          email: { type: "string", example: "jane@example.com" },
          membership_date: { type: "string", format: "date" },
          created_at: { type: "string", format: "date-time" },
          updated_at: { type: "string", format: "date-time" },
        },
      },
      Borrowing: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          borrower_id: { type: "integer", example: 1 },
          book_id: { type: "integer", example: 1 },
          checkout_date: { type: "string", format: "date-time" },
          due_date: { type: "string", format: "date-time" },
          returned_date: {
            type: "string",
            format: "date-time",
            nullable: true,
          },
        },
      },
      BookCreate: {
        type: "object",
        required: ["title", "author", "category", "quantity"],
        properties: {
          title: { type: "string" },
          author: { type: "string" },
          category: { type: "string" },
          quantity: { type: "integer" },
        },
      },
      BookUpdate: {
        type: "object",
        properties: {
          title: { type: "string" },
          author: { type: "string" },
          category: { type: "string" },
          quantity: { type: "integer" },
          isbn: { type: "string" },
        },
      },
      BorrowerCreate: {
        type: "object",
        required: ["name", "email"],
        properties: {
          name: { type: "string" },
          email: { type: "string" },
          membership_date: { type: "string", format: "date" },
        },
      },
      BorrowerUpdate: {
        type: "object",
        properties: {
          name: { type: "string" },
          email: { type: "string" },
          membership_date: { type: "string", format: "date" },
        },
      },
      CheckoutRequest: {
        type: "object",
        required: ["borrower_id", "book_id"],
        properties: {
          borrower_id: { type: "integer" },
          book_id: { type: "integer" },
          due_date: { type: "string", format: "date-time" },
        },
      },
      ReturnRequest: {
        type: "object",
        required: ["borrowing_id"],
        properties: {
          borrowing_id: { type: "integer" },
        },
      },
    },
  },
  security: [{ basicAuth: [] }],
  paths: {
    "/api/books": {
      get: {
        summary: "List all books",
        security: [{ basicAuth: [] }],
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Book" },
                },
              },
            },
          },
        },
      },
      post: {
        summary: "Create a book",
        security: [{ basicAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BookCreate" },
            },
          },
        },
        responses: {
          "201": {
            description: "Created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Book" },
              },
            },
          },
        },
      },
    },
    "/api/books/search": {
      get: {
        summary: "Search books",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "q",
            in: "query",
            required: true,
            schema: { type: "string" },
            description: "Search keyword",
          },
        ],
        responses: { "200": { description: "OK" } },
      },
    },
    "/api/books/{id}": {
      get: {
        summary: "Get book by ID",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Book" },
              },
            },
          },
          "404": { description: "Not Found" },
        },
      },
      patch: {
        summary: "Update book by ID",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BookUpdate" },
            },
          },
        },
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Book" },
              },
            },
          },
          "404": { description: "Not Found" },
        },
      },
      delete: {
        summary: "Delete book by ID",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "204": { description: "No Content" },
          "404": { description: "Not Found" },
        },
      },
    },
    "/api/borrowers": {
      get: {
        summary: "List borrowers",
        security: [{ basicAuth: [] }],
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Borrower" },
                },
              },
            },
          },
        },
      },
      post: {
        summary: "Create borrower",
        security: [{ basicAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BorrowerCreate" },
            },
          },
        },
        responses: {
          "201": {
            description: "Created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Borrower" },
              },
            },
          },
        },
      },
    },
    "/api/borrowers/{id}": {
      get: {
        summary: "Get borrower by ID",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Borrower" },
              },
            },
          },
          "404": { description: "Not Found" },
        },
      },
      patch: {
        summary: "Update borrower by ID",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BorrowerUpdate" },
            },
          },
        },
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Borrower" },
              },
            },
          },
          "404": { description: "Not Found" },
        },
      },
      delete: {
        summary: "Delete borrower by ID",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "204": { description: "No Content" },
          "404": { description: "Not Found" },
        },
      },
    },
    "/api/borrowings/checkout": {
      post: {
        summary: "Checkout a book",
        security: [{ basicAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CheckoutRequest" },
            },
          },
        },
        responses: {
          "201": {
            description: "Created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Borrowing" },
              },
            },
          },
          "400": { description: "Bad Request" },
          "404": { description: "Not Found" },
          "409": { description: "Conflict" },
        },
      },
    },
    "/api/borrowings/return": {
      post: {
        summary: "Return borrowed book",
        security: [{ basicAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ReturnRequest" },
            },
          },
        },
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Borrowing" },
              },
            },
          },
          "400": { description: "Bad Request" },
          "404": { description: "Not Found" },
          "409": { description: "Conflict" },
        },
      },
    },
    "/api/borrowings/borrower/{borrowerId}": {
      get: {
        summary: "Get borrower active borrowings",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "borrowerId",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Borrowing" },
                },
              },
            },
          },
          "404": { description: "Not Found" },
        },
      },
    },
    "/api/borrowings/overdue": {
      get: {
        summary: "List overdue borrowings",
        security: [{ basicAuth: [] }],
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Borrowing" },
                },
              },
            },
          },
        },
      },
    },
    "/api/borrowings/overdue/export": {
      get: {
        summary: "Export overdue borrowings CSV",
        security: [{ basicAuth: [] }],
        responses: { "200": { description: "CSV file" } },
      },
    },
    "/api/borrowings/period": {
      get: {
        summary: "Borrowings in period",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "from",
            in: "query",
            required: false,
            schema: { type: "string", format: "date-time" },
          },
          {
            name: "to",
            in: "query",
            required: false,
            schema: { type: "string", format: "date-time" },
          },
        ],
        responses: {
          "200": {
            description: "OK",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Borrowing" },
                },
              },
            },
          },
        },
      },
    },
    "/api/borrowings/period/export": {
      get: {
        summary: "Export borrowings in period CSV",
        security: [{ basicAuth: [] }],
        parameters: [
          {
            name: "from",
            in: "query",
            required: false,
            schema: { type: "string", format: "date-time" },
          },
          {
            name: "to",
            in: "query",
            required: false,
            schema: { type: "string", format: "date-time" },
          },
        ],
        responses: { "200": { description: "CSV file" } },
      },
    },
  },
};
