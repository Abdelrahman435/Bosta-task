import { Request, Response } from "express";
import * as borrowingsService from "./borrowings.service";
import { parse } from "json2csv";

// Borrowings controller maps HTTP requests to service calls.
// It validates inputs at middleware, then returns JSON/CSV responses.

export const checkoutBook = async (req: Request, res: Response) => {
  const borrowing = await borrowingsService.checkoutBook(req.body);
  res.status(201).json(borrowing);
};

export const returnBook = async (req: Request, res: Response) => {
  const returned = await borrowingsService.returnBook(req.body);
  res.json(returned);
};

export const getBorrowedBooksByBorrower = async (
  req: Request,
  res: Response,
) => {
  const borrowerId = Number(req.params.borrowerId);
  const books = await borrowingsService.getBorrowedBooksByBorrower(borrowerId);
  res.json(books);
};

export const getOverdueBorrowings = async (_: Request, res: Response) => {
  const rows = await borrowingsService.getOverdueBorrowings();
  res.json(rows);
};

export const getOverdueBorrowingsCsv = async (_: Request, res: Response) => {
  const rows = await borrowingsService.getOverdueBorrowings();
  const csv = parse(rows);
  res.header("Content-Type", "text/csv");
  res.attachment("overdue_borrowings.csv");
  res.send(csv);
};

export const getBorrowingsByPeriod = async (req: Request, res: Response) => {
  const from =
    (req.query.from as string) ||
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const to = (req.query.to as string) || new Date().toISOString();
  const rows = await borrowingsService.getBorrowingsByPeriod(from, to);
  res.json(rows);
};

export const getBorrowingsByPeriodCsv = async (req: Request, res: Response) => {
  const from =
    (req.query.from as string) ||
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const to = (req.query.to as string) || new Date().toISOString();
  const rows = await borrowingsService.getBorrowingsByPeriod(from, to);
  const csv = parse(rows);
  res.header("Content-Type", "text/csv");
  res.attachment("borrowings_last_30_days.csv");
  res.send(csv);
};
