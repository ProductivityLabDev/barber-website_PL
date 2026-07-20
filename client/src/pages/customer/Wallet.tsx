import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CustomerWallet() {
  return (
    <div>
      <PageHeader title="Wallet" description="Pay faster at checkout." />
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Balance" value="$48.00" />
        <StatCard label="Gift cards" value="1" hint="BARBAR-GIFT-882" />
      </div>
      <div className="mt-8 max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
        <h3 className="font-medium">Top up</h3>
        <Input className="rounded-xl" placeholder="Amount" defaultValue="25" />
        <Button className="rounded-full">Add funds</Button>
      </div>
    </div>
  );
}
