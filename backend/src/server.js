import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { pool } from "./config/db.js";
const port = process.env.PORT || 5000;
pool
  .query("SELECT 1")
  .then(() =>
    app.listen(port, "0.0.0.0", () => console.log(`API listening on ${port}`)),
  )
  .catch((e) => {
    console.error("Database connection failed:", e.message);
    process.exit(1);
  });
