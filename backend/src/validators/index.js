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
export const listRules = [
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isIn(["5", "10", "20"]),
  query("departmentId").optional().isInt(),
  query("status").optional().isIn(["Active", "Inactive"]),
  query("sortOrder").optional().isIn(["asc", "desc"]),
];
