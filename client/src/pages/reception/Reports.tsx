import { PageHeader, StatCard } from "@/components/shared/PageChrome";

export default function ReceptionReports() {
  return (
    <div>
      <PageHeader title="Reports" description="Daily snapshot for the floor." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Tickets" value="46" />
        <StatCard label="Avg wait" value="11m" />
        <StatCard label="No-shows" value="2" />
      </div>
    </div>
  );
}
