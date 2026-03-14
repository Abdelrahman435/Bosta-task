import { Request, Response } from "express";
import * as borrowerService from "./borrowers.service";

export const createBorrower = async (req: Request, res: Response) => {
  const borrower = await borrowerService.createBorrower(req.body);
  res.status(201).json(borrower);
};

export const getBorrowers = async (req: Request, res: Response) => {
  const borrowers = await borrowerService.getBorrowers();
  res.json(borrowers);
};

export const getBorrowerById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const borrower = await borrowerService.getBorrower(id);
  if (!borrower) return res.status(404).json({ message: "Borrower not found" });
  res.json(borrower);
};

export const updateBorrower = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const existing = await borrowerService.getBorrower(id);
  if (!existing) return res.status(404).json({ message: "Borrower not found" });

  const updated = await borrowerService.updateBorrower(id, req.body);
  res.json(updated);
};

export const deleteBorrower = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const removed = await borrowerService.deleteBorrower(id);
  if (!removed) return res.status(404).json({ message: "Borrower not found" });
  res.json({ message: "Borrower deleted" });
};
