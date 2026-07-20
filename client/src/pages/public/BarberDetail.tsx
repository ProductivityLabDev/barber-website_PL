import { Link, useParams } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { useBarbers } from "@/hooks/use-barber-shop";
import { Button } from "@/components/ui/button";
import { galleryItems, reviewsMock } from "@/data/mock";
import { Skeleton } from "@/components/ui/skeleton";
import { Star } from "lucide-react";

export default function BarberDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: barbers, isLoading } = useBarbers();
  const barber = barbers?.find((b) => String(b.id) === id);

  if (isLoading) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-7xl px-4 py-16"><Skeleton className="h-96 rounded-3xl" /></div>
      </PublicLayout>
    );
  }

  if (!barber) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-display text-4xl font-semibold">Barber not found</h1>
          <Button asChild className="mt-6 rounded-full"><Link href="/barbers">Back</Link></Button>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[360px_1fr] md:px-6">
        <div>
          <img src={barber.photo} alt={barber.name} className="aspect-[3/4] w-full rounded-3xl object-cover" />
          <Button asChild size="lg" className="mt-6 w-full rounded-full">
            <Link href={`/book?barber=${barber.id}`}>Book {barber.name.split(" ")[0]}</Link>
          </Button>
        </div>
        <div>
          <h1 className="font-display text-5xl font-semibold">{barber.name}</h1>
          <p className="mt-2 text-primary">{barber.specialty}</p>
          <div className="mt-2 flex items-center gap-1 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
            <span className="ml-2 text-sm text-muted-foreground">4.9 · 128 reviews</span>
          </div>
          <p className="mt-6 text-muted-foreground">{barber.bio}</p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {["Fades", "Beard design", "English", "Spanish"].map((t) => (
              <span key={t} className="rounded-full bg-muted px-3 py-1">{t}</span>
            ))}
          </div>

          <h2 className="mt-12 font-display text-3xl font-semibold">Portfolio</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
            {galleryItems.slice(0, 6).map((g) => (
              <img key={g.id} src={g.src} alt={g.label} className="aspect-square rounded-2xl object-cover" />
            ))}
          </div>

          <h2 className="mt-12 font-display text-3xl font-semibold">Reviews</h2>
          <div className="mt-4 space-y-3">
            {reviewsMock.map((r) => (
              <div key={r.id} className="rounded-2xl border border-border bg-card p-4">
                <p className="text-sm font-medium">{r.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
