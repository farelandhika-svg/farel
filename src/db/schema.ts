import { pgTable, serial, text, integer, timestamp, date, time } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").unique().notNull(),
  password: text("password").notNull(),
  role: text("role").notNull(), // ADMIN, STAF_UNIT, TEKNISI
  unit: text("unit"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const tickets = pgTable("tickets", {
  id: serial("id").primaryKey(),
  spkNumber: text("spk_number").unique().notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  priority: text("priority").notNull(),
  equipment: text("equipment"),
  description: text("description"),
  imageUrl: text("image_url"),
  eventDate: date("event_date"),
  eventTime: time("event_time"),
  phone: text("phone"),
  status: text("status").notNull().default("Menunggu"), // Menunggu, Sedang Diproses, Selesai
  reporterId: integer("reporter_id").references(() => users.id),
  technicianId: integer("technician_id").references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const ticketNotes = pgTable("ticket_notes", {
  id: serial("id").primaryKey(),
  ticketId: integer("ticket_id").references(() => tickets.id, { onDelete: "cascade" }),
  userId: integer("user_id").references(() => users.id),
  content: text("content").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const ticketHistory = pgTable("ticket_history", {
  id: serial("id").primaryKey(),
  ticketId: integer("ticket_id").references(() => tickets.id, { onDelete: "cascade" }),
  userId: integer("user_id").references(() => users.id),
  action: text("action").notNull(),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
