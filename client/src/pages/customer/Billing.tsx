import { PageHeader } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";

const invoices = [
  { id: "INV-1042", date: "Jul 2, 2026", amount: "$45.00", status: "Paid" },
  { id: "INV-1018", date: "Jun 15, 2026", amount: "$68.00", status: "Paid" },
  { id: "INV-0991", date: "May 28, 2026", amount: "$99.00", status: "Paid" },
];

export default function CustomerBilling() {
  return (
    <div>
      <PageHeader title="Billing & invoices" description="Membership charges and visit receipts." />
      <div className="mb-6 rounded-2xl border border-border bg-card p-5">
        <p className="text-sm text-muted-foreground">Saved payment</p>
        <p className="mt-1 font-medium">Visa ···· 4242</p>
        <Button variant="outline" size="sm" className="mt-3 rounded-full">Update card</Button>
      </div>
      <div className="space-y-3">
        {invoices.map((inv) => (
          <div key={inv.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-medium">{inv.id}</p>
              <p className="text-sm text-muted-foreground">{inv.date}</p>
            </div>
            <div className="text-right">
              <p className="font-medium">{inv.amount}</p>
              <p className="text-xs text-muted-foreground">{inv.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
