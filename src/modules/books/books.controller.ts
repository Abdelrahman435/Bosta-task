import { Request, Response } from "express";
import * as booksService from "./books.service";

export const createBook = async (req: Request, res: Response) => {
  const book = await booksService.createBook(req.body);
  res.status(201).json(book);
};

export const getBooks = async (req: Request, res: Response) => {
  const books = await booksService.getBooks();
  res.json(books);
};

export const getBookById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const book = await booksService.getBook(id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
};

export const updateBook = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const book = await booksService.getBook(id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  const updated = await booksService.updateBook(id, req.body);
  res.json(updated);
};

export const deleteBook = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const book = await booksService.deleteBook(id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json({ message: "Book deleted" });
};

export const searchBooks = async (req: Request, res: Response) => {
  const q = req.query.q as string;
  const by = req.query.by as "title" | "author" | "isbn" | undefined;

  if (!q) {
    return res
      .status(400)
      .json({ message: "Search query parameter q is required" });
  }

  const results = await booksService.searchBooks({ q, by });
  res.json(results);
};
