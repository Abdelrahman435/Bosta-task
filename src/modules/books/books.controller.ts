import { Request, Response } from "express";
import * as booksService from "./books.service";
import { asyncHandler } from "../../utils/asyncHandler";
import { SearchBooksDTO } from "./books.schema";

export const createBook = asyncHandler(async (req: Request, res: Response) => {
  const book = await booksService.createBook(req.body);
  res.status(201).json(book);
});

export const getBooks = asyncHandler(async (_req: Request, res: Response) => {
  const books = await booksService.getBooks();
  res.json(books);
});

export const getBookById = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const book = await booksService.getBook(id);

  res.json(book);
});

export const updateBook = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const book = await booksService.updateBook(id, req.body);

  res.json(book);
});

export const deleteBook = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  await booksService.deleteBook(id);

  res.json({ message: "Book deleted" });
});

export const searchBooks = asyncHandler(async (req: Request, res: Response) => {
  const query = req.query as unknown as SearchBooksDTO;

  const books = await booksService.searchBooks(query);

  res.json(books);
});