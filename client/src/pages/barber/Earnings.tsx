import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { revenueSeries } from "@/data/mock";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function BarberEarnings() {
  return (
    <div>
      <PageHeader title="Earnings" description="Commission, tips, and payouts." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="This week" value="$2,480" />
        <StatCard label="Tips" value="$310" />
        <StatCard label="Commission" value="45%" />
      </div>
      <div className="mt-8 h-72 rounded-2xl border border-border bg-card p-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueSeries}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="revenue" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
