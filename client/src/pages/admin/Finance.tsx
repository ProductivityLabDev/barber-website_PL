import { PageHeader, StatCard } from "@/components/shared/PageChrome";

export default function AdminFinance() {
  return (
    <div>
      <PageHeader title="Finance" description="Revenue, taxes, commissions, refunds." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Gross revenue" value="$128k" hint="MTD" />
        <StatCard label="Net profit" value="$41k" />
        <StatCard label="Tax owed" value="$8.2k" />
        <StatCard label="Commissions" value="$18k" />
      </div>
      <div className="mt-8 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
        Stripe / PayPal gateways: configure under Settings → Integrations (coming soon for live keys).
      </div>
    </div>
  );
}
