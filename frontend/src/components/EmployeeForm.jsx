import React, { useEffect, useState } from "react";
import { departmentApi } from "../api";
import toast from "react-hot-toast";
const blank = {
  name: "",
  email: "",
  phone: "",
  department_id: "",
  designation: "",
  joining_date: "",
  salary: "",
  status: "Active",
};
export default function EmployeeForm({ initial, onSubmit, saving }) {
  const [form, setForm] = useState({ ...blank, ...initial }),
    [departments, setDepartments] = useState([]);
  useEffect(() => {
    departmentApi
      .list()
      .then((r) => setDepartments(r.data.data))
      .catch(() => toast.error("Could not load departments"));
  }, []);
  useEffect(() => setForm({ ...blank, ...initial }), [initial]);
  const set = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      department_id: +form.department_id,
      salary: +form.salary,
    });
  };
  return (
    <form onSubmit={submit} className="card grid gap-4 md:grid-cols-2">
      {[
        ["name", "Employee Name"],
        ["email", "Email", "email"],
        ["phone", "Phone Number"],
        ["designation", "Designation"],
        ["joining_date", "Joining Date", "date"],
        ["salary", "Salary", "number"],
      ].map(([n, l, t]) => (
        <label key={n} className="label">
          {l}
          <input
            required
            name={n}
            type={t || "text"}
            value={form[n]}
            onChange={set}
            min={n === "salary" ? 0 : undefined}
          />
        </label>
      ))}
      <label className="label">
        Department
        <select
          required
          name="department_id"
          value={form.department_id}
          onChange={set}
        >
          <option value="">Select department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.department_name}
            </option>
          ))}
        </select>
      </label>
      <label className="label">
        Status
        <select name="status" value={form.status} onChange={set}>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </label>
      <div className="md:col-span-2">
        <button disabled={saving} className="btn">
          {saving ? "Saving..." : "Save Employee"}
        </button>
      </div>
    </form>
  );
}
