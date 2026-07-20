import { PageHeader } from "@/components/shared/PageChrome";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function BarberAvailability() {
  const { toast } = useToast();
  return (
    <div>
      <PageHeader title="Availability" description="Working hours, breaks, vacation mode." />
      <div className="max-w-lg space-y-5 rounded-2xl border border-border bg-card p-5">
        {[
          ["Monday", true],
          ["Tuesday", true],
          ["Wednesday", true],
          ["Thursday", true],
          ["Friday", true],
          ["Saturday", true],
          ["Sunday", false],
        ].map(([day, on]) => (
          <div key={String(day)} className="flex items-center justify-between">
            <Label>{day as string}</Label>
            <Switch defaultChecked={on as boolean} />
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <Label>Vacation mode</Label>
          <Switch />
        </div>
        <Button className="rounded-full" onClick={() => toast({ title: "Availability saved" })}>Save</Button>
      </div>
    </div>
  );
}
