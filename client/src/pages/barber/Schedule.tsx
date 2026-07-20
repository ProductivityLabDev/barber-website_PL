import { PageHeader } from "@/components/shared/PageChrome";

const slots = [
  { time: "10:00", client: "Noah P.", service: "Signature Fade" },
  { time: "11:30", client: "Chris L.", service: "Beard Trim" },
  { time: "14:00", client: "Omar H.", service: "Hot Towel" },
  { time: "16:00", client: "Break", service: "—" },
  { time: "16:30", client: "Sam T.", service: "Kids cut" },
];

export default function BarberSchedule() {
  return (
    <div>
      <PageHeader title="Today's schedule" description="Toggle breaks from availability." />
      <div className="space-y-3">
        {slots.map((s) => (
          <div key={s.time} className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
            <span className="w-16 text-sm font-semibold text-primary">{s.time}</span>
            <div>
              <p className="font-medium">{s.client}</p>
              <p className="text-sm text-muted-foreground">{s.service}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
