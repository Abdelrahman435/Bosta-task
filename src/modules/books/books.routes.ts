import { Router } from "express";
import * as booksController from "./books.controller";
import { validate } from "../../middlewares/validate.middleware";
import {
  createBookSchema,
  updateBookSchema,
  searchBooksSchema,
} from "./books.schema";

const router = Router();

// Books endpoints
// POST / - create a book
// GET / - list all books
// GET /search - search by title/author/category
// GET /:id - get book by id
// PATCH /:id - update book fields
// DELETE /:id - delete book by id
router.post("/", validate(createBookSchema), booksController.createBook);
router.get("/", booksController.getBooks);
router.get("/search", validate(searchBooksSchema), booksController.searchBooks);
router.get("/:id", booksController.getBookById);
router.patch("/:id", validate(updateBookSchema), booksController.updateBook);
router.delete("/:id", booksController.deleteBook);

export default router;
