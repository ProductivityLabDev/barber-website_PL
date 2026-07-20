import { PageHeader } from "@/components/shared/PageChrome";
import { customerAppointments } from "@/data/mock";
import { formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ReceptionAppointments() {
  return (
    <div>
      <PageHeader title="Appointments" description="Day board for all chairs." />
      <div className="space-y-3">
        {customerAppointments.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-medium">{a.service} · {a.barber}</p>
              <p className="text-sm text-muted-foreground">{formatDate(a.date)} · {a.time} · {a.branch}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge>{a.status}</Badge>
              <Button size="sm" variant="outline" className="rounded-full">Check in</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
