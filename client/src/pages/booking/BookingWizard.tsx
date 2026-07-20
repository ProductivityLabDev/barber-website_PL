import { useMemo, useState } from "react";
import { Link, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { branches, timeSlots } from "@/data/mock";
import { useServices, useBarbers, useCreateAppointment } from "@/hooks/use-barber-shop";
import { formatPrice, formatTime } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const steps = ["Branch", "Service", "Barber", "Date", "Time", "Notes", "Payment", "Done"];

export default function BookingWizard() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const { data: services } = useServices();
  const { data: barbers } = useBarbers();
  const createAppointment = useCreateAppointment();
  const { toast } = useToast();

  const [step, setStep] = useState(0);
  const [branchId, setBranchId] = useState(1);
  const [serviceId, setServiceId] = useState(Number(params.get("service")) || 0);
  const [barberId, setBarberId] = useState(Number(params.get("barber")) || 0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [coupon, setCoupon] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const service = services?.find((s) => s.id === serviceId);
  const barber = barbers?.find((b) => b.id === barberId);
  const branch = branches.find((b) => b.id === branchId);

  const canNext = useMemo(() => {
    switch (step) {
      case 0: return !!branchId;
      case 1: return !!serviceId;
      case 2: return !!barberId;
      case 3: return !!date;
      case 4: return !!time;
      case 5: return true;
      case 6: return name.length > 1 && email.includes("@");
      default: return true;
    }
  }, [step, branchId, serviceId, barberId, date, time, name, email]);

  async function finish() {
    if (!service || !barber) return;
    const when = new Date(`${date}T${time}:00`);
    try {
      await createAppointment.mutateAsync({
        customerName: name,
        customerEmail: email,
        serviceId,
        barberId,
        date: when,
      });
      setConfirmed(true);
      setStep(7);
      toast({ title: "Appointment confirmed", description: coupon ? `Coupon ${coupon} applied` : "See you soon" });
    } catch (e) {
      toast({ title: "Booking failed", description: e instanceof Error ? e.message : "Try again", variant: "destructive" });
    }
  }

  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
        <h1 className="font-display text-4xl font-semibold md:text-5xl">Book with Barbar</h1>
        <p className="mt-2 text-muted-foreground">Eight quick steps. Live availability.</p>

        <div className="mt-8 flex gap-1 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <div key={s} className={cn("flex min-w-[4.5rem] flex-col items-center gap-1", i <= step ? "opacity-100" : "opacity-40")}>
              <div className={cn("flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold", i < step || confirmed ? "bg-primary text-primary-foreground" : i === step ? "bg-secondary text-secondary-foreground" : "bg-muted")}>
                {i < step || confirmed ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className="text-[10px] font-medium">{s}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 min-h-[320px] rounded-3xl border border-border bg-card p-6 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <div className="space-y-3">
                  <h2 className="font-display text-2xl font-semibold">Select branch</h2>
                  {branches.map((b) => (
                    <button key={b.id} type="button" onClick={() => setBranchId(b.id)} className={cn("w-full rounded-2xl border p-4 text-left transition-smooth", branchId === b.id ? "border-primary bg-primary/10" : "border-border")}>
                      <p className="font-medium">{b.name}</p>
                      <p className="text-sm text-muted-foreground">{b.address}</p>
                    </button>
                  ))}
                </div>
              )}
              {step === 1 && (
                <div className="space-y-3">
                  <h2 className="font-display text-2xl font-semibold">Choose service</h2>
                  {services?.map((s) => (
                    <button key={s.id} type="button" onClick={() => setServiceId(s.id)} className={cn("flex w-full items-center justify-between rounded-2xl border p-4 text-left", serviceId === s.id ? "border-primary bg-primary/10" : "border-border")}>
                      <span>{s.name} · {s.duration}m</span>
                      <span className="font-semibold">{formatPrice(s.price)}</span>
                    </button>
                  ))}
                </div>
              )}
              {step === 2 && (
                <div className="space-y-3">
                  <h2 className="font-display text-2xl font-semibold">Choose barber</h2>
                  {barbers?.map((b) => (
                    <button key={b.id} type="button" onClick={() => setBarberId(b.id)} className={cn("flex w-full items-center gap-3 rounded-2xl border p-4 text-left", barberId === b.id ? "border-primary bg-primary/10" : "border-border")}>
                      <img src={b.photo} alt="" className="h-12 w-12 rounded-full object-cover" />
                      <div>
                        <p className="font-medium">{b.name}</p>
                        <p className="text-sm text-muted-foreground">{b.specialty}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {step === 3 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold">Select date</h2>
                  <Input type="date" className="mt-4 rounded-xl" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} />
                </div>
              )}
              {step === 4 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold">Choose time</h2>
                  <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {timeSlots.map((t) => (
                      <button key={t} type="button" onClick={() => setTime(t)} className={cn("rounded-xl border px-2 py-2 text-sm", time === t ? "border-primary bg-primary/15" : "border-border")}>
                        {formatTime(t)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {step === 5 && (
                <div>
                  <h2 className="font-display text-2xl font-semibold">Add notes</h2>
                  <Textarea className="mt-4 min-h-28 rounded-xl" placeholder="Preferences, allergies, guest names..." value={notes} onChange={(e) => setNotes(e.target.value)} />
                  <Input className="mt-3 rounded-xl" placeholder="Coupon code (optional)" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
                </div>
              )}
              {step === 6 && (
                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-semibold">Payment</h2>
                  <div className="rounded-2xl bg-muted/60 p-4 text-sm">
                    <p>{branch?.name}</p>
                    <p>{service?.name} with {barber?.name}</p>
                    <p>{date} · {time ? formatTime(time) : ""}</p>
                    <p className="mt-2 font-semibold">{service ? formatPrice(service.price) : ""} · Pay at shop or card</p>
                  </div>
                  <Input className="rounded-xl" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                  <Input className="rounded-xl" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <div className="grid grid-cols-2 gap-2">
                    {["Card", "Apple Pay", "Wallet", "Cash"].map((m) => (
                      <div key={m} className="rounded-xl border border-border px-3 py-2 text-center text-sm">{m}</div>
                    ))}
                  </div>
                </div>
              )}
              {step === 7 && (
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 text-primary">
                    <Check className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-semibold">You're booked</h2>
                  <p className="mt-2 text-muted-foreground">
                    {service?.name} with {barber?.name} at {branch?.name} on {date} {time ? formatTime(time) : ""}.
                  </p>
                  {notes ? <p className="mt-2 text-sm text-muted-foreground">Notes: {notes}</p> : null}
                  <div className="mt-6 flex justify-center gap-3">
                    <Button asChild className="rounded-full"><Link href="/app/appointments">My appointments</Link></Button>
                    <Button asChild variant="outline" className="rounded-full"><Link href="/">Home</Link></Button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {step < 7 ? (
          <div className="mt-6 flex justify-between">
            <Button variant="outline" className="rounded-full" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</Button>
            {step === 6 ? (
              <Button className="rounded-full" disabled={!canNext || createAppointment.isPending} onClick={finish}>
                {createAppointment.isPending ? "Confirming..." : "Confirm & pay"}
              </Button>
            ) : (
              <Button className="rounded-full" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>Continue</Button>
            )}
          </div>
        ) : null}
      </div>
    </PublicLayout>
  );
}
