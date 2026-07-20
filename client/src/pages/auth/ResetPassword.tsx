import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  password: z.string().min(6),
  confirm: z.string().min(6),
}).refine((d) => d.password === d.confirm, { message: "Passwords must match", path: ["confirm"] });

export default function ResetPassword() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const form = useForm({ resolver: zodResolver(schema) });

  return (
    <AuthLayout title="Reset password" subtitle="Choose a new password.">
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          toast({ title: "Password updated" });
          setLocation("/auth/login");
        })}
      >
        <Input className="rounded-xl" type="password" placeholder="New password" {...form.register("password")} />
        <Input className="rounded-xl" type="password" placeholder="Confirm password" {...form.register("confirm")} />
        <Button type="submit" className="w-full rounded-full">Update password</Button>
      </form>
      <p className="mt-4 text-center text-sm"><Link href="/auth/login">Back to login</Link></p>
    </AuthLayout>
  );
}
