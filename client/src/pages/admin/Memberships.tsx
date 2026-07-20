import { PageHeader } from "@/components/shared/PageChrome";
import { memberships } from "@/data/mock";
import { formatPrice } from "@/lib/format";

export default function AdminMemberships() {
  return (
    <div>
      <PageHeader title="Memberships" description="Plans, renewals, auto-billing." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {memberships.map((m) => (
          <div key={m.id} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-display text-2xl font-semibold">{m.name}</h3>
            <p className="mt-2 font-semibold">{formatPrice(m.price)}/mo</p>
            <p className="mt-2 text-sm text-muted-foreground">{120 + m.price / 100} active members</p>
          </div>
        ))}
      </div>
    </div>
  );
}
