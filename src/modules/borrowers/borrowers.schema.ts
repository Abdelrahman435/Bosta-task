import { z } from "zod";

export const createBorrowerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export const updateBorrowerSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
});

export type CreateBorrowerDTO = z.infer<typeof createBorrowerSchema>;
export type UpdateBorrowerDTO = z.infer<typeof updateBorrowerSchema>;
