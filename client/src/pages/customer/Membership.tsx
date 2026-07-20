import { PageHeader } from "@/components/shared/PageChrome";
import { memberships } from "@/data/mock";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CustomerMembership() {
  const current = memberships[1];
  return (
    <div>
      <PageHeader title="Membership" description="Your Gold plan and usage." />
      <div className="rounded-3xl border border-primary bg-card p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{current.name} member</p>
        <p className="mt-2 font-display text-4xl font-semibold">{formatPrice(current.price)}/mo</p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          {current.benefits.map((b) => <li key={b}>✓ {b}</li>)}
        </ul>
        <div className="mt-6 flex gap-2">
          <Button className="rounded-full">Renew</Button>
          <Button asChild variant="outline" className="rounded-full"><Link href="/memberships">Upgrade</Link></Button>
        </div>
      </div>
      <h3 className="mt-8 font-display text-xl font-semibold">Usage this month</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {[
          ["Free fade", "1 / 1 used"],
          ["Discounted visits", "3"],
          ["Next billing", "Aug 1"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">{l}</p>
            <p className="mt-1 font-medium">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
