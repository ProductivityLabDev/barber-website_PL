import { Link, useParams } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { useServices, useBarbers } from "@/hooks/use-barber-shop";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { reviewsMock } from "@/data/mock";
import { Skeleton } from "@/components/ui/skeleton";

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: services, isLoading } = useServices();
  const { data: barbers } = useBarbers();
  const service = services?.find((s) => String(s.id) === id);

  if (isLoading) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-7xl px-4 py-16"><Skeleton className="h-96 rounded-3xl" /></div>
      </PublicLayout>
    );
  }

  if (!service) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-display text-4xl font-semibold">Service not found</h1>
          <Button asChild className="mt-6 rounded-full"><Link href="/services">Back to services</Link></Button>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2 md:px-6">
        <img src={service.image} alt={service.name} className="aspect-[4/3] w-full rounded-3xl object-cover" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{service.category}</p>
          <h1 className="mt-2 font-display text-5xl font-semibold">{service.name}</h1>
          <p className="mt-4 text-muted-foreground">{service.description}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <span className="rounded-full bg-muted px-4 py-2">{service.duration} min</span>
            <span className="rounded-full bg-primary/15 px-4 py-2 font-semibold text-foreground">{formatPrice(service.price)}</span>
          </div>
          <Button asChild size="lg" className="mt-8 rounded-full">
            <Link href={`/book?service=${service.id}`}>Book now</Link>
          </Button>

          <h2 className="mt-12 font-display text-2xl font-semibold">Available barbers</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {barbers?.slice(0, 3).map((b) => (
              <Link key={b.id} href={`/barbers/${b.id}`} className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm">
                <img src={b.photo} alt="" className="h-8 w-8 rounded-full object-cover" />
                {b.name}
              </Link>
            ))}
          </div>

          <h2 className="mt-10 font-display text-2xl font-semibold">Reviews</h2>
          <div className="mt-4 space-y-3">
            {reviewsMock.map((r) => (
              <div key={r.id} className="rounded-2xl border border-border bg-card p-4">
                <p className="text-sm font-medium">{r.name} · {r.rating}/5</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
