import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { revenueSeries } from "@/data/mock";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function AdminAnalytics() {
  return (
    <div>
      <PageHeader title="Analytics" description="KPIs, retention, peak hours." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Retention" value="74%" />
        <StatCard label="CLV" value="$640" />
        <StatCard label="Peak hour" value="5–7pm" />
        <StatCard label="NPS" value="62" />
      </div>
      <div className="mt-8 h-72 rounded-2xl border border-border bg-card p-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenueSeries}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="bookings" stroke="#111827" strokeWidth={2} />
            <Line type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
