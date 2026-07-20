import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { careers } from "@/data/mock";
import { Button } from "@/components/ui/button";

export default function Careers() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Careers" title="Build with Barbar" description="Craft chairs, calm lounges, ambitious product." />
        <div className="space-y-4">
          {careers.map((c) => (
            <div key={c.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold">{c.title}</h3>
                <p className="text-sm text-muted-foreground">{c.location} · {c.type}</p>
              </div>
              <Button asChild className="rounded-full"><a href="mailto:careers@barbar.app">Apply</a></Button>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
