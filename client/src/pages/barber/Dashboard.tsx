import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { customerAppointments } from "@/data/mock";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function BarberDashboard() {
  return (
    <div>
      <PageHeader title="Barber dashboard" description="Today's chair and performance." />
      <div className="mb-6 flex items-center justify-between rounded-2xl border border-border bg-card p-4">
        <Label htmlFor="avail">Available for bookings</Label>
        <Switch id="avail" defaultChecked />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Today" value="8" hint="bookings" />
        <StatCard label="Revenue" value="$640" hint="today" />
        <StatCard label="Tips" value="$92" />
        <StatCard label="Rating" value="4.9" />
      </div>
      <h2 className="mt-10 font-display text-2xl font-semibold">Next up</h2>
      <div className="mt-4 space-y-3">
        {customerAppointments.filter((a) => a.status === "upcoming").map((a) => (
          <div key={a.id} className="rounded-2xl border border-border bg-card p-4">
            <p className="font-medium">{a.time} · {a.service}</p>
            <p className="text-sm text-muted-foreground">{a.branch}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
