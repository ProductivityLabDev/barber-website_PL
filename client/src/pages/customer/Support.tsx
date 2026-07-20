import { PageHeader } from "@/components/shared/PageChrome";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function CustomerSupport() {
  const { toast } = useToast();
  return (
    <div>
      <PageHeader title="Support" description="Help center tickets and live chat." />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-medium">Open a ticket</h3>
          <Textarea className="mt-3 min-h-28 rounded-xl" placeholder="How can we help?" />
          <Button
            className="mt-3 rounded-full"
            onClick={() => toast({ title: "Ticket created", description: "We'll reply soon." })}
          >
            Submit
          </Button>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-medium">Quick links</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Cancellation policy</li>
            <li>Membership FAQ</li>
            <li>Gift cards</li>
            <li>Live chat — online</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
