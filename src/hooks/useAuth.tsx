import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Role = "company" | "gov" | null;

interface AuthState {
  role: Role;
  username: string | null;
}

interface AuthActions {
  loginCompany: (username: string, password: string) => boolean;
  logout: () => void;
}

const LS_KEY = "cvp_auth";

const AuthContext = createContext<(AuthState & AuthActions) | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return { role: null, username: null };
    try { return JSON.parse(raw) as AuthState; } catch { return { role: null, username: null }; }
  });

  useEffect(() => localStorage.setItem(LS_KEY, JSON.stringify(state)), [state]);

  const actions: AuthActions = useMemo(() => ({
    loginCompany: (username, password) => {
      if (password !== "demo123") return false;
      setState({ role: "company", username });
      return true;
    },
    logout: () => setState({ role: null, username: null }),
  }), []);

  return <AuthContext.Provider value={{ ...state, ...actions }}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}


