import { PageHeader } from "@/components/shared/PageChrome";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";

export default function BarberCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div>
      <PageHeader title="Calendar" description="Month view of bookings and vacation." />
      <div className="rounded-2xl border border-border bg-card p-4 w-fit">
        <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md" />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Selected: {date?.toDateString()}</p>
    </div>
  );
}
