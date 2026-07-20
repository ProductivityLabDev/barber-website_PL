import { defineConfig } from "drizzle-kit";

// Database is optional - config only needed when running migrations
export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL || "postgresql://localhost:5432/barber_shop",
  },
});
