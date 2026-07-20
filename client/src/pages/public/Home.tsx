import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";
import { useServices, useBarbers, useTestimonials } from "@/hooks/use-barber-shop";
import { formatPrice } from "@/lib/format";
import { faqs, galleryItems, memberships } from "@/data/mock";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: services, isLoading: loadingServices } = useServices();
  const { data: barbers, isLoading: loadingBarbers } = useBarbers();
  const { data: testimonials } = useTestimonials();

  return (
    <PublicLayout>
      <section className="relative min-h-[92vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1800&q=85"
          alt="Barbar lounge"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/30" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-end px-4 pb-20 pt-32 md:px-6 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-white"
          >
            <p className="font-display text-5xl font-semibold tracking-tight text-primary md:text-7xl">Barbar</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-6xl">
              Cuts worth waiting for — without the wait.
            </h1>
            <p className="mt-4 max-w-lg text-base text-white/75 md:text-lg">
              Book elite barbers, join the live queue, and unlock gold-tier memberships.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/book">Book an appointment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-white/30 bg-white/10 px-8 text-white hover:bg-white/20">
                <Link href="/memberships">View memberships</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <SectionHeading eyebrow="Services" title="Signature grooming" description="From sharp fades to hot towel rituals." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loadingServices
            ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)
            : services?.slice(0, 6).map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                >
                  <Link href={`/services/${s.id}`} className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-smooth hover:-translate-y-1 hover:shadow-md">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={s.image} alt={s.name} className="h-full w-full object-cover transition-smooth group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-2xl font-semibold">{s.name}</h3>
                        <span className="text-sm font-semibold text-primary">{formatPrice(s.price)}</span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.description}</p>
                      <p className="mt-3 text-xs text-muted-foreground">{s.duration} min</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/services">All services <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <section className="bg-muted/50 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading eyebrow="Team" title="Popular barbers" description="Rated specialists across every Barbar branch." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loadingBarbers
              ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 rounded-2xl" />)
              : barbers?.slice(0, 3).map((b) => (
                  <Link key={b.id} href={`/barbers/${b.id}`} className="overflow-hidden rounded-2xl border border-border bg-card transition-smooth hover:shadow-md">
                    <img src={b.photo} alt={b.name} className="aspect-[3/4] w-full object-cover" />
                    <div className="p-5">
                      <h3 className="font-display text-2xl font-semibold">{b.name}</h3>
                      <p className="text-sm text-primary">{b.specialty}</p>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{b.bio}</p>
                    </div>
                  </Link>
                ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <SectionHeading eyebrow="Gallery" title="Featured haircuts" centered />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {galleryItems.map((g, i) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={cnAspect(i)}
            >
              <img src={g.src} alt={g.label} className="h-full w-full object-cover transition-smooth hover:scale-105" />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20 text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Membership"
            title="Elevate every visit"
            description="Priority booking, free services, and gold-tier perks."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {memberships.map((m) => (
              <div
                key={m.id}
                className={`rounded-2xl border p-6 ${m.popular ? "border-primary bg-white/10" : "border-white/10 bg-white/5"}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: m.color }}>
                  {m.name}
                </p>
                <p className="mt-3 font-display text-4xl font-semibold">{formatPrice(m.price)}</p>
                <p className="text-sm text-white/60">/{m.period}</p>
                <ul className="mt-4 space-y-2 text-sm text-white/75">
                  {m.benefits.map((b) => (
                    <li key={b}>· {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild className="rounded-full">
              <Link href="/memberships">Compare plans</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <SectionHeading eyebrow="Love notes" title="What clients say" centered />
        <div className="grid gap-6 md:grid-cols-3">
          {(testimonials ?? []).slice(0, 3).map((t) => (
            <blockquote key={t.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-3 flex gap-1 text-primary">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">“{t.content}”</p>
              <footer className="mt-4 text-sm font-medium">{t.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 text-center sm:grid-cols-3 md:px-6">
          {[
            ["12k+", "Happy clients"],
            ["4.9", "Average rating"],
            ["3", "City branches"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-5xl font-semibold text-primary">{n}</p>
              <p className="mt-1 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 md:px-6">
        <SectionHeading eyebrow="FAQ" title="Quick answers" centered />
        <div className="space-y-3">
          {faqs.slice(0, 4).map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-card p-5">
              <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link href="/faq" className="text-sm font-medium text-primary hover:underline">
            View all FAQs
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <div className="overflow-hidden rounded-3xl bg-secondary px-6 py-12 text-center text-white md:px-12">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">Ready when you are</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/70">Reserve your chair in under a minute.</p>
          <Button asChild size="lg" className="mt-6 rounded-full px-8">
            <Link href="/book">Book now</Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}

function cnAspect(i: number) {
  return `overflow-hidden rounded-2xl ${i === 0 || i === 5 ? "aspect-square sm:aspect-[4/5]" : "aspect-square"}`;
}
