import { pool } from "../config/db.js";
export const stats = async () => {
  const [counts, recent, departments] = await Promise.all([
    pool.query(
      "SELECT COUNT(*)::int total, COUNT(*) FILTER (WHERE status='Active')::int active, COUNT(*) FILTER (WHERE status='Inactive')::int inactive FROM employees",
    ),
    pool.query(
      "SELECT e.id,e.name,e.designation,e.status,d.department_name FROM employees e JOIN departments d ON d.id=e.department_id ORDER BY e.created_at DESC LIMIT 5",
    ),
    pool.query(
      "SELECT d.department_name AS name, COUNT(e.id)::int AS employees FROM departments d LEFT JOIN employees e ON e.department_id=d.id GROUP BY d.id ORDER BY d.department_name",
    ),
  ]);
  return {
    totalEmployees: counts.rows[0].total,
    activeEmployees: counts.rows[0].active,
    inactiveEmployees: counts.rows[0].inactive,
    totalDepartments: departments.rowCount,
    recentEmployees: recent.rows,
    departmentStats: departments.rows,
  };
};
