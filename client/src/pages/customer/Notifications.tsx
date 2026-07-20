import { PageHeader } from "@/components/shared/PageChrome";

const items = [
  { t: "Appointment reminder", d: "Tomorrow 2:00 PM with Leo", time: "2h ago" },
  { t: "Loyalty bonus", d: "+50 pts from referral", time: "1d ago" },
  { t: "Membership", d: "Gold renews Aug 1", time: "3d ago" },
];

export default function CustomerNotifications() {
  return (
    <div>
      <PageHeader title="Notifications" description="Email, SMS, and push in one inbox." />
      <div className="space-y-3">
        {items.map((n) => (
          <div key={n.t} className="rounded-2xl border border-border bg-card p-4">
            <div className="flex justify-between gap-3">
              <p className="font-medium">{n.t}</p>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{n.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
