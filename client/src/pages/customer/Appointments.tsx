import { Link } from "wouter";
import { PageHeader, EmptyState } from "@/components/shared/PageChrome";
import { customerAppointments } from "@/data/mock";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CustomerAppointments() {
  return (
    <div>
      <PageHeader
        title="My appointments"
        description="Reschedule, cancel, or book again."
        action={<Button asChild className="rounded-full"><Link href="/book">New booking</Link></Button>}
      />
      {customerAppointments.length === 0 ? (
        <EmptyState title="No appointments" description="Book your first Barbar visit." actionLabel="Book" href="/book" />
      ) : (
        <div className="space-y-3">
          {customerAppointments.map((a) => (
            <div key={a.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{a.service}</p>
                  <p className="text-sm text-muted-foreground">{formatDate(a.date)} · {a.time}</p>
                  <p className="text-sm text-muted-foreground">{a.barber} · {a.branch}</p>
                </div>
                <Badge variant={a.status === "upcoming" ? "default" : "secondary"}>{a.status}</Badge>
              </div>
              {a.status === "upcoming" ? (
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" className="rounded-full">Reschedule</Button>
                  <Button size="sm" variant="ghost" className="rounded-full">Cancel</Button>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
