import { Request, Response } from "express";
import * as service from "./borrowers.service";
import { asyncHandler } from "../../utils/asyncHandler";

export const createBorrower = asyncHandler(async (req: Request, res: Response) => {
  const borrower = await service.createBorrower(req.body);
  res.status(201).json(borrower);
});

export const getBorrowers = asyncHandler(async (_req: Request, res: Response) => {
  const borrowers = await service.getBorrowers();
  res.json(borrowers);
});

export const getBorrowerById = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const borrower = await service.getBorrower(id);
  res.json(borrower);
});

export const updateBorrower = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const updated = await service.updateBorrower(id, req.body);
  res.json(updated);
});

export const deleteBorrower = asyncHandler(async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await service.deleteBorrower(id);
  res.json({ message: "Borrower deleted" });
});