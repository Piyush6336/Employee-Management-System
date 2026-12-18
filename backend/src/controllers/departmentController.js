import * as repo from "../repositories/departmentRepository.js";
import { AppError } from "../utils/AppError.js";
export const list = async (req, res, next) => {
  try {
    res.json({ success: true, data: await repo.all() });
  } catch (e) {
    next(e);
  }
};
const save =
  (fn, create = false) =>
  async (req, res, next) => {
    try {
      const d = await fn(req.params.id, req.body);
      if (!d) throw new AppError("Department not found", 404);
      res
        .status(create ? 201 : 200)
        .json({
          success: true,
          message: `Department ${create ? "created" : "updated"} successfully`,
          data: d,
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
    if (!r.rowCount) throw new AppError("Department not found", 404);
    res.json({ success: true, message: "Department deleted successfully" });
  } catch (e) {
    next(e);
  }
};
