import { Link } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { team } from "@/data/mock";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <PublicLayout>
      <section className="relative overflow-hidden bg-secondary py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">About</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold md:text-6xl">
            Built for people who care how they look — and how they wait.
          </h1>
          <p className="mt-4 max-w-2xl text-white/70">
            Barbar started as a single chair downtown. Today we run premium lounges with live queues, memberships, and craft barbers.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-2 md:px-6">
        <div>
          <SectionHeading eyebrow="Mission" title="Craft, calm, consistency" />
          <p className="text-muted-foreground">
            Every visit should feel intentional — sharp technique, respectful timing, and a space that feels like a private club.
          </p>
        </div>
        <div>
          <SectionHeading eyebrow="Vision" title="The operating system for modern barbershops" />
          <p className="text-muted-foreground">
            From booking to POS to CRM — Barbar connects clients, barbers, reception, and owners in one polished experience.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading title="Why choose us" description="Designed like a product. Run like a hospitality brand." />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Live queue", "Know your wait. Walk in confidently."],
              ["Elite barbers", "Specialists for fades, beards, and luxury grooming."],
              ["Membership magic", "Discounts, priority, and birthday perks that stick."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-2xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <SectionHeading title="Our team" />
        <div className="grid gap-6 sm:grid-cols-3">
          {team.map((m) => (
            <div key={m.name} className="overflow-hidden rounded-2xl border border-border bg-card">
              <img src={m.photo} alt={m.name} className="aspect-square w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-2xl font-semibold">{m.name}</h3>
                <p className="text-sm text-primary">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 md:px-6">
        <SectionHeading title="Timeline" />
        <ol className="space-y-6 border-l border-border pl-6">
          {[
            ["2018", "First downtown chair opens"],
            ["2021", "Riverside lounge + loyalty program"],
            ["2024", "Live queue & membership platform"],
            ["2026", "Multi-branch Barbar CRM + app"],
          ].map(([y, t]) => (
            <li key={y} className="relative">
              <span className="absolute -left-[1.7rem] top-1 h-3 w-3 rounded-full bg-primary" />
              <p className="text-xs font-semibold text-primary">{y}</p>
              <p className="font-medium">{t}</p>
            </li>
          ))}
        </ol>
        <Button asChild className="mt-10 rounded-full">
          <Link href="/careers">Join the team</Link>
        </Button>
      </section>
    </PublicLayout>
  );
}
