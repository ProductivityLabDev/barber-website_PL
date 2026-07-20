import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";

export default function AdminReports() {
  return (
    <div>
      <PageHeader
        title="Reports"
        description="Export CSV, PDF, Excel."
        action={<Button variant="outline" className="rounded-full">Export CSV</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Appointments" value="206" hint="this week" />
        <StatCard label="Retail sales" value="$4.1k" />
        <StatCard label="Payroll" value="$12.8k" />
        <StatCard label="Expenses" value="$2.4k" />
      </div>
    </div>
  );
}
