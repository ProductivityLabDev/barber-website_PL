import { useLocation } from "wouter";
import { useState } from "react";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { ROLE_HOME } from "@/lib/roles";

export default function TwoFactor() {
  const [code, setCode] = useState("");
  const { toast } = useToast();
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <AuthLayout title="Two-factor auth" subtitle="Enter the code from your authenticator app.">
      <Input className="rounded-xl" placeholder="000000" value={code} onChange={(e) => setCode(e.target.value)} maxLength={6} />
      <Button
        className="mt-4 w-full rounded-full"
        onClick={() => {
          toast({ title: "2FA success" });
          setLocation(user ? ROLE_HOME[user.role] : "/app");
        }}
      >
        Verify
      </Button>
    </AuthLayout>
  );
}
