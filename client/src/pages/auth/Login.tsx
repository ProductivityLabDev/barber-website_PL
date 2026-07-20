import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthLayout } from "@/layouts/AuthLayout";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ROLE_HOME, ROLE_LABELS, type UserRole } from "@/lib/roles";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

type FormValues = z.infer<typeof schema>;

export default function Login() {
  const { login, demoLogin } = useAuth();
  const [, setLocation] = useLocation();
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to Barbar.">
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(async (values) => {
          const user = await login(values.email, values.password, "customer");
          setLocation(ROLE_HOME[user.role]);
        })}
      >
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input className="mt-1 rounded-xl" type="email" {...form.register("email")} />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input className="mt-1 rounded-xl" type="password" {...form.register("password")} />
        </div>
        <div className="flex justify-between text-sm">
          <Link href="/auth/forgot-password" className="text-primary hover:underline">Forgot password?</Link>
          <Link href="/auth/register" className="text-muted-foreground hover:text-foreground">Create account</Link>
        </div>
        <Button type="submit" className="w-full rounded-full">Sign in</Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" />
        Demo portals
        <div className="h-px flex-1 bg-border" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(ROLE_LABELS) as UserRole[]).map((role) => (
          <Button
            key={role}
            type="button"
            variant="outline"
            className="rounded-full text-xs"
            onClick={() => {
              demoLogin(role);
              setLocation(ROLE_HOME[role]);
            }}
          >
            {ROLE_LABELS[role]}
          </Button>
        ))}
      </div>
      <div className="mt-4 grid gap-2">
        <Button variant="secondary" className="rounded-full" asChild>
          <Link href="/auth/otp">OTP verification</Link>
        </Button>
        <Button variant="ghost" className="rounded-full" asChild>
          <Link href="/auth/2fa">Two-factor</Link>
        </Button>
      </div>
    </AuthLayout>
  );
}
