import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
export const requireAuth = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) throw new AppError("Authentication required", 401);
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (e) {
    next(
      new AppError(
        e.name === "TokenExpiredError"
          ? "Session expired. Please log in again."
          : "Invalid authentication token",
        401,
      ),
    );
  }
};
