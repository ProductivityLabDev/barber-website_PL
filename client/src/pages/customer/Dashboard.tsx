import { Link } from "wouter";
import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { customerAppointments, queueMock } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";

export default function CustomerDashboard() {
  const upcoming = customerAppointments.filter((a) => a.status === "upcoming");

  return (
    <div>
      <PageHeader
        title="Customer dashboard"
        description="Appointments, membership, and wallet at a glance."
        action={
          <Button asChild className="rounded-full">
            <Link href="/book">Book now</Link>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Upcoming" value={String(upcoming.length)} hint="Next chair reserved" />
        <StatCard label="Loyalty" value="1,240" hint="pts · Gold tier" />
        <StatCard label="Wallet" value="$48" hint="Available balance" />
        <StatCard label="Queue" value={queueMock[1]?.token ?? "—"} hint={`~${queueMock[1]?.wait ?? 0} min`} />
      </div>

      <h2 className="mt-10 font-display text-2xl font-semibold">Upcoming appointments</h2>
      <div className="mt-4 space-y-3">
        {upcoming.map((a) => (
          <div key={a.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">{a.service}</p>
              <p className="text-sm text-muted-foreground">{formatDate(a.date)} · {a.time} · {a.barber}</p>
            </div>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/app/appointments">Manage</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
