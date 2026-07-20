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
    if (!db) throw new Error("Database not available");
    return await db.select().from(services);
  }

  async getBarbers(): Promise<Barber[]> {
    if (!db) throw new Error("Database not available");
    return await db.select().from(barbers);
  }

  async getTestimonials(): Promise<Testimonial[]> {
    if (!db) throw new Error("Database not available");
    return await db.select().from(testimonials);
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    if (!db) throw new Error("Database not available");
    const [appointment] = await db
      .insert(appointments)
      .values(insertAppointment)
      .returning();
    return appointment;
  }

  async createService(insertService: InsertService): Promise<Service> {
    if (!db) throw new Error("Database not available");
    const [service] = await db.insert(services).values(insertService).returning();
    return service;
  }

  async createBarber(insertBarber: InsertBarber): Promise<Barber> {
    if (!db) throw new Error("Database not available");
    const [barber] = await db.insert(barbers).values(insertBarber).returning();
    return barber;
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    if (!db) throw new Error("Database not available");
    const [testimonial] = await db
      .insert(testimonials)
      .values(insertTestimonial)
      .returning();
    return testimonial;
  }
}

// Mock in-memory storage for when database is not available
export class MockStorage implements IStorage {
  private services: Service[] = [];
  private barbers: Barber[] = [];
  private testimonials: Testimonial[] = [];
  private appointments: Appointment[] = [];
  private nextId = 1;

  async getServices(): Promise<Service[]> {
    return this.services;
  }

  async getBarbers(): Promise<Barber[]> {
    return this.barbers;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return this.testimonials;
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const appointment: Appointment = {
      id: this.nextId++,
      ...insertAppointment,
      status: "pending"
    };
    this.appointments.push(appointment);
    return appointment;
  }

  async createService(insertService: InsertService): Promise<Service> {
    const service: Service = {
      id: this.nextId++,
      ...insertService
    };
    this.services.push(service);
    return service;
  }

  async createBarber(insertBarber: InsertBarber): Promise<Barber> {
    const barber: Barber = {
      id: this.nextId++,
      ...insertBarber
    };
    this.barbers.push(barber);
    return barber;
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const testimonial: Testimonial = {
      id: this.nextId++,
      role: "Customer",
      ...insertTestimonial
    };
    this.testimonials.push(testimonial);
    return testimonial;
  }
}

// Use database storage only if DATABASE_URL is set and valid, otherwise use mock storage
export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MockStorage();
