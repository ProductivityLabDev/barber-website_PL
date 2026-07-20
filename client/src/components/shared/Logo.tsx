import { Link } from "wouter";
import { cn } from "@/lib/utils";

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-baseline gap-1.5 group", className)}>
      <span
        className={cn(
          "font-display text-3xl font-semibold tracking-tight transition-smooth group-hover:opacity-90",
          light ? "text-white" : "text-secondary dark:text-foreground",
        )}
      >
        Barbar
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-primary mb-1" />
    </Link>
  );
}
