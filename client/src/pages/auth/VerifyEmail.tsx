import { Link, useLocation } from "wouter";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function VerifyEmail() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  return (
    <AuthLayout title="Verify email" subtitle="We sent a confirmation link to your inbox.">
      <Button
        className="w-full rounded-full"
        onClick={() => {
          toast({ title: "Email verified" });
          setLocation("/auth/verify-phone");
        }}
      >
        I've verified my email
      </Button>
      <Button variant="outline" className="mt-3 w-full rounded-full" onClick={() => toast({ title: "Verification email resent" })}>
        Resend email
      </Button>
      <p className="mt-4 text-center text-sm"><Link href="/auth/login">Skip for now</Link></p>
    </AuthLayout>
  );
}
