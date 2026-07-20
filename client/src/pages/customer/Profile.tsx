import { PageHeader } from "@/components/shared/PageChrome";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function CustomerProfile() {
  const { user } = useAuth();
  const { toast } = useToast();

  return (
    <div>
      <PageHeader title="Profile" description="Preferences, allergies, and emergency contact." />
      <form
        className="grid max-w-2xl gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          toast({ title: "Profile saved" });
        }}
      >
        <div className="flex items-center gap-4">
          <img src={user?.avatar ?? "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200"} alt="" className="h-20 w-20 rounded-full object-cover" />
          <Button type="button" variant="outline" className="rounded-full">Change photo</Button>
        </div>
        <Input className="rounded-xl" defaultValue={user?.name} placeholder="Name" />
        <Input className="rounded-xl" defaultValue={user?.email} placeholder="Email" />
        <Input className="rounded-xl" placeholder="Preferred barber" defaultValue="Leo Martinez" />
        <Input className="rounded-xl" placeholder="Hair preferences" defaultValue="Mid fade, matte finish" />
        <Textarea className="rounded-xl" placeholder="Allergy notes" defaultValue="Sensitive to strong fragrance" />
        <Input className="rounded-xl" placeholder="Emergency contact" />
        <Button className="w-fit rounded-full">Save profile</Button>
      </form>
    </div>
  );
}
