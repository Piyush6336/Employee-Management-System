import * as repo from "../repositories/dashboardRepository.js";
export const stats = async (req, res, next) => {
  try {
    res.json({ success: true, data: await repo.stats() });
  } catch (e) {
    next(e);
  }
};
