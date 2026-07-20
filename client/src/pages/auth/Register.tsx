import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AuthLayout } from "@/layouts/AuthLayout";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Register() {
  const { register: registerUser } = useAuth();
  const [, setLocation] = useLocation();
  const form = useForm({ resolver: zodResolver(schema) });

  return (
    <AuthLayout title="Create account" subtitle="Join Barbar as a customer.">
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(async (values) => {
          await registerUser(values.name, values.email, values.password);
          setLocation("/auth/verify-email");
        })}
      >
        <div>
          <label className="text-sm font-medium">Full name</label>
          <Input className="mt-1 rounded-xl" {...form.register("name")} />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input className="mt-1 rounded-xl" type="email" {...form.register("email")} />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input className="mt-1 rounded-xl" type="password" {...form.register("password")} />
        </div>
        <Button type="submit" className="w-full rounded-full">Register</Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account? <Link href="/auth/login" className="text-primary">Sign in</Link>
      </p>
      <div className="mt-4 grid gap-2">
        <Button variant="outline" className="rounded-full" type="button">Continue with Google</Button>
        <Button variant="outline" className="rounded-full" type="button">Continue with Apple</Button>
      </div>
    </AuthLayout>
  );
}
