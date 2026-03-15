import { z } from "zod";

export const createBookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  isbn: z.string().min(1),
  quantity: z.coerce.number().int().positive(),
  shelf_location: z.string().min(1),
});

export const updateBookSchema = createBookSchema.partial();

export const searchBooksSchema = z.object({
  q: z.string().min(1),
  by: z.enum(["title", "author", "isbn"]).optional(),
});

export type CreateBookDTO = z.infer<typeof createBookSchema>;
export type UpdateBookDTO = z.infer<typeof updateBookSchema>;
export type SearchBooksDTO = z.infer<typeof searchBooksSchema>;
