import { Link } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { useServices } from "@/hooks/use-barber-shop";
import { formatPrice } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";

export default function Services() {
  const { data: services, isLoading } = useServices();

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading
          eyebrow="Services"
          title="Everything for a sharper you"
          description="Browse categories or book a package in minutes."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-2xl" />)
            : services?.map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${s.id}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-card transition-smooth hover:shadow-md"
                >
                  <img src={s.image} alt={s.name} className="aspect-[4/3] w-full object-cover transition-smooth group-hover:scale-105" />
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-wider text-primary">{s.category}</p>
                    <div className="mt-1 flex justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold">{s.name}</h3>
                      <span className="font-semibold">{formatPrice(s.price)}</span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.description}</p>
                    <p className="mt-3 text-xs text-muted-foreground">{s.duration} minutes</p>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </PublicLayout>
  );
}
