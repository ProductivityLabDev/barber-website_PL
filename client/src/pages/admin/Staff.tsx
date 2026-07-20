import { PageHeader } from "@/components/shared/PageChrome";
import { staffList } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminStaff() {
  return (
    <div>
      <PageHeader title="Staff" description="Receptionists, managers, payroll links." action={<Button className="rounded-full">Invite staff</Button>} />
      <div className="space-y-3">
        {staffList.map((s) => (
          <div key={s.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-medium">{s.name}</p>
              <p className="text-sm text-muted-foreground">{s.role} · {s.branch}</p>
            </div>
            <Badge variant={s.status === "active" ? "default" : "secondary"}>{s.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
