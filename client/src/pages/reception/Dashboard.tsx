import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { queueMock, customerAppointments } from "@/data/mock";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function ReceptionDashboard() {
  return (
    <div>
      <PageHeader
        title="Reception"
        description="Queue, walk-ins, and check-ins."
        action={<Button asChild className="rounded-full"><Link href="/reception/queue">Open queue</Link></Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Waiting" value={String(queueMock.filter((q) => q.status === "waiting").length)} />
        <StatCard label="Serving" value="1" />
        <StatCard label="Appointments" value={String(customerAppointments.length)} />
        <StatCard label="Walk-ins today" value="7" />
      </div>
    </div>
  );
}
