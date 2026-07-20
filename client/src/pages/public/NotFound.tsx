import { Link } from "wouter";
import { PublicLayout } from "@/layouts/PublicLayout";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">404</p>
        <h1 className="mt-3 font-display text-5xl font-semibold">This chair is empty</h1>
        <p className="mt-3 text-muted-foreground">The page you’re looking for doesn’t exist.</p>
        <Button asChild className="mt-8 rounded-full">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </PublicLayout>
  );
}
