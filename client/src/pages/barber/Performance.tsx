import { PageHeader, StatCard } from "@/components/shared/PageChrome";

export default function BarberPerformance() {
  return (
    <div>
      <PageHeader title="Performance" description="Completed services and satisfaction." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Completed" value="186" hint="this month" />
        <StatCard label="Rebook rate" value="68%" />
        <StatCard label="Avg ticket" value="$52" />
        <StatCard label="Satisfaction" value="4.9" />
      </div>
    </div>
  );
}
