import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";

export default function CustomerLoyalty() {
  return (
    <div>
      <PageHeader title="Loyalty points" description="Earn on every visit. Redeem for services." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Balance" value="1,240" hint="pts" />
        <StatCard label="Level" value="Gold" />
        <StatCard label="Referrals" value="3" hint="+$30 credit" />
      </div>
      <div className="mt-8 rounded-2xl border border-border bg-card p-5">
        <h3 className="font-medium">Redeem</h3>
        <div className="mt-4 space-y-3">
          {[
            ["Free beard trim", "800 pts"],
            ["$10 wallet credit", "500 pts"],
            ["Hot towel upgrade", "300 pts"],
          ].map(([n, p]) => (
            <div key={n} className="flex items-center justify-between">
              <span className="text-sm">{n}</span>
              <Button size="sm" variant="outline" className="rounded-full">{p}</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
