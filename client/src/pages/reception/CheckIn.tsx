import { PageHeader } from "@/components/shared/PageChrome";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ReceptionCheckIn() {
  const { toast } = useToast();
  return (
    <div>
      <PageHeader title="Customer check-in" description="Search by name, phone, or QR." />
      <div className="max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
        <Input className="rounded-xl" placeholder="Search customer..." />
        <Button className="rounded-full" onClick={() => toast({ title: "Checked in", description: "Noah Parker · Gold member" })}>
          Check in
        </Button>
        <Button variant="outline" className="rounded-full w-full">Scan QR</Button>
      </div>
    </div>
  );
}
