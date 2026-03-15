import * as repo from "./borrowings.repository";
import { CheckoutDTO, ReturnDTO } from "./borrowings.schema";

export const checkoutBook = async (data: CheckoutDTO) => {
  return repo.checkoutBook(data);
};

export const returnBook = async (data: ReturnDTO) => {
  return repo.returnBook(data.borrowing_id);
};

export const getBorrowedBooksByBorrower = async (borrowerId: number) => {
  return repo.getBorrowedBooksByBorrower(borrowerId);
};

export const getOverdueBorrowings = async () => {
  return repo.getOverdueBorrowings();
};

export const getBorrowingsByPeriod = async (from: string, to: string) => {
  return repo.getBorrowingsByPeriod(from, to);
};