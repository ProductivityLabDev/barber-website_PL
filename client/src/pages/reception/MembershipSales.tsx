import { PageHeader } from "@/components/shared/PageChrome";
import { memberships } from "@/data/mock";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ReceptionMembershipSales() {
  const { toast } = useToast();
  return (
    <div>
      <PageHeader title="Membership sales" description="Sell and renew plans at the desk." />
      <div className="grid gap-4 md:grid-cols-2">
        {memberships.map((m) => (
          <div key={m.id} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-display text-2xl font-semibold">{m.name}</h3>
            <p className="mt-1 font-semibold">{formatPrice(m.price)}/mo</p>
            <Button className="mt-4 rounded-full" onClick={() => toast({ title: `${m.name} sold` })}>Sell plan</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
