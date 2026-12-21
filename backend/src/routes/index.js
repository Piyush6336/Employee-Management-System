import { Router } from "express";
import * as auth from "../controllers/authController.js";
import * as emp from "../controllers/employeeController.js";
import * as dept from "../controllers/departmentController.js";
import * as dash from "../controllers/dashboardController.js";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  loginRules,
  employeeRules,
  departmentRules,
  idRule,
  listRules,
  normalizeEmployeeListQuery,
} from "../validators/index.js";
const r = Router();
r.get("/health", (req, res) => res.status(200).json({ success: true, message: "OK" }));
r.post("/auth/login", loginRules, validate, auth.login);
r.post("/auth/logout", auth.logout);
r.get("/auth/me", requireAuth, auth.me);
r.use("/dashboard", requireAuth);
r.use("/employees", requireAuth);
r.use("/departments", requireAuth);
r.get("/dashboard/stats", dash.stats);
r.get("/employees", normalizeEmployeeListQuery, listRules, validate, emp.list);
r.post("/employees", employeeRules, validate, emp.create);
r.get("/employees/:id", idRule, validate, emp.get);
r.put("/employees/:id", idRule, employeeRules, validate, emp.update);
r.delete("/employees/:id", idRule, validate, emp.remove);
r.get("/departments", dept.list);
r.post("/departments", departmentRules, validate, dept.create);
r.put("/departments/:id", idRule, departmentRules, validate, dept.update);
r.delete("/departments/:id", idRule, validate, dept.remove);
export default r;
