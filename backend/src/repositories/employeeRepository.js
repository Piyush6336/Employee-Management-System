import { pool } from "../config/db.js";
const select = `SELECT e.*, d.department_name FROM employees e JOIN departments d ON d.id=e.department_id`;
export const list = async ({
  page = 1,
  limit = 10,
  search = "",
  departmentId,
  status,
  sortOrder = "desc",
}) => {
  let where = [],
    v = [];
  const normalizedSearch = typeof search === "string" ? search.trim() : "";
  if (normalizedSearch) {
    v.push("%" + normalizedSearch + "%");
    where.push(`e.name ILIKE $${v.length}`);
  }
  if (departmentId) {
    v.push(departmentId);
    where.push(`e.department_id=$${v.length}`);
  }
  if (status) {
    v.push(status);
    where.push(`e.status=$${v.length}`);
  }
  const clause = where.length ? " WHERE " + where.join(" AND ") : "";
  const count = await pool.query(
    `SELECT COUNT(*) FROM employees e${clause}`,
    v,
  );
  v.push(limit, (page - 1) * limit);
  const data = await pool.query(
    `${select}${clause} ORDER BY e.joining_date ${sortOrder === "asc" ? "ASC" : "DESC"}, e.id DESC LIMIT $${v.length - 1} OFFSET $${v.length}`,
    v,
  );
  return { data: data.rows, total: +count.rows[0].count };
};
export const get = async (id) =>
  (await pool.query(`${select} WHERE e.id=$1`, [id])).rows[0];
export const create = async (x) =>
  (
    await pool.query(
      "INSERT INTO employees (name,email,phone,department_id,designation,joining_date,salary,status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id",
      [
        x.name,
        x.email,
        x.phone,
        x.department_id,
        x.designation,
        x.joining_date,
        x.salary,
        x.status,
      ],
    )
  ).rows[0];
export const update = async (id, x) =>
  (
    await pool.query(
      "UPDATE employees SET name=$1,email=$2,phone=$3,department_id=$4,designation=$5,joining_date=$6,salary=$7,status=$8 WHERE id=$9 RETURNING id",
      [
        x.name,
        x.email,
        x.phone,
        x.department_id,
        x.designation,
        x.joining_date,
        x.salary,
        x.status,
        id,
      ],
    )
  ).rows[0];
export const remove = async (id) =>
  pool.query("DELETE FROM employees WHERE id=$1", [id]);
