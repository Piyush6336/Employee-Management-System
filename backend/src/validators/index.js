import { body, param, query } from "express-validator";
export const loginRules = [
  body("email").isEmail().withMessage("A valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];
export const employeeRules = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").trim().notEmpty().withMessage("Phone is required"),
  body("department_id").isInt().withMessage("Valid department is required"),
  body("designation").trim().notEmpty().withMessage("Designation is required"),
  body("joining_date")
    .isISO8601()
    .withMessage("Valid joining date is required"),
  body("salary").isFloat({ min: 0 }).withMessage("Salary must be non-negative"),
  body("status")
    .isIn(["Active", "Inactive"])
    .withMessage("Status must be Active or Inactive"),
];
export const departmentRules = [
  body("department_name")
    .trim()
    .notEmpty()
    .withMessage("Department name is required"),
];
export const idRule = [param("id").isInt().withMessage("Invalid ID")];
export const normalizeEmployeeListQuery = (req, res, next) => {
  ["departmentId", "status", "search"].forEach((field) => {
    if (typeof req.query[field] === "string" && !req.query[field].trim()) {
      delete req.query[field];
    }
  });
  next();
};
export const listRules = [
  query("page").optional().isInt({ min: 1 }).withMessage("Invalid page"),
  query("limit")
    .optional()
    .isIn(["5", "10", "20"])
    .withMessage("Limit must be 5, 10 or 20"),
  query("departmentId")
    .optional({ values: "falsy" })
    .isInt({ min: 1 })
    .withMessage("Invalid department ID"),
  query("status")
    .optional({ values: "falsy" })
    .isIn(["Active", "Inactive"])
    .withMessage("Invalid employment status"),
  query("search").optional({ values: "falsy" }).trim().isLength({ max: 100 }),
  query("sortOrder")
    .optional()
    .isIn(["asc", "desc"])
    .withMessage("Invalid sort order"),
];
