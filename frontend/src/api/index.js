import client from "./client";
export const authApi = {
  login: (x) => client.post("/auth/login", x),
  logout: () => client.post("/auth/logout"),
  me: () => client.get("/auth/me"),
};
export const employeeApi = {
  list: (p) => client.get("/employees", { params: p }),
  get: (id) => client.get(`/employees/${id}`),
  create: (x) => client.post("/employees", x),
  update: (id, x) => client.put(`/employees/${id}`, x),
  remove: (id) => client.delete(`/employees/${id}`),
};
export const departmentApi = {
  list: () => client.get("/departments"),
  create: (x) => client.post("/departments", x),
  update: (id, x) => client.put(`/departments/${id}`, x),
  remove: (id) => client.delete(`/departments/${id}`),
};
export const dashboardApi = { stats: () => client.get("/dashboard/stats") };
