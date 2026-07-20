import { PageHeader } from "@/components/shared/PageChrome";

const customers = [
  { name: "Noah Parker", note: "Prefers mid fade, matte clay", visits: 12 },
  { name: "Chris Lee", note: "Beard sensitive — soft oils", visits: 5 },
  { name: "Omar Hassan", note: "VIP — private suite", visits: 20 },
];

export default function BarberCustomers() {
  return (
    <div>
      <PageHeader title="Customers" description="Notes from previous visits." />
      <div className="space-y-3">
        {customers.map((c) => (
          <div key={c.name} className="rounded-2xl border border-border bg-card p-4">
            <div className="flex justify-between">
              <p className="font-medium">{c.name}</p>
              <span className="text-xs text-muted-foreground">{c.visits} visits</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{c.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
