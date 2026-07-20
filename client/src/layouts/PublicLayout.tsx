import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME } from "@/lib/roles";

const links = [
  { href: "/services", label: "Services" },
  { href: "/barbers", label: "Barbers" },
  { href: "/memberships", label: "Memberships" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function PublicLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 glass">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <Logo />
          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm font-medium transition-smooth hover:text-primary",
                  location === l.href ? "text-primary" : "text-muted-foreground",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isAuthenticated && user ? (
              <Button asChild className="hidden rounded-full sm:inline-flex">
                <Link href={ROLE_HOME[user.role]}>Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" className="hidden rounded-full sm:inline-flex">
                  <Link href="/auth/login">Sign in</Link>
                </Button>
                <Button asChild className="rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Link href="/book">Book now</Link>
                </Button>
              </>
            )}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {open ? (
          <div className="border-t border-border px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium">
                  {l.label}
                </Link>
              ))}
              <Link href="/about" onClick={() => setOpen(false)} className="text-sm font-medium">
                About
              </Link>
              <Link href="/auth/login" onClick={() => setOpen(false)} className="text-sm font-medium">
                Sign in
              </Link>
            </div>
          </div>
        ) : null}
      </header>
      <main>{children}</main>
      <footer className="mt-24 border-t border-border bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
          <div className="md:col-span-1">
            <Logo light />
            <p className="mt-3 text-sm text-white/70">
              Premium cuts, calm lounges, and effortless booking.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Explore</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-white/75">
              <Link href="/services">Services</Link>
              <Link href="/barbers">Barbers</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/memberships">Memberships</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Company</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-white/75">
              <Link href="/about">About</Link>
              <Link href="/careers">Careers</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/faq">FAQ</Link>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Stay sharp</p>
            <p className="mt-3 text-sm text-white/70">Weekly grooming notes. No spam.</p>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <input
                type="email"
                required
                placeholder="Email"
                className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm outline-none placeholder:text-white/40 focus:border-primary"
              />
              <Button type="submit" className="rounded-full shrink-0">
                Join
              </Button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50 md:px-6">
          © {new Date().getFullYear()} Barbar · <Link href="/privacy">Privacy</Link> ·{" "}
          <Link href="/terms">Terms</Link>
        </div>
      </footer>
    </div>
  );
}
