import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { galleryItems } from "@/data/mock";

export default function Gallery() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Gallery" title="Cuts & spaces" description="Before & after, shop atmosphere, and Instagram-ready looks." />
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryItems.map((g) => (
            <figure key={g.id} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl">
              <img src={g.src} alt={g.label} className="w-full object-cover" />
              <figcaption className="bg-card px-4 py-3 text-sm text-muted-foreground">{g.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
