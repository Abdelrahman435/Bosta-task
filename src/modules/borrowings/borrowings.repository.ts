import { pool } from "../../config/db";
import { ApiError, ConflictError, NotFoundError } from "../../utils/apiError";
import { CheckoutDTO } from "./borrowings.schema";

export const checkoutBook = async (data: CheckoutDTO) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const bookRes = await client.query(
      `SELECT * FROM books WHERE id = $1 FOR UPDATE`,
      [data.book_id]
    );
    const book = bookRes.rows[0];
    if (!book) throw new NotFoundError("Book not found");
    if (book.available_quantity <= 0)
      throw new ConflictError("Book is not available");

    const existingRes = await client.query(
      `SELECT 1 FROM borrowings WHERE borrower_id = $1 AND book_id = $2 AND returned_date IS NULL`,
      [data.borrower_id, data.book_id]
    );
    if (existingRes.rows.length > 0)
      throw new ConflictError("Borrower already has this book checked out");

    const borrowingRes = await client.query(
      `INSERT INTO borrowings (borrower_id, book_id, checkout_date, due_date)
       VALUES ($1, $2, NOW(), $3)
       RETURNING *`,
      [
        data.borrower_id,
        data.book_id,
        data.due_date ? new Date(data.due_date) : new Date(Date.now() + 1000 * 60 * 60 * 24 * 14),
      ]
    );

    await client.query(
      `UPDATE books SET available_quantity = available_quantity - 1 WHERE id = $1`,
      [data.book_id]
    );

    await client.query("COMMIT");
    return borrowingRes.rows[0];
  } catch (error: any) {
    await client.query("ROLLBACK");
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Database error", error.message);
  } finally {
    client.release();
  }
};

export const returnBook = async (borrowingId: number) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const borrowingRes = await client.query(
      `SELECT * FROM borrowings WHERE id = $1 FOR UPDATE`,
      [borrowingId]
    );
    const borrowing = borrowingRes.rows[0];
    if (!borrowing) throw new NotFoundError("Borrowing record not found");
    if (borrowing.returned_date)
      throw new ConflictError("Book already returned");

    await client.query(
      `UPDATE borrowings SET returned_date = NOW() WHERE id = $1`,
      [borrowingId]
    );

    await client.query(
      `UPDATE books SET available_quantity = available_quantity + 1 WHERE id = $1`,
      [borrowing.book_id]
    );

    await client.query("COMMIT");

    const result = await client.query(
      `SELECT * FROM borrowings WHERE id = $1`,
      [borrowingId]
    );
    return result.rows[0];
  } catch (error: any) {
    await client.query("ROLLBACK");
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, "Database error", error.message);
  } finally {
    client.release();
  }
};

export const getBorrowedBooksByBorrower = async (borrowerId: number) => {
  const result = await pool.query(
    `SELECT b.*, br.name as borrower_name, bo.title, bo.author, bo.isbn
     FROM borrowings b
     JOIN borrowers br ON br.id = b.borrower_id
     JOIN books bo ON bo.id = b.book_id
     WHERE b.borrower_id = $1 AND b.returned_date IS NULL
     ORDER BY b.due_date ASC`,
    [borrowerId]
  );
  return result.rows;
};

export const getOverdueBorrowings = async () => {
  const result = await pool.query(
    `SELECT b.*, br.name as borrower_name, bo.title, bo.author, bo.isbn
     FROM borrowings b
     JOIN borrowers br ON br.id = b.borrower_id
     JOIN books bo ON bo.id = b.book_id
     WHERE b.returned_date IS NULL AND b.due_date < NOW()
     ORDER BY b.due_date ASC`
  );
  return result.rows;
};

export const getBorrowingsByPeriod = async (from: string, to: string) => {
  const result = await pool.query(
    `SELECT b.*, br.name as borrower_name, bo.title, bo.author, bo.isbn
     FROM borrowings b
     JOIN borrowers br ON br.id = b.borrower_id
     JOIN books bo ON bo.id = b.book_id
     WHERE b.checkout_date BETWEEN $1 AND $2
     ORDER BY b.checkout_date DESC`,
    [new Date(from), new Date(to)]
  );
  return result.rows;
};