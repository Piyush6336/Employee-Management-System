import React, { useEffect, useState } from "react";
import { departmentApi } from "../api";
import { Empty, Loading } from "../components/UI";
import ConfirmDialog from "../components/ConfirmDialog";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
export default function Departments() {
  const [rows, setRows] = useState(),
    [form, setForm] = useState({ department_name: "", description: "" }),
    [editing, setEditing] = useState(null),
    [del, setDel] = useState(null);
  const load = () => departmentApi.list().then((r) => setRows(r.data.data));
  useEffect(load, []);
  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) await departmentApi.update(editing, form);
      else await departmentApi.create(form);
      toast.success("Department saved");
      setForm({ department_name: "", description: "" });
      setEditing(null);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Unable to save department");
    }
  };
  const edit = (d) => {
    setEditing(d.id);
    setForm({
      department_name: d.department_name,
      description: d.description || "",
    });
  };
  const remove = async () => {
    try {
      await departmentApi.remove(del);
      toast.success("Department deleted");
      setDel(null);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Unable to delete department");
    }
  };
  return (
    <>
      <h1 className="mb-5 text-2xl font-bold">Departments</h1>
      <form className="card mb-5 grid gap-3 md:grid-cols-3" onSubmit={submit}>
        <input
          required
          placeholder="Department name"
          value={form.department_name}
          onChange={(e) =>
            setForm({ ...form, department_name: e.target.value })
          }
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="flex gap-2">
          <button className="btn">
            {editing ? "Update" : "Add"} Department
          </button>
          {editing && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setEditing(null);
                setForm({ department_name: "", description: "" });
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      {!rows ? (
        <Loading />
      ) : rows.length === 0 ? (
        <Empty />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-slate-500">
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Employees</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.id} className="border-b">
                  <td className="py-3 font-medium">{d.department_name}</td>
                  <td>{d.description || "—"}</td>
                  <td>
                    <Link
                      className="text-blue-600"
                      to={`/employees?departmentId=${d.id}`}
                    >
                      {d.employee_count}
                    </Link>
                  </td>
                  <td className="space-x-2">
                    <button className="text-blue-600" onClick={() => edit(d)}>
                      Edit
                    </button>
                    <button
                      className="text-red-600"
                      onClick={() => setDel(d.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmDialog
        open={!!del}
        onClose={() => setDel(null)}
        onConfirm={remove}
        title="Delete department?"
        text="Departments with employees cannot be deleted."
      />
    </>
  );
}
