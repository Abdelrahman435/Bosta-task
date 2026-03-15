import { pool } from "../../config/db";
import { CreateBorrowerDTO, UpdateBorrowerDTO } from "./borrowers.schema";

export const create = async (data: CreateBorrowerDTO) => {
  const result = await pool.query(
    `INSERT INTO borrowers (name, email, registered_date)
     VALUES ($1, $2, NOW())
     RETURNING *`,
    [data.name, data.email]
  );

  return result.rows[0];
};

export const findAll = async () => {
  const result = await pool.query(`SELECT * FROM borrowers ORDER BY id ASC`);
  return result.rows;
};

export const findById = async (id: number) => {
  const result = await pool.query(`SELECT * FROM borrowers WHERE id = $1`, [
    id,
  ]);
  return result.rows[0];
};

export const update = async (id: number, data: UpdateBorrowerDTO) => {
  const fields = Object.keys(data);

  if (!fields.length) return findById(id);

  const setClause = fields
    .map((field, i) => `${field} = $${i + 1}`)
    .join(", ");

  const values = Object.values(data);

  const result = await pool.query(
    `UPDATE borrowers
     SET ${setClause}
     WHERE id = $${fields.length + 1}
     RETURNING *`,
    [...values, id]
  );

  return result.rows[0];
};

export const remove = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM borrowers WHERE id = $1 RETURNING *`,
    [id]
  );
  return result.rows[0];
};