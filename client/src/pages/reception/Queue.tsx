import { PageHeader } from "@/components/shared/PageChrome";
import { queueMock } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ReceptionQueue() {
  const { toast } = useToast();
  return (
    <div>
      <PageHeader
        title="Live queue"
        description="VIP, express, and standard lines."
        action={<Button className="rounded-full" onClick={() => toast({ title: "Token A15 generated" })}>New token</Button>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-secondary p-6 text-center text-white">
          <p className="text-xs uppercase tracking-wider text-primary">Now serving</p>
          <p className="mt-2 font-display text-5xl font-semibold">{queueMock[0].token}</p>
          <p className="mt-1 text-sm text-white/70">{queueMock[0].name}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 text-center sm:col-span-2">
          <p className="text-sm text-muted-foreground">Estimated wait for next walk-in</p>
          <p className="mt-2 font-display text-4xl font-semibold">12 min</p>
        </div>
      </div>
      <div className="space-y-3">
        {queueMock.map((q) => (
          <div key={q.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <div>
              <p className="font-medium">{q.token} · {q.name}</p>
              <p className="text-sm text-muted-foreground">{q.service}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={q.status === "priority" ? "default" : "secondary"}>{q.status}</Badge>
              <Button size="sm" variant="outline" className="rounded-full" onClick={() => toast({ title: `Calling ${q.token}` })}>Call</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
