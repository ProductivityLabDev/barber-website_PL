import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertAppointment } from "@shared/schema";

// ============================================
// SERVICES
// ============================================
export function useServices() {
  return useQuery({
    queryKey: [api.services.list.path],
    queryFn: async () => {
      const res = await fetch(api.services.list.path);
      if (!res.ok) throw new Error("Failed to fetch services");
      return api.services.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// BARBERS
// ============================================
export function useBarbers() {
  return useQuery({
    queryKey: [api.barbers.list.path],
    queryFn: async () => {
      const res = await fetch(api.barbers.list.path);
      if (!res.ok) throw new Error("Failed to fetch barbers");
      return api.barbers.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// TESTIMONIALS
// ============================================
export function useTestimonials() {
  return useQuery({
    queryKey: [api.testimonials.list.path],
    queryFn: async () => {
      const res = await fetch(api.testimonials.list.path);
      if (!res.ok) throw new Error("Failed to fetch testimonials");
      return api.testimonials.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// APPOINTMENTS
// ============================================
export function useCreateAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertAppointment) => {
      // Ensure numeric types are passed correctly
      const payload = {
        ...data,
        serviceId: Number(data.serviceId),
        barberId: Number(data.barberId),
        date: new Date(data.date).toISOString() // Ensure date is string for JSON
      };
      
      const res = await fetch(api.appointments.create.path, {
        method: api.appointments.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.appointments.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create appointment");
      }
      return api.appointments.create.responses[201].parse(await res.json());
    },
    // We don't have an appointments list endpoint in this schema to invalidate, 
    // but in a real app we would invalidate it here.
    onSuccess: () => {
      // Optional: Trigger any other side effects
    }
  });
}
