export const notFound = (req, res) =>
  res.status(404).json({ success: false, message: "Route not found" });
export const errorHandler = (err, req, res, next) => {
  console.error(err.message);
  if (err.code === "23505") {
    const messages = {
      employees_email_key: "Employee email already exists",
      departments_department_name_key: "Department name already exists",
      users_email_key: "User email already exists",
    };
    return res.status(409).json({
      success: false,
      message: messages[err.constraint] || "A record with that value already exists",
    });
  }
  if (err.code === "23503")
    return res
      .status(409)
      .json({
        success: false,
        message: "Cannot delete this department while employees are assigned",
      });
  res
    .status(err.status || 500)
    .json({
      success: false,
      message: err.status ? err.message : "An internal server error occurred",
    });
};
