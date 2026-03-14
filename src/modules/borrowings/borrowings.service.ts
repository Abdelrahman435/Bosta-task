import * as borrowingsRepo from "./borrowings.repository";
import { CheckoutDTO, ReturnDTO } from "./borrowings.schema";

// Borrowings service coordinates borrow/return operations and reporting.
// It wraps repository functions but also contains business rules if needed.

export const checkoutBook = async (data: CheckoutDTO) => {
  return borrowingsRepo.checkoutBook(data);
};

export const returnBook = async (data: ReturnDTO) => {
  return borrowingsRepo.returnBook(data.borrowing_id);
};

export const getBorrowedBooksByBorrower = async (borrowerId: number) => {
  return borrowingsRepo.getBorrowedBooksByBorrower(borrowerId);
};

export const getOverdueBorrowings = async () => {
  return borrowingsRepo.getOverdueBorrowings();
};

export const getBorrowingsByPeriod = async (from: string, to: string) => {
  return borrowingsRepo.getBorrowingsByPeriod(from, to);
};
