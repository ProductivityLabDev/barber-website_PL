import { PageHeader } from "@/components/shared/PageChrome";
import { campaigns } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminMarketing() {
  return (
    <div>
      <PageHeader title="Marketing" description="Email, SMS, and push campaigns." action={<Button className="rounded-full">New campaign</Button>} />
      <div className="space-y-3">
        {campaigns.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-medium">{c.name}</p>
              <p className="text-sm text-muted-foreground">{c.channel} · reach {c.reach}</p>
            </div>
            <Badge>{c.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
