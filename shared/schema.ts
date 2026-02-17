import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // in cents
  duration: integer("duration").notNull(), // in minutes
  image: text("image").notNull(),
  category: text("category").notNull(), // haircut, beard, treatment
});

export const barbers = pgTable("barbers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  bio: text("bio").notNull(),
  specialty: text("specialty").notNull(),
  photo: text("photo").notNull(),
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  serviceId: integer("service_id").notNull(),
  barberId: integer("barber_id").notNull(),
  date: timestamp("date").notNull(),
  status: text("status").notNull().default("pending"), // pending, confirmed, cancelled
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  content: text("content").notNull(),
  rating: integer("rating").notNull(),
  role: text("role").default("Customer"),
});

export const insertServiceSchema = createInsertSchema(services).omit({ id: true });
export const insertBarberSchema = createInsertSchema(barbers).omit({ id: true });
export const insertAppointmentSchema = createInsertSchema(appointments).omit({ id: true, status: true });
export const insertTestimonialSchema = createInsertSchema(testimonials).omit({ id: true });

export type Service = typeof services.$inferSelect;
export type Barber = typeof barbers.$inferSelect;
export type Appointment = typeof appointments.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;

export type InsertService = z.infer<typeof insertServiceSchema>;
export type InsertBarber = z.infer<typeof insertBarberSchema>;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
