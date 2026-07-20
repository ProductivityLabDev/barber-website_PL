import { PageHeader } from "@/components/shared/PageChrome";
import { useBarbers } from "@/hooks/use-barber-shop";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminBarbers() {
  const { data: barbers, isLoading } = useBarbers();
  return (
    <div>
      <PageHeader title="Barbers" description="Schedules, commission, performance." action={<Button className="rounded-full">Add barber</Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)
          : barbers?.map((b) => (
              <div key={b.id} className="flex gap-4 rounded-2xl border border-border bg-card p-4">
                <img src={b.photo} alt="" className="h-16 w-16 rounded-full object-cover" />
                <div>
                  <p className="font-medium">{b.name}</p>
                  <p className="text-sm text-muted-foreground">{b.specialty}</p>
                  <p className="mt-1 text-xs text-primary">Commission 45%</p>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
