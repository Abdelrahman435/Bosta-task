import * as booksRepo from "./books.repository";
import {
  CreateBookDTO,
  UpdateBookDTO,
  SearchBooksDTO,
} from "./books.schema";
import { NotFoundError } from "../../utils/apiError";

export const createBook = async (data: CreateBookDTO) => {
  return booksRepo.create(data);
};

export const getBooks = async () => {
  return booksRepo.findAll();
};

export const getBook = async (id: number) => {
  const book = await booksRepo.findById(id);

  if (!book) {
    throw new NotFoundError("Book not found");
  }

  return book;
};

export const updateBook = async (id: number, data: UpdateBookDTO) => {
  const book = await booksRepo.update(id, data);

  if (!book) {
    throw new NotFoundError("Book not found");
  }

  return book;
};

export const deleteBook = async (id: number) => {
  const book = await booksRepo.remove(id);

  if (!book) {
    throw new NotFoundError("Book not found");
  }

  return book;
};

export const searchBooks = async ({ q, by }: SearchBooksDTO) => {
  return booksRepo.search(q, by);
};