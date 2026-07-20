import { PageHeader, StatCard } from "@/components/shared/PageChrome";

export default function AdminLoyalty() {
  return (
    <div>
      <PageHeader title="Loyalty program" description="Points, referrals, campaigns." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Points issued" value="84k" />
        <StatCard label="Redeemed" value="31k" />
        <StatCard label="Referral CVR" value="18%" />
      </div>
    </div>
  );
}
