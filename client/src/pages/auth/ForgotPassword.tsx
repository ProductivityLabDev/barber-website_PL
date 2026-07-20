import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({ email: z.string().email() });

export default function ForgotPassword() {
  const { toast } = useToast();
  const form = useForm({ resolver: zodResolver(schema) });

  return (
    <AuthLayout title="Forgot password" subtitle="We'll email a reset link.">
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          toast({ title: "Reset link sent" });
        })}
      >
        <Input className="rounded-xl" type="email" placeholder="Email" {...form.register("email")} />
        <Button type="submit" className="w-full rounded-full">Send reset link</Button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link href="/auth/reset-password" className="text-primary">Have a code? Reset now</Link>
      </p>
    </AuthLayout>
  );
}
