import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.services.list.path, async (_req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.get(api.barbers.list.path, async (_req, res) => {
    const barbers = await storage.getBarbers();
    res.json(barbers);
  });

  app.get(api.testimonials.list.path, async (_req, res) => {
    const testimonials = await storage.getTestimonials();
    res.json(testimonials);
  });

  app.post(api.appointments.create.path, async (req, res) => {
    try {
      const input = api.appointments.create.input.parse(req.body);
      const appointment = await storage.createAppointment(input);
      res.status(201).json(appointment);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed database only if using mock storage (no database)
  if (!process.env.DATABASE_URL) {
    await seedMockData();
  } else {
    await seedDatabase();
  }

  return httpServer;
}

async function seedMockData() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({
      name: "Classic Haircut",
      description: "Precision cut with hot towel finish",
      price: 3500,
      duration: 45,
      image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3",
      category: "Haircut"
    });
    await storage.createService({
      name: "Beard Trim & Sculpt",
      description: "Razor line up and beard shaping",
      price: 2500,
      duration: 30,
      image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3",
      category: "Beard"
    });
    await storage.createService({
      name: "The Royal Treatment",
      description: "Haircut, beard trim, and facial massage",
      price: 7500,
      duration: 90,
      image: "https://images.unsplash.com/photo-1503951914875-452162b7f304?ixlib=rb-4.0.3",
      category: "Package"
    });
  }

  const existingBarbers = await storage.getBarbers();
  if (existingBarbers.length === 0) {
    await storage.createBarber({
      name: "James 'The Blade' Sterling",
      bio: "Master barber with 15 years of experience in classic cuts.",
      specialty: "Classic Fades",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3"
    });
    await storage.createBarber({
      name: "Marcus Thorne",
      bio: "Specialist in modern styles and beard sculpting.",
      specialty: "Beard Styling",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3"
    });
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    await storage.createTestimonial({
      name: "Alex Rivera",
      content: "Best haircut I've had in years. The attention to detail is unmatched.",
      rating: 5,
      role: "Regular Customer"
    });
    await storage.createTestimonial({
      name: "Thomas Wright",
      content: "Incredible atmosphere and professional service. Highly recommended.",
      rating: 5,
      role: "VIP Member"
    });
  }
}

async function seedDatabase() {
  // Only seed if using database storage
  if (!process.env.DATABASE_URL) {
    return;
  }
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({
      name: "Classic Haircut",
      description: "Precision cut with hot towel finish",
      price: 3500,
      duration: 45,
      image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3",
      category: "Haircut"
    });
    await storage.createService({
      name: "Beard Trim & Sculpt",
      description: "Razor line up and beard shaping",
      price: 2500,
      duration: 30,
      image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3",
      category: "Beard"
    });
    await storage.createService({
      name: "The Royal Treatment",
      description: "Haircut, beard trim, and facial massage",
      price: 7500,
      duration: 90,
      image: "https://images.unsplash.com/photo-1503951914875-452162b7f304?ixlib=rb-4.0.3",
      category: "Package"
    });
  }

  const existingBarbers = await storage.getBarbers();
  if (existingBarbers.length === 0) {
    await storage.createBarber({
      name: "James 'The Blade' Sterling",
      bio: "Master barber with 15 years of experience in classic cuts.",
      specialty: "Classic Fades",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3"
    });
    await storage.createBarber({
      name: "Marcus Thorne",
      bio: "Specialist in modern styles and beard sculpting.",
      specialty: "Beard Styling",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3"
    });
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    await storage.createTestimonial({
      name: "Alex Rivera",
      content: "Best haircut I've had in years. The attention to detail is unmatched.",
      rating: 5,
      role: "Regular Customer"
    });
    await storage.createTestimonial({
      name: "Thomas Wright",
      content: "Incredible atmosphere and professional service. Highly recommended.",
      rating: 5,
      role: "VIP Member"
    });
  }
}
