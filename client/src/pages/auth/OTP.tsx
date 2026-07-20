import { useLocation } from "wouter";
import { AuthLayout } from "@/layouts/AuthLayout";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function OTP() {
  const [value, setValue] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  return (
    <AuthLayout title="Enter OTP" subtitle="6-digit code from SMS.">
      <div className="flex justify-center">
        <InputOTP maxLength={6} value={value} onChange={setValue}>
          <InputOTPGroup>
            {Array.from({ length: 6 }).map((_, i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>
      <Button
        className="mt-6 w-full rounded-full"
        disabled={value.length < 6}
        onClick={() => {
          toast({ title: "Verified" });
          setLocation("/app");
        }}
      >
        Confirm
      </Button>
    </AuthLayout>
  );
}
