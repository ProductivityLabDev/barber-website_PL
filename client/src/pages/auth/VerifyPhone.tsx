import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({ phone: z.string().min(8) });

export default function VerifyPhone() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const form = useForm({ resolver: zodResolver(schema) });

  return (
    <AuthLayout title="Verify phone" subtitle="We'll text a one-time code.">
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          toast({ title: "OTP sent" });
          setLocation("/auth/otp");
        })}
      >
        <Input className="rounded-xl" placeholder="+1 phone number" {...form.register("phone")} />
        <Button type="submit" className="w-full rounded-full">Send OTP</Button>
      </form>
    </AuthLayout>
  );
}
