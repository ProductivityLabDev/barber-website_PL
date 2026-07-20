export type UserRole = "customer" | "barber" | "receptionist" | "admin";

export const ROLE_HOME: Record<UserRole, string> = {
  customer: "/app",
  barber: "/barber",
  receptionist: "/reception",
  admin: "/admin",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  customer: "Customer",
  barber: "Barber",
  receptionist: "Reception",
  admin: "Admin",
};

export function isUserRole(value: string): value is UserRole {
  return value in ROLE_HOME;
}
