import { Link } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { useBarbers } from "@/hooks/use-barber-shop";
import { Skeleton } from "@/components/ui/skeleton";

export default function Barbers() {
  const { data: barbers, isLoading } = useBarbers();

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Barbers" title="Meet the craft" description="Specialists with portfolios, ratings, and real calendars." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-96 rounded-2xl" />)
            : barbers?.map((b) => (
                <Link key={b.id} href={`/barbers/${b.id}`} className="overflow-hidden rounded-2xl border border-border bg-card transition-smooth hover:shadow-md">
                  <img src={b.photo} alt={b.name} className="aspect-[3/4] w-full object-cover" />
                  <div className="p-5">
                    <h3 className="font-display text-2xl font-semibold">{b.name}</h3>
                    <p className="text-sm text-primary">{b.specialty}</p>
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{b.bio}</p>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </PublicLayout>
  );
}
