import { pool } from "../../config/db";

export const create = async (data: any) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `INSERT INTO books (title, author, isbn, quantity, available_quantity, shelf_location)
       VALUES ($1, $2, $3, $4, $4, $5)
       RETURNING *`,
      [data.title, data.author, data.isbn, data.quantity, data.shelf_location],
    );
    await client.query("COMMIT");
    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const findAll = async () => {
  const result = await pool.query(`SELECT * FROM books ORDER BY id ASC`);
  return result.rows;
};

export const findById = async (id: number) => {
  const result = await pool.query(`SELECT * FROM books WHERE id = $1`, [id]);
  return result.rows[0];
};

export const update = async (id: number, data: any) => {
  const updates: string[] = [];
  const values: any[] = [];
  let idx = 1;

  for (const key of ["title", "author", "isbn", "quantity", "shelf_location"]) {
    if (data[key] !== undefined) {
      updates.push(`${key} = $${idx}`);
      values.push(data[key]);
      idx += 1;
    }
  }

  if (!updates.length) return findById(id);

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const query = `UPDATE books SET ${updates.join(", ")} WHERE id = $${idx} RETURNING *`;
    values.push(id);
    const result = await client.query(query, values);
    await client.query("COMMIT");
    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const remove = async (id: number) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `DELETE FROM books WHERE id = $1 RETURNING *`,
      [id],
    );
    await client.query("COMMIT");
    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const search = async (q: string, by?: string) => {
  const field = by === "author" || by === "isbn" ? by : "title";
  const result = await pool.query(
    `SELECT * FROM books WHERE ${field} ILIKE $1 ORDER BY id DESC`,
    [`%${q}%`],
  );
  return result.rows;
};
