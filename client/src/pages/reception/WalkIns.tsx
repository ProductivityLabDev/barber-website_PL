import { PageHeader } from "@/components/shared/PageChrome";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ReceptionWalkIns() {
  const { toast } = useToast();
  return (
    <div>
      <PageHeader title="Walk-ins" description="Register guests and generate tokens." />
      <form
        className="max-w-md space-y-3 rounded-2xl border border-border bg-card p-5"
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Walk-in added", description: "Token A16 · SMS sent" });
        }}
      >
        <Input className="rounded-xl" placeholder="Guest name" required />
        <Input className="rounded-xl" placeholder="Phone" />
        <Input className="rounded-xl" placeholder="Service" defaultValue="Haircut" />
        <Button className="rounded-full">Add to queue</Button>
      </form>
    </div>
  );
}
