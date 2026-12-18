import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { employeeApi } from "../api";
import EmployeeForm from "../components/EmployeeForm";
import { Loading, Badge } from "../components/UI";
import toast from "react-hot-toast";
export function AddEmployee() {
  return <Editor />;
}
export function EditEmployee() {
  return <Editor edit />;
}
function Editor({ edit }) {
  const { id } = useParams(),
    [initial, setInitial] = useState(),
    [saving, setSaving] = useState(false),
    go = useNavigate();
  useEffect(() => {
    if (edit)
      employeeApi
        .get(id)
        .then((r) =>
          setInitial({
            ...r.data.data,
            joining_date: r.data.data.joining_date.slice(0, 10),
          }),
        )
        .catch(() => {
          toast.error("Employee not found");
          go("/employees");
        });
  }, [edit, id, go]);
  if (edit && !initial) return <Loading />;
  const submit = async (x) => {
    setSaving(true);
    try {
      await (edit ? employeeApi.update(id, x) : employeeApi.create(x));
      toast.success(`Employee ${edit ? "updated" : "created"} successfully`);
      go("/employees");
    } catch (e) {
      toast.error(e.response?.data?.message || "Unable to save employee");
    } finally {
      setSaving(false);
    }
  };
  return (
    <>
      <div className="mb-5 flex justify-between">
        <h1 className="text-2xl font-bold">
          {edit ? "Edit Employee" : "Add Employee"}
        </h1>
        <Link className="btn-secondary" to="/employees">
          Back
        </Link>
      </div>
      <EmployeeForm initial={initial} onSubmit={submit} saving={saving} />
    </>
  );
}
export function EmployeeDetails() {
  const { id } = useParams(),
    [e, setE] = useState(),
    go = useNavigate();
  useEffect(() => {
    employeeApi
      .get(id)
      .then((r) => setE(r.data.data))
      .catch(() => go("/employees"));
  }, [id, go]);
  if (!e) return <Loading />;
  return (
    <>
      <div className="mb-5 flex justify-between">
        <h1 className="text-2xl font-bold">Employee details</h1>
        <button className="btn" onClick={() => go(`/employees/${id}/edit`)}>
          Edit employee
        </button>
      </div>
      <div className="card grid gap-5 sm:grid-cols-2">
        {[
          ["Name", e.name],
          ["Email", e.email],
          ["Phone", e.phone],
          ["Department", e.department_name],
          ["Designation", e.designation],
          ["Joining Date", e.joining_date.slice(0, 10)],
          ["Salary", `INR ${Number(e.salary).toLocaleString()}`],
          ["Status", <Badge status={e.status} />],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-sm text-slate-500">{k}</p>
            <div className="mt-1 font-medium">{v}</div>
          </div>
        ))}
      </div>
    </>
  );
}
