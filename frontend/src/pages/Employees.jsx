import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { employeeApi, departmentApi } from "../api";
import { Badge, Empty, Loading, Pagination } from "../components/UI";
import ConfirmDialog from "../components/ConfirmDialog";
import toast from "react-hot-toast";
import { Plus, Search, Eye, Pencil, Trash2 } from "lucide-react";
const init = {
  page: 1,
  limit: 10,
  search: "",
  departmentId: "",
  status: "",
  sortOrder: "desc",
};
export default function Employees() {
  const [params] = useSearchParams();
  const [q, setQ] = useState({
      ...init,
      departmentId: params.get("departmentId") || "",
    }),
    [data, setData] = useState(),
    [departments, setDepartments] = useState([]),
    [del, setDel] = useState(null),
    go = useNavigate();
  const load = useCallback(() => {
    setData(null);
    employeeApi
      .list(q)
      .then((r) => setData(r.data))
      .catch((e) =>
        toast.error(e.response?.data?.message || "Could not load employees"),
      );
  }, [q]);
  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);
  useEffect(() => {
    departmentApi.list().then((r) => setDepartments(r.data.data));
  }, []);
  const change = (key, value) => setQ((x) => ({ ...x, [key]: value, page: 1 }));
  const remove = async () => {
    try {
      await employeeApi.remove(del);
      toast.success("Employee deleted");
      setDel(null);
      load();
    } catch (e) {
      toast.error(e.response?.data?.message || "Delete failed");
    }
  };
  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Employees</h1>
        <Link className="btn" to="/employees/add">
          <Plus size={18} />
          Add Employee
        </Link>
      </div>
      <div className="card mb-4 grid gap-3 md:grid-cols-5">
        <div className="relative md:col-span-2">
          <Search
            className="absolute left-3 top-2.5 text-slate-400"
            size={18}
          />
          <input
            className="pl-9"
            placeholder="Search by name"
            value={q.search}
            onChange={(e) => change("search", e.target.value)}
          />
        </div>
        <select
          value={q.departmentId}
          onChange={(e) => change("departmentId", e.target.value)}
        >
          <option value="">All departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.department_name}
            </option>
          ))}
        </select>
        <select
          value={q.status}
          onChange={(e) => change("status", e.target.value)}
        >
          <option value="">All statuses</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <select
          value={q.sortOrder}
          onChange={(e) => change("sortOrder", e.target.value)}
        >
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
        <select
          value={q.limit}
          onChange={(e) => change("limit", +e.target.value)}
        >
          <option value="5">5 per page</option>
          <option value="10">10 per page</option>
          <option value="20">20 per page</option>
        </select>
        <button className="btn-secondary" onClick={() => setQ(init)}>
          Reset filters
        </button>
      </div>
      {!data ? (
        <Loading />
      ) : data.data.length === 0 ? (
        <Empty text="No employees match your filters." />
      ) : (
        <div className="card overflow-x-auto">
          <p className="mb-3 text-sm text-slate-500">
            {data.pagination.total} matching employees
          </p>
          <table className="w-full text-left text-sm">
            <thead className="border-b text-slate-500">
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Status</th>
                <th>Joined</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((e) => (
                <tr className="border-b" key={e.id}>
                  <td className="py-3">
                    <b>{e.name}</b>
                    <br />
                    {e.email}
                  </td>
                  <td>{e.department_name}</td>
                  <td>{e.designation}</td>
                  <td>
                    <Badge status={e.status} />
                  </td>
                  <td>{e.joining_date?.slice(0, 10)}</td>
                  <td className="flex gap-1 py-3">
                    <button onClick={() => go(`/employees/${e.id}`)}>
                      <Eye size={17} />
                    </button>
                    <button onClick={() => go(`/employees/${e.id}/edit`)}>
                      <Pencil size={17} />
                    </button>
                    <button
                      className="text-red-600"
                      onClick={() => setDel(e.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination
            meta={data.pagination}
            onChange={(p) => setQ((x) => ({ ...x, page: p }))}
          />
        </div>
      )}
      <ConfirmDialog
        open={!!del}
        onClose={() => setDel(null)}
        onConfirm={remove}
        title="Delete employee?"
      />
    </>
  );
}
