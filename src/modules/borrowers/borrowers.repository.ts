import { pool } from "../../config/db";

export const create = async (data: any) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `INSERT INTO borrowers (name, email, registered_date)
        VALUES ($1, $2, NOW()) RETURNING *`,
      [data.name, data.email],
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
  const result = await pool.query(`SELECT * FROM borrowers ORDER BY id ASC`);
  return result.rows;
};

export const findById = async (id: number) => {
  const result = await pool.query(`SELECT * FROM borrowers WHERE id = $1`, [
    id,
  ]);
  return result.rows[0];
};

export const update = async (id: number, data: any) => {
  const updates: string[] = [];
  const values: any[] = [];
  let idx = 1;

  for (const key of ["name", "email"]) {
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
    const query = `UPDATE borrowers SET ${updates.join(", ")} WHERE id = $${idx} RETURNING *`;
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
      `DELETE FROM borrowers WHERE id = $1 RETURNING *`,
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
