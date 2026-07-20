import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Scissors,
  Settings,
  Bell,
  LogOut,
  Menu,
  Wallet,
  Star,
  ClipboardList,
  Package,
  BarChart3,
  Building2,
  Megaphone,
  CreditCard,
  Clock,
  MessageSquare,
  ShoppingCart,
  Shield,
  Heart,
  HelpCircle,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/lib/roles";

type NavItem = { href: string; label: string; icon: typeof LayoutDashboard };

const navByRole: Record<UserRole, NavItem[]> = {
  customer: [
    { href: "/app", label: "Dashboard", icon: LayoutDashboard },
    { href: "/app/appointments", label: "Appointments", icon: Calendar },
    { href: "/app/queue", label: "Queue", icon: Clock },
    { href: "/app/membership", label: "Membership", icon: Star },
    { href: "/app/loyalty", label: "Loyalty", icon: Heart },
    { href: "/app/wallet", label: "Wallet", icon: Wallet },
    { href: "/app/billing", label: "Billing", icon: CreditCard },
    { href: "/app/notifications", label: "Notifications", icon: Bell },
    { href: "/app/profile", label: "Profile", icon: Users },
    { href: "/app/support", label: "Support", icon: HelpCircle },
    { href: "/app/settings", label: "Settings", icon: Settings },
  ],
  barber: [
    { href: "/barber", label: "Dashboard", icon: LayoutDashboard },
    { href: "/barber/schedule", label: "Schedule", icon: ClipboardList },
    { href: "/barber/calendar", label: "Calendar", icon: Calendar },
    { href: "/barber/customers", label: "Customers", icon: Users },
    { href: "/barber/availability", label: "Availability", icon: Clock },
    { href: "/barber/earnings", label: "Earnings", icon: Wallet },
    { href: "/barber/reviews", label: "Reviews", icon: Star },
    { href: "/barber/performance", label: "Performance", icon: BarChart3 },
    { href: "/barber/notifications", label: "Notifications", icon: Bell },
    { href: "/barber/profile", label: "Profile", icon: Scissors },
    { href: "/barber/settings", label: "Settings", icon: Settings },
  ],
  receptionist: [
    { href: "/reception", label: "Dashboard", icon: LayoutDashboard },
    { href: "/reception/queue", label: "Queue", icon: Clock },
    { href: "/reception/walk-ins", label: "Walk-ins", icon: Users },
    { href: "/reception/appointments", label: "Appointments", icon: Calendar },
    { href: "/reception/check-in", label: "Check-in", icon: ClipboardList },
    { href: "/reception/pos", label: "POS", icon: ShoppingCart },
    { href: "/reception/payments", label: "Payments", icon: CreditCard },
    { href: "/reception/memberships", label: "Membership sales", icon: Star },
    { href: "/reception/reports", label: "Reports", icon: BarChart3 },
  ],
  admin: [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/admin/customers", label: "Customers", icon: Users },
    { href: "/admin/barbers", label: "Barbers", icon: Scissors },
    { href: "/admin/staff", label: "Staff", icon: Users },
    { href: "/admin/appointments", label: "Appointments", icon: Calendar },
    { href: "/admin/queue", label: "Queue", icon: Clock },
    { href: "/admin/memberships", label: "Memberships", icon: Star },
    { href: "/admin/loyalty", label: "Loyalty", icon: Heart },
    { href: "/admin/inventory", label: "Inventory", icon: Package },
    { href: "/admin/products", label: "Products", icon: ShoppingCart },
    { href: "/admin/branches", label: "Branches", icon: Building2 },
    { href: "/admin/marketing", label: "Marketing", icon: Megaphone },
    { href: "/admin/reports", label: "Reports", icon: ClipboardList },
    { href: "/admin/finance", label: "Finance", icon: Wallet },
    { href: "/admin/notifications", label: "Notifications", icon: Bell },
    { href: "/admin/roles", label: "Roles", icon: Shield },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ],
};

function SidebarNav({ role, onNavigate }: { role: UserRole; onNavigate?: () => void }) {
  const [location] = useLocation();
  const items = navByRole[role];

  return (
    <nav className="flex flex-col gap-1 p-3">
      {items.map((item) => {
        const isRoot = item.href === "/app" || item.href === "/barber" || item.href === "/reception" || item.href === "/admin";
        const isActive = isRoot ? location === item.href : location === item.href || location.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-smooth",
              isActive ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function PortalLayout({ children, role }: { children: ReactNode; role: UserRole }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border bg-card lg:block">
          <div className="flex h-16 items-center border-b border-border px-4">
            <Logo />
          </div>
          <div className="h-[calc(100vh-4rem)] overflow-y-auto">
            <SidebarNav role={role} />
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-card/90 px-4 backdrop-blur-md md:px-6">
            <div className="flex items-center gap-2">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-0">
                  <div className="flex h-16 items-center border-b px-4">
                    <Logo />
                  </div>
                  <SidebarNav role={role} onNavigate={() => setOpen(false)} />
                </SheetContent>
              </Sheet>
              <p className="text-sm text-muted-foreground">
                Welcome, <span className="font-medium text-foreground">{user?.name}</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button asChild variant="ghost" size="icon">
                <Link href={role === "customer" ? "/app/notifications" : `/${role === "receptionist" ? "reception" : role}/notifications`}>
                  <Bell className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  logout();
                  window.location.href = "/auth/login";
                }}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </header>
          <div className="p-4 md:p-6 lg:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function ProtectedRoute({
  role,
  children,
  roles,
}: {
  role?: UserRole;
  roles?: UserRole[];
  children: ReactNode;
}) {
  const { user, isAuthenticated } = useAuth();
  const allowedRoles = roles ?? (role ? [role] : []);

  if (!isAuthenticated || !user || !allowedRoles.includes(user.role)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="font-display text-3xl font-semibold">Sign in required</h1>
        <p className="text-muted-foreground">Access this portal with the correct role.</p>
        <Button asChild className="rounded-full">
          <Link href="/auth/login">Go to login</Link>
        </Button>
      </div>
    );
  }

  return <PortalLayout role={user.role}>{children}</PortalLayout>;
}
