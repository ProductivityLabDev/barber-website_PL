import { Link } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { blogPosts } from "@/data/mock";

export default function Blog() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Blog" title="Grooming journal" description="Styles, shop news, and membership tips." />
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="overflow-hidden rounded-2xl border border-border bg-card transition-smooth hover:shadow-md">
              <img src={p.image} alt={p.title} className="aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <p className="text-xs uppercase tracking-wider text-primary">{p.category}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
                <p className="mt-3 text-xs text-muted-foreground">{p.date} · {p.author}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
