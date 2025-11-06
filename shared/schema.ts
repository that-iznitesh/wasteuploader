import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("public"),
  credits: integer("credits").notNull().default(0),
});

export type WasteType = "plastic" | "fishing-nets" | "glass" | "metal" | "other";
export type WasteStatus = "pending" | "collected" | "recycled";
export type UserRole = "public" | "collector" | "recycler" | "buyer" | "admin";

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
