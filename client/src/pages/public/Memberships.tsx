import { Link } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { memberships } from "@/data/mock";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";

export default function Memberships() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Memberships" title="Stay sharp on a plan" description="Silver to VIP — cancel anytime." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {memberships.map((m) => (
            <div key={m.id} className={`flex flex-col rounded-3xl border bg-card p-6 shadow-sm ${m.popular ? "border-primary ring-2 ring-primary/20" : "border-border"}`}>
              {m.popular ? <span className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Most popular</span> : null}
              <h3 className="font-display text-3xl font-semibold">{m.name}</h3>
              <p className="mt-3 font-display text-4xl font-semibold">{formatPrice(m.price)}<span className="text-base font-sans text-muted-foreground">/{m.period}</span></p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-muted-foreground">
                {m.benefits.map((b) => <li key={b}>✓ {b}</li>)}
              </ul>
              <Button asChild className="mt-8 rounded-full">
                <Link href="/auth/register">Start {m.name}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
