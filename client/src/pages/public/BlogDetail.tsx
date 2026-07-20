import { Link, useParams } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { blogPosts } from "@/data/mock";
import { Button } from "@/components/ui/button";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  if (!post) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-display text-4xl font-semibold">Post not found</h1>
          <Button asChild className="mt-6 rounded-full"><Link href="/blog">Back to blog</Link></Button>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <p className="text-xs uppercase tracking-wider text-primary">{post.category}</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">{post.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{post.date} · {post.author}</p>
        <img src={post.image} alt={post.title} className="mt-8 aspect-[16/9] w-full rounded-3xl object-cover" />
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{post.content}</p>
        <div className="mt-10 rounded-2xl border border-border bg-card p-5">
          <h3 className="font-medium">Comments</h3>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to leave a comment. Moderation keeps Barbar respectful.</p>
        </div>
        <h2 className="mt-12 font-display text-3xl font-semibold">Related</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {related.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-2xl border border-border bg-card p-4">
              <p className="font-display text-xl font-semibold">{p.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </article>
    </PublicLayout>
  );
}
