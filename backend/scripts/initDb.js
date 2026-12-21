import dotenv from "dotenv";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "../src/config/db.js";
import { seedDatabase } from "./seed.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.join(__dirname, "../database/schema.sql");

try {
  const schema = await readFile(schemaPath, "utf8");
  await pool.query(schema);
  await seedDatabase();
  console.log("Database initialization complete");
} catch (error) {
  console.error("Database initialization failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
