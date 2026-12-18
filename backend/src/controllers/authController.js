import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";
import { AppError } from "../utils/AppError.js";
const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 86400000,
};
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = (
      await pool.query("SELECT * FROM users WHERE email=$1", [
        email.toLowerCase(),
      ])
    ).rows[0];
    if (!user || !(await bcrypt.compare(password, user.password)))
      throw new AppError("Invalid email or password", 401);
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" },
    );
    res
      .cookie("token", token, options)
      .json({
        success: true,
        message: "Login successful",
        data: { id: user.id, name: user.name, email: user.email },
      });
  } catch (e) {
    next(e);
  }
};
export const logout = (req, res) =>
  res
    .clearCookie("token", {
      httpOnly: true,
      secure: options.secure,
      sameSite: options.sameSite,
    })
    .json({ success: true, message: "Logged out successfully" });
export const me = (req, res) => res.json({ success: true, data: req.user });
