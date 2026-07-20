import { PageHeader } from "@/components/shared/PageChrome";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const customers = [
  { name: "Noah Parker", email: "noah@barbar.app", tag: "Gold", visits: 12 },
  { name: "Chris Lee", email: "chris@email.com", tag: "Silver", visits: 5 },
  { name: "Omar Hassan", email: "omar@email.com", tag: "VIP", visits: 20 },
  { name: "Sam Torres", email: "sam@email.com", tag: "—", visits: 2 },
];

export default function AdminCustomers() {
  return (
    <div>
      <PageHeader
        title="Customers"
        description="CRM database, tags, and segments."
        action={<Button className="rounded-full">Add customer</Button>}
      />
      <Input className="mb-4 max-w-sm rounded-xl" placeholder="Search customers..." />
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium hidden sm:table-cell">Email</th>
              <th className="p-3 font-medium">Segment</th>
              <th className="p-3 font-medium">Visits</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.email} className="border-t border-border">
                <td className="p-3 font-medium">{c.name}</td>
                <td className="p-3 text-muted-foreground hidden sm:table-cell">{c.email}</td>
                <td className="p-3"><Badge variant="secondary">{c.tag}</Badge></td>
                <td className="p-3">{c.visits}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
