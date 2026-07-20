import { PageHeader } from "@/components/shared/PageChrome";

export default function BarberProfile() {
  return (
    <div>
      <PageHeader title="Barber profile" description="Public bio, specialties, and social links." />
      <div className="max-w-xl space-y-2 rounded-2xl border border-border bg-card p-5 text-sm">
        <p><span className="text-muted-foreground">Name:</span> Leo Martinez</p>
        <p><span className="text-muted-foreground">Specialty:</span> Fades & Beard Design</p>
        <p><span className="text-muted-foreground">Languages:</span> English, Spanish</p>
        <p><span className="text-muted-foreground">Certificates:</span> Master Barber Guild</p>
      </div>
    </div>
  );
}
