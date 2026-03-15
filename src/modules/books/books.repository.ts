import { pool } from "../../config/db";
import { CreateBookDTO, UpdateBookDTO } from "./books.schema";

export const create = async (data: CreateBookDTO) => {
  const result = await pool.query(
    `INSERT INTO books (title, author, isbn, quantity, available_quantity, shelf_location)
     VALUES ($1, $2, $3, $4, $4, $5)
     RETURNING *`,
    [data.title, data.author, data.isbn, data.quantity, data.shelf_location],
  );

  return result.rows[0];
};

export const findAll = async () => {
  const result = await pool.query(`SELECT * FROM books ORDER BY id ASC`);
  return result.rows;
};

export const findById = async (id: number) => {
  const result = await pool.query(
    `SELECT * FROM books WHERE id = $1`,
    [id],
  );

  return result.rows[0];
};

export const update = async (id: number, data: UpdateBookDTO) => {
  const fields = Object.keys(data);

  if (!fields.length) {
    return findById(id);
  }

  const setClause = fields
    .map((field, i) => `${field} = $${i + 1}`)
    .join(", ");

  const values = Object.values(data);

  const result = await pool.query(
    `UPDATE books
     SET ${setClause}
     WHERE id = $${fields.length + 1}
     RETURNING *`,
    [...values, id],
  );

  return result.rows[0];
};

export const remove = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM books WHERE id = $1 RETURNING *`,
    [id],
  );

  return result.rows[0];
};

export const search = async (q: string, by: "title" | "author" | "isbn" = "title") => {
  const result = await pool.query(
    `SELECT * FROM books
     WHERE ${by} ILIKE $1
     ORDER BY id DESC`,
    [`%${q}%`],
  );

  return result.rows;
};