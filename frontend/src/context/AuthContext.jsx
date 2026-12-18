import React, { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api";
const C = createContext();
export const useAuth = () => useContext(C);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    authApi
      .me()
      .then((r) => setUser(r.data.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);
  const login = async (data) => {
    const r = await authApi.login(data);
    setUser(r.data.data);
  };
  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };
  return (
    <C.Provider value={{ user, loading, login, logout }}>{children}</C.Provider>
  );
}
