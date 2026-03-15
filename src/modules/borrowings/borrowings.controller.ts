import { Request, Response } from "express";
import * as service from "./borrowings.service";
import { asyncHandler } from "../../utils/asyncHandler";
import { parse } from "json2csv";

export const checkoutBook = asyncHandler(async (req: Request, res: Response) => {
  const borrowing = await service.checkoutBook(req.body);
  res.status(201).json(borrowing);
});

export const returnBook = asyncHandler(async (req: Request, res: Response) => {
  const returned = await service.returnBook(req.body);
  res.json(returned);
});

export const getBorrowedBooksByBorrower = asyncHandler(async (req: Request, res: Response) => {
  const borrowerId = Number(req.params.borrowerId);
  const books = await service.getBorrowedBooksByBorrower(borrowerId);
  res.json(books);
});

export const getOverdueBorrowings = asyncHandler(async (_req: Request, res: Response) => {
  const rows = await service.getOverdueBorrowings();
  res.json(rows);
});

export const getOverdueBorrowingsCsv = asyncHandler(async (_req: Request, res: Response) => {
  const rows = await service.getOverdueBorrowings();
  const csv = parse(rows);
  res.header("Content-Type", "text/csv");
  res.attachment("overdue_borrowings.csv");
  res.send(csv);
});

export const getBorrowingsByPeriod = asyncHandler(async (req: Request, res: Response) => {
  const from = (req.query.from as string) || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const to = (req.query.to as string) || new Date().toISOString();
  const rows = await service.getBorrowingsByPeriod(from, to);
  res.json(rows);
});

export const getBorrowingsByPeriodCsv = asyncHandler(async (req: Request, res: Response) => {
  const from = (req.query.from as string) || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const to = (req.query.to as string) || new Date().toISOString();
  const rows = await service.getBorrowingsByPeriod(from, to);
  const csv = parse(rows);
  res.header("Content-Type", "text/csv");
  res.attachment("borrowings_last_30_days.csv");
  res.send(csv);
});