import { z } from "zod";

export const checkoutSchema = z.object({
  borrower_id: z.number().int().positive(),
  book_id: z.number().int().positive(),
  due_date: z.string().optional(),
});

export const returnSchema = z.object({
  borrowing_id: z.number().int().positive(),
});

export type CheckoutDTO = z.infer<typeof checkoutSchema>;
export type ReturnDTO = z.infer<typeof returnSchema>;
