import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { pool } from "../src/config/db.js";
dotenv.config();
const departments = [
  ["Engineering", "Software delivery and systems"],
  ["Human Resources", "People operations"],
  ["Finance", "Financial planning and accounting"],
  ["Marketing", "Brand and growth"],
  ["Operations", "Business operations"],
];
const names = [
  "Aarav Sharma",
  "Priya Patel",
  "Rahul Verma",
  "Ananya Singh",
  "Vikram Mehta",
  "Neha Kapoor",
  "Arjun Nair",
  "Kavya Iyer",
  "Rohan Gupta",
  "Sneha Das",
  "Aditya Rao",
  "Pooja Menon",
  "Karan Shah",
  "Meera Joshi",
  "Sanjay Kumar",
  "Ishita Roy",
  "Nikhil Jain",
  "Divya Bose",
  "Manish Soni",
  "Riya Malhotra",
];
const titles = [
  "Software Engineer",
  "HR Executive",
  "Financial Analyst",
  "Marketing Specialist",
  "Operations Manager",
];
try {
  for (const d of departments)
    await pool.query(
      "INSERT INTO departments (department_name,description) VALUES ($1,$2) ON CONFLICT (department_name) DO NOTHING",
      d,
    );
  const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "Admin@123", 10);
  await pool.query(
    "INSERT INTO users (name,email,password) VALUES ($1,$2,$3) ON CONFLICT (email) DO UPDATE SET name=EXCLUDED.name,password=EXCLUDED.password",
    [
      process.env.ADMIN_NAME || "Administrator",
      process.env.ADMIN_EMAIL || "admin@example.com",
      hash,
    ],
  );
  for (let i = 0; i < names.length; i++) {
    const dept = (i % 5) + 1;
    await pool.query(
      "INSERT INTO employees (name,email,phone,department_id,designation,joining_date,salary,status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (email) DO NOTHING",
      [
        names[i],
        names[i].toLowerCase().replace(" ", "@example.").replace(/ /g, "") +
          "com",
        "98765" + String(10000 + i),
        dept,
        titles[i % 5],
        `202${i % 5}-${String((i % 12) + 1).padStart(2, "0")}-15`,
        40000 + i * 3500,
        i % 4 === 0 ? "Inactive" : "Active",
      ],
    );
  }
  console.log("Seed complete");
} catch (e) {
  console.error(e);
} finally {
  await pool.end();
}
