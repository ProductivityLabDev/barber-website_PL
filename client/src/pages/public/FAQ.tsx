import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { faqs } from "@/data/mock";

export default function FAQ() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="FAQ" title="Answers before you sit" centered />
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-border bg-card p-5">
              <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
