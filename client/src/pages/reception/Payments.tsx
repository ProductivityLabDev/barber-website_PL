import { PageHeader } from "@/components/shared/PageChrome";

const payments = [
  { id: "P-901", method: "Card", amount: "$45", client: "Noah" },
  { id: "P-902", method: "Cash", amount: "$28", client: "Chris" },
  { id: "P-903", method: "Wallet", amount: "$68", client: "Omar" },
];

export default function ReceptionPayments() {
  return (
    <div>
      <PageHeader title="Payments" description="Day takings and refunds." />
      <div className="space-y-3">
        {payments.map((p) => (
          <div key={p.id} className="flex justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-medium">{p.id} · {p.client}</p>
              <p className="text-sm text-muted-foreground">{p.method}</p>
            </div>
            <p className="font-semibold">{p.amount}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
