import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ROLE_HOME, type UserRole, isUserRole } from "@/lib/roles";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role?: UserRole) => Promise<AuthUser>;
  register: (name: string, email: string, password: string) => Promise<AuthUser>;
  logout: () => void;
  demoLogin: (role: UserRole) => void;
}

const STORAGE_KEY = "barbar_auth";

const AuthContext = createContext<AuthContextValue | null>(null);

const demoUsers: Record<UserRole, AuthUser> = {
  customer: {
    id: "c1",
    name: "Noah Parker",
    email: "noah@barbar.app",
    role: "customer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  barber: {
    id: "b1",
    name: "Leo Martinez",
    email: "leo@barbar.app",
    role: "barber",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  receptionist: {
    id: "r1",
    name: "Ava Chen",
    email: "ava@barbar.app",
    role: "receptionist",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  admin: {
    id: "a1",
    name: "Marcus Reed",
    email: "admin@barbar.app",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
};

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed?.role || !isUserRole(parsed.role)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(loadUser());
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      async login(email, _password, role = "customer") {
        const next = {
          ...(demoUsers[role] ?? demoUsers.customer),
          email,
          name: email.split("@")[0],
          role,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setUser(next);
        return next;
      },
      async register(name, email) {
        const next: AuthUser = {
          id: `u_${Date.now()}`,
          name,
          email,
          role: "customer",
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setUser(next);
        return next;
      },
      logout() {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
      },
      demoLogin(role) {
        const next = demoUsers[role];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setUser(next);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function useRequireRole(roles: UserRole[]) {
  const { user, isAuthenticated } = useAuth();
  const allowed = isAuthenticated && user && roles.includes(user.role);
  return { user, allowed: !!allowed, home: user ? ROLE_HOME[user.role] : "/auth/login" };
}
