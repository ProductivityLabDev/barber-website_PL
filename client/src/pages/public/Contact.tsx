import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { branches } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type FormValues = z.infer<typeof schema>;

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="Contact" title="Talk to Barbar" description="Branches, WhatsApp, and a human inbox." />
        <div className="grid gap-10 lg:grid-cols-2">
          <form
            className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-sm"
            onSubmit={form.handleSubmit(() => {
              toast({ title: "Message sent", description: "We'll reply within one business day." });
              form.reset();
            })}
          >
            <div>
              <label className="text-sm font-medium">Name</label>
              <Input className="mt-1 rounded-xl" {...form.register("name")} />
              {form.formState.errors.name ? <p className="mt-1 text-xs text-destructive">Name is required</p> : null}
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <Input className="mt-1 rounded-xl" type="email" {...form.register("email")} />
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <Textarea className="mt-1 min-h-32 rounded-xl" {...form.register("message")} />
            </div>
            <Button type="submit" className="rounded-full">Send message</Button>
          </form>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Map"
                className="h-56 w-full"
                src="https://maps.google.com/maps?q=barbershop&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
              />
            </div>
            {branches.map((b) => (
              <div key={b.id} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display text-xl font-semibold">{b.name}</h3>
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-4 w-4" />{b.address}</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground"><Phone className="h-4 w-4" />{b.phone}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b.hours}</p>
              </div>
            ))}
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" className="rounded-full"><a href="mailto:hello@barbar.app"><Mail className="mr-2 h-4 w-4" />Email</a></Button>
              <Button asChild variant="outline" className="rounded-full"><a href="tel:+15550101200"><Phone className="mr-2 h-4 w-4" />Call</a></Button>
              <Button asChild className="rounded-full"><a href="https://wa.me/15550101200"><MessageCircle className="mr-2 h-4 w-4" />WhatsApp</a></Button>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
