import { PublicLayout } from "@/layouts/PublicLayout";

export default function Terms() {
  return (
    <PublicLayout>
      <div className="prose prose-neutral dark:prose-invert mx-auto max-w-3xl px-4 py-16 md:px-6">
        <h1 className="font-display">Terms & Conditions</h1>
        <p>By booking with Barbar you agree to arrive on time, honor cancellation windows, and follow house policies.</p>
        <p>Memberships renew monthly unless cancelled. Gift cards and wallet balances are non-transferable.</p>
        <p>Barbar may update these terms; continued use constitutes acceptance.</p>
      </div>
    </PublicLayout>
  );
}
