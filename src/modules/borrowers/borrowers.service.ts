import * as borrowersRepo from "./borrowers.repository";
import { CreateBorrowerDTO, UpdateBorrowerDTO } from "./borrowers.schema";

export const createBorrower = async (data: CreateBorrowerDTO) => {
  return borrowersRepo.create(data);
};

export const getBorrowers = async () => {
  return borrowersRepo.findAll();
};

export const getBorrower = async (id: number) => {
  return borrowersRepo.findById(id);
};

export const updateBorrower = async (id: number, data: UpdateBorrowerDTO) => {
  return borrowersRepo.update(id, data);
};

export const deleteBorrower = async (id: number) => {
  return borrowersRepo.remove(id);
};
