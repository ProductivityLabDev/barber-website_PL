import { PageHeader } from "@/components/shared/PageChrome";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function CustomerSettings() {
  return (
    <div>
      <PageHeader title="Settings" description="Communication and account preferences." />
      <div className="max-w-lg space-y-5 rounded-2xl border border-border bg-card p-5">
        {[
          ["Appointment reminders", true],
          ["Promotional email", false],
          ["SMS updates", true],
          ["WhatsApp messages", true],
        ].map(([label, on]) => (
          <div key={String(label)} className="flex items-center justify-between">
            <Label>{label as string}</Label>
            <Switch defaultChecked={on as boolean} />
          </div>
        ))}
      </div>
    </div>
  );
}
