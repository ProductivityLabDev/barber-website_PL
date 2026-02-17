import { db } from "./db";
import {
  services,
  barbers,
  testimonials,
  appointments,
  type InsertService,
  type InsertBarber,
  type InsertAppointment,
  type InsertTestimonial,
  type Service,
  type Barber,
  type Testimonial,
  type Appointment
} from "@shared/schema";

export interface IStorage {
  getServices(): Promise<Service[]>;
  getBarbers(): Promise<Barber[]>;
  getTestimonials(): Promise<Testimonial[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  createService(service: InsertService): Promise<Service>;
  createBarber(barber: InsertBarber): Promise<Barber>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
}

export class DatabaseStorage implements IStorage {
  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getBarbers(): Promise<Barber[]> {
    return await db.select().from(barbers);
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials);
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db
      .insert(appointments)
      .values(insertAppointment)
      .returning();
    return appointment;
  }

  async createService(insertService: InsertService): Promise<Service> {
    const [service] = await db.insert(services).values(insertService).returning();
    return service;
  }

  async createBarber(insertBarber: InsertBarber): Promise<Barber> {
    const [barber] = await db.insert(barbers).values(insertBarber).returning();
    return barber;
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const [testimonial] = await db
      .insert(testimonials)
      .values(insertTestimonial)
      .returning();
    return testimonial;
  }
}

export const storage = new DatabaseStorage();
