CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL, role VARCHAR(30) NOT NULL DEFAULT 'admin');
CREATE TABLE IF NOT EXISTS departments (id SERIAL PRIMARY KEY, department_name VARCHAR(120) UNIQUE NOT NULL, description TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS employees (id SERIAL PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, phone VARCHAR(30) NOT NULL, department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE RESTRICT, designation VARCHAR(120) NOT NULL, joining_date DATE NOT NULL, salary NUMERIC(12,2) NOT NULL CHECK(salary >= 0), status VARCHAR(10) NOT NULL DEFAULT 'Active' CHECK(status IN ('Active','Inactive')), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department_id);
CREATE INDEX IF NOT EXISTS idx_employees_status ON employees(status);
CREATE INDEX IF NOT EXISTS idx_employees_joining_date ON employees(joining_date DESC);
CREATE INDEX IF NOT EXISTS idx_employees_name_lower ON employees(LOWER(name));
