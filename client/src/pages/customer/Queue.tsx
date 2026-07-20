import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { queueMock } from "@/data/mock";
import { Badge } from "@/components/ui/badge";

export default function CustomerQueue() {
  return (
    <div>
      <PageHeader title="Queue status" description="Live wait times and your token." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Your token" value="A13" hint="Estimated 12 min" />
        <StatCard label="Now serving" value={queueMock[0].token} />
        <StatCard label="In line" value={String(queueMock.filter((q) => q.status !== "serving").length)} />
      </div>
      <div className="mt-8 space-y-3">
        {queueMock.map((q) => (
          <div key={q.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-medium">{q.token} · {q.name}</p>
              <p className="text-sm text-muted-foreground">{q.service}</p>
            </div>
            <div className="text-right">
              <Badge>{q.status}</Badge>
              <p className="mt-1 text-xs text-muted-foreground">~{q.wait} min</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
