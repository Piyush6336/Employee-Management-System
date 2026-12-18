import React, { useEffect, useState } from "react";
import { dashboardApi } from "../api";
import { Loading, Badge } from "../components/UI";
import { Users, UserCheck, UserX, Building2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
const cards = [
  ["totalEmployees", "Total Employees", Users],
  ["activeEmployees", "Active Employees", UserCheck],
  ["inactiveEmployees", "Inactive Employees", UserX],
  ["totalDepartments", "Total Departments", Building2],
];
export default function Dashboard() {
  const [data, setData] = useState();
  useEffect(() => {
    dashboardApi.stats().then((r) => setData(r.data.data));
  }, []);
  if (!data) return <Loading />;
  const pie = [
    { name: "Active", value: data.activeEmployees },
    { name: "Inactive", value: data.inactiveEmployees },
  ];
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([key, label, Icon]) => (
          <div className="card" key={key}>
            <Icon className="mb-3 text-blue-600" />
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold">{data[key]}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 font-semibold">Employees by department</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={data.departmentStats}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="employees" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h2 className="mb-4 font-semibold">Employment status</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pie}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {pie.map((_, i) => (
                    <Cell key={i} fill={i ? "#94a3b8" : "#10b981"} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="card mt-6">
        <h2 className="mb-4 font-semibold">Recently added employees</h2>
        {data.recentEmployees.map((e) => (
          <div className="flex justify-between border-t py-3" key={e.id}>
            <span>
              {e.name}
              <small className="ml-2 text-slate-500">
                {e.designation} · {e.department_name}
              </small>
            </span>
            <Badge status={e.status} />
          </div>
        ))}
      </div>
    </>
  );
}
