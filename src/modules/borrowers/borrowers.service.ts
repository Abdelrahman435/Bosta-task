import * as repo from "./borrowers.repository";
import { CreateBorrowerDTO, UpdateBorrowerDTO } from "./borrowers.schema";
import { NotFoundError } from "../../utils/apiError";

export const createBorrower = async (data: CreateBorrowerDTO) => {
  return repo.create(data);
};

export const getBorrowers = async () => {
  return repo.findAll();
};

export const getBorrower = async (id: number) => {
  const borrower = await repo.findById(id);
  if (!borrower) throw new NotFoundError("Borrower not found");
  return borrower;
};

export const updateBorrower = async (id: number, data: UpdateBorrowerDTO) => {
  const updated = await repo.update(id, data);
  if (!updated) throw new NotFoundError("Borrower not found");
  return updated;
};

export const deleteBorrower = async (id: number) => {
  const deleted = await repo.remove(id);
  if (!deleted) throw new NotFoundError("Borrower not found");
  return deleted;
};