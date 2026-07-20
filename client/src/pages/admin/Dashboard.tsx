import { PageHeader, StatCard } from "@/components/shared/PageChrome";
import { revenueSeries } from "@/data/mock";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function AdminDashboard() {
  return (
    <div>
      <PageHeader title="Admin CRM" description="Revenue, bookings, and growth." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (week)" value="$28.4k" hint="+12% vs last week" />
        <StatCard label="Bookings" value="206" />
        <StatCard label="New customers" value="38" />
        <StatCard label="Membership MRR" value="$9.2k" />
      </div>
      <div className="mt-8 h-80 rounded-2xl border border-border bg-card p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={revenueSeries}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#D4AF37" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
