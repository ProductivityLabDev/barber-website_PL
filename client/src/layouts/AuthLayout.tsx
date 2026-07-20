import type { ReactNode } from "react";
import { Link } from "wouter";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function AuthLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-secondary">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(212,175,55,0.35), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.08), transparent 35%)",
        }}
      />
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col justify-center px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <Logo light />
          <ThemeToggle />
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/95 p-6 shadow-2xl dark:bg-card/95 sm:p-8">
          <h1 className="font-display text-3xl font-semibold tracking-tight">{title}</h1>
          {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
          <div className="mt-6">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm text-white/60">
          <Link href="/" className="hover:text-primary transition-smooth">
            Back to Barbar
          </Link>
        </p>
      </div>
    </div>
  );
}
