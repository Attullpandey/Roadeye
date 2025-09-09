import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const potholes = pgTable("potholes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  severity: text("severity").notNull(), // 'low', 'medium', 'high'
  description: text("description"),
  imageUrl: text("image_url"),
  status: text("status").notNull().default("reported"), // 'reported', 'in_progress', 'repaired'
  reportedBy: text("reported_by"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

export const reports = pgTable("reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  potholeId: varchar("pothole_id").references(() => potholes.id),
  location: text("location").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  severity: text("severity").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  reporterName: text("reporter_name"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const predictions = pgTable("predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  location: text("location").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  riskLevel: text("risk_level").notNull(), // 'low', 'medium', 'high', 'critical'
  confidence: integer("confidence").notNull(), // percentage
  predictedDate: timestamp("predicted_date"),
  factors: text("factors"), // JSON string of contributing factors
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertPotholeSchema = createInsertSchema(potholes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  potholeId: true,
  createdAt: true,
});

export const insertPredictionSchema = createInsertSchema(predictions).omit({
  id: true,
  createdAt: true,
});

export type InsertPothole = z.infer<typeof insertPotholeSchema>;
export type Pothole = typeof potholes.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Report = typeof reports.$inferSelect;
export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type Prediction = typeof predictions.$inferSelect;
