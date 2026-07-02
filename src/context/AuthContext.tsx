"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { apiFetch, setSession, clearSession, getToken, USER_KEY } from "@/lib/api";

interface AuthUser {
  id?: string | number;
  userName?: string;
  fullName?: string;
  email?: string;
  role?: string;
  [key: string]: unknown;
}

interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
  user?: AuthUser;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (userName: string, passWord: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Khôi phục phiên từ localStorage khi tải lại trang
    const token = getToken();
    if (token) {
      const raw = typeof window !== "undefined" ? localStorage.getItem(USER_KEY) : null;
      if (raw) {
        try {
          setUser(JSON.parse(raw));
        } catch {
          setUser({});
        }
      } else {
        setUser({});
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (userName: string, passWord: string) => {
    const res = await apiFetch<LoginResponse>("/auth/login-admin", {
      method: "POST",
      body: { userName, passWord },
      auth: false,
    });
    if (!res?.accessToken) {
      throw new Error("Đăng nhập thất bại: không nhận được token");
    }
    setSession(res.accessToken, res.refreshToken, res.user);
    setUser(res.user || {});
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    if (typeof window !== "undefined") window.location.href = "/signin";
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth phải dùng bên trong <AuthProvider>");
  return ctx;
}
