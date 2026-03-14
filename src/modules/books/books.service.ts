import * as booksRepo from "./books.repository";
import { CreateBookDTO, UpdateBookDTO, SearchBooksDTO } from "./books.schema";

export const createBook = async (data: CreateBookDTO) => {
  return booksRepo.create(data);
};

export const getBooks = async () => {
  return booksRepo.findAll();
};

export const getBook = async (id: number) => {
  return booksRepo.findById(id);
};

export const updateBook = async (id: number, data: UpdateBookDTO) => {
  return booksRepo.update(id, data);
};

export const deleteBook = async (id: number) => {
  return booksRepo.remove(id);
};

export const searchBooks = async (query: SearchBooksDTO) => {
  return booksRepo.search(query.q, query.by);
};
