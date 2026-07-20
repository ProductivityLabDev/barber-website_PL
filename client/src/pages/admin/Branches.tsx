import { PageHeader } from "@/components/shared/PageChrome";
import { branches } from "@/data/mock";

export default function AdminBranches() {
  return (
    <div>
      <PageHeader title="Branches" description="Locations, hours, analytics." />
      <div className="grid gap-4 md:grid-cols-3">
        {branches.map((b) => (
          <div key={b.id} className="overflow-hidden rounded-2xl border border-border bg-card">
            <img src={b.image} alt={b.name} className="aspect-[16/10] w-full object-cover" />
            <div className="p-4">
              <h3 className="font-display text-xl font-semibold">{b.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.address}</p>
              <p className="text-sm text-muted-foreground">{b.hours}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
