import { pool } from "../config/db.js";
export const all = async () =>
  (
    await pool.query(
      "SELECT d.*, COUNT(e.id)::int AS employee_count FROM departments d LEFT JOIN employees e ON e.department_id=d.id GROUP BY d.id ORDER BY d.department_name",
    )
  ).rows;
export const create = async (x) =>
  (
    await pool.query(
      "INSERT INTO departments (department_name,description) VALUES ($1,$2) RETURNING *",
      [x.department_name, x.description || null],
    )
  ).rows[0];
export const update = async (id, x) =>
  (
    await pool.query(
      "UPDATE departments SET department_name=$1,description=$2 WHERE id=$3 RETURNING *",
      [x.department_name, x.description || null, id],
    )
  ).rows[0];
export const remove = async (id) =>
  pool.query("DELETE FROM departments WHERE id=$1", [id]);
export const exists = async (id) =>
  (await pool.query("SELECT id FROM departments WHERE id=$1", [id])).rowCount >
  0;
