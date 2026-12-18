import * as repo from "../repositories/employeeRepository.js";
import { exists } from "../repositories/departmentRepository.js";
import { AppError } from "../utils/AppError.js";
export const list = async (req, res, next) => {
  try {
    const { data, total } = await repo.list(req.query);
    const page = +(req.query.page || 1),
      limit = +(req.query.limit || 10);
    res.json({
      success: true,
      data,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (e) {
    next(e);
  }
};
export const get = async (req, res, next) => {
  try {
    const data = await repo.get(req.params.id);
    if (!data) throw new AppError("Employee not found", 404);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
};
const save =
  (fn, created = false) =>
  async (req, res, next) => {
    try {
      if (!(await exists(req.body.department_id)))
        throw new AppError("Selected department does not exist", 400);
      const row = await fn(req.params.id, req.body);
      if (!row) throw new AppError("Employee not found", 404);
      const data = await repo.get(row.id);
      res
        .status(created ? 201 : 200)
        .json({
          success: true,
          message: `Employee ${created ? "created" : "updated"} successfully`,
          data,
        });
    } catch (e) {
      next(e);
    }
  };
export const create = save((_, x) => repo.create(x), true);
export const update = save((id, x) => repo.update(id, x));
export const remove = async (req, res, next) => {
  try {
    const r = await repo.remove(req.params.id);
    if (!r.rowCount) throw new AppError("Employee not found", 404);
    res.json({ success: true, message: "Employee deleted successfully" });
  } catch (e) {
    next(e);
  }
};
