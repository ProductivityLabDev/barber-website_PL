import { PageHeader } from "@/components/shared/PageChrome";
import { reviewsMock } from "@/data/mock";
import { Button } from "@/components/ui/button";

export default function BarberReviews() {
  return (
    <div>
      <PageHeader title="Reviews" description="Reply to clients and moderate flags." />
      <div className="space-y-3">
        {reviewsMock.map((r) => (
          <div key={r.id} className="rounded-2xl border border-border bg-card p-4">
            <p className="font-medium">{r.name} · {r.rating}/5</p>
            <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
            <Button size="sm" variant="outline" className="mt-3 rounded-full">Reply</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
