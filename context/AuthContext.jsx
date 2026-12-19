"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";

const AuthContext = createContext(null);

const TOKEN_KEY = "caresync_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // true থাকা পর্যন্ত protected route redirect করবে না (reload-এ login টিকিয়ে রাখার জন্য)
  const [loading, setLoading] = useState(true);

  // App load হলে token দিয়ে user ফিরিয়ে আনা
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get("/api/auth/me");
        setUser(data.user);
      } catch (error) {
        // token মেয়াদোত্তীর্ণ বা ভুল হলে মুছে ফেলা
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const saveSession = (token, userData) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(userData);
  };

  const login = async (email, password) => {
    const { data } = await api.post("/api/auth/login", { email, password });
    saveSession(data.token, data.user);
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await api.post("/api/auth/register", payload);
    saveSession(data.token, data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, login, register, logout, saveSession }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};