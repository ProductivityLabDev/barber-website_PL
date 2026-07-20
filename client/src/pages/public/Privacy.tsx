import { PublicLayout } from "@/layouts/PublicLayout";

export default function Privacy() {
  return (
    <PublicLayout>
      <div className="prose prose-neutral dark:prose-invert mx-auto max-w-3xl px-4 py-16 md:px-6">
        <h1 className="font-display">Privacy Policy</h1>
        <p>Barbar collects account, booking, and payment metadata to operate appointments, memberships, and CRM features.</p>
        <p>We do not sell personal data. Contact hello@barbar.app for data requests.</p>
        <p>Cookies support sessions, preferences, and analytics. You can limit non-essential cookies in settings.</p>
      </div>
    </PublicLayout>
  );
}
