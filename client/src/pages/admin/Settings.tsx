import { PageHeader } from "@/components/shared/PageChrome";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function AdminSettings() {
  const { toast } = useToast();
  return (
    <div>
      <PageHeader title="System settings" description="Business info, booking rules, integrations." />
      <form
        className="max-w-xl space-y-4 rounded-2xl border border-border bg-card p-5"
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Settings saved" });
        }}
      >
        <Input className="rounded-xl" defaultValue="Barbar" placeholder="Business name" />
        <Input className="rounded-xl" defaultValue="hello@barbar.app" placeholder="Support email" />
        <Input className="rounded-xl" defaultValue="4" placeholder="Cancellation window (hours)" />
        <Input className="rounded-xl" defaultValue="USD" placeholder="Currency" />
        <p className="text-xs text-muted-foreground">
          SMTP, SMS gateway, WhatsApp API, and payment keys — placeholders ready for Phase 2.
        </p>
        <Button className="rounded-full">Save settings</Button>
      </form>
    </div>
  );
}
