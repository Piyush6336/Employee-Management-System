import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import {
  AddEmployee,
  EditEmployee,
  EmployeeDetails,
} from "./pages/EmployeeEditor";
const Secure = () => (
  <ProtectedRoute>
    <AdminLayout />
  </ProtectedRoute>
);
export default function App() {
  const { user, loading } = useAuth();
  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" /> : <Login />}
      />
      <Route element={<Secure />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/add" element={<AddEmployee />} />
        <Route path="/employees/:id/edit" element={<EditEmployee />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/departments" element={<Departments />} />
      </Route>
      <Route
        path="/"
        element={
          !loading ? <Navigate to={user ? "/dashboard" : "/login"} /> : null
        }
      />
      <Route
        path="*"
        element={<div className="p-10">404 - Page not found</div>}
      />
    </Routes>
  );
}
