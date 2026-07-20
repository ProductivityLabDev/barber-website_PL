import { Link } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { useServices } from "@/hooks/use-barber-shop";
import { memberships } from "@/data/mock";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Pricing() {
  const { data: services, isLoading } = useServices();

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Pricing" title="Transparent rates" description="Single services, bundles, and membership savings." />

        <h3 className="mb-4 font-display text-2xl font-semibold">Single services</h3>
        <div className="mb-12 overflow-hidden rounded-2xl border border-border bg-card">
          {isLoading
            ? <Skeleton className="h-40 w-full" />
            : services?.map((s) => (
                <div key={s.id} className="flex items-center justify-between border-b border-border px-5 py-4 last:border-0">
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.duration} min</p>
                  </div>
                  <p className="font-semibold">{formatPrice(s.price)}</p>
                </div>
              ))}
        </div>

        <h3 className="mb-4 font-display text-2xl font-semibold">Bundles & plans</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: "Fresh Start Bundle", price: 7900, detail: "Haircut + Beard + Wash" },
            { name: "Student discount", price: 0, detail: "15% off with valid ID" },
            { name: "Family plan", price: 18900, detail: "4 people / month credits" },
          ].map((b) => (
            <div key={b.name} className="rounded-2xl border border-border bg-card p-5">
              <h4 className="font-display text-xl font-semibold">{b.name}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{b.detail}</p>
              <p className="mt-3 font-semibold">{b.price ? formatPrice(b.price) : "Ask reception"}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild className="rounded-full"><Link href="/book">Book a service</Link></Button>
          <Button asChild variant="outline" className="rounded-full"><Link href="/memberships">See memberships ({memberships.length})</Link></Button>
        </div>
      </div>
    </PublicLayout>
  );
}
