import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, Building2, LogOut, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
const nav = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/employees", "Employees", Users],
  ["/departments", "Departments", Building2],
];
export default function AdminLayout() {
  const { user, logout } = useAuth(),
    go = useNavigate(),
    [open, setOpen] = useState(false);
  const signout = async () => {
    await logout();
    go("/login");
  };
  return (
    <div className="min-h-screen md:flex">
      <aside
        className={`${open ? "block" : "hidden"} md:block w-64 bg-slate-900 p-4 text-white md:min-h-screen`}
      >
        <div className="mb-8 text-xl font-bold">PeopleFlow</div>
        {nav.map(([to, label, Icon]) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `mb-2 flex items-center gap-3 rounded-md px-3 py-2 ${isActive ? "bg-blue-600" : "hover:bg-slate-800"}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </aside>
      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b bg-white px-4 py-3">
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            <Menu />
          </button>
          <span className="ml-auto mr-4 text-sm">{user?.name}</span>
          <button
            onClick={signout}
            className="flex items-center gap-1 text-sm text-slate-600"
          >
            <LogOut size={16} />
            Logout
          </button>
        </header>
        <div className="mx-auto max-w-7xl p-4 md:p-7">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
