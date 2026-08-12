import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  decimal,
} from "drizzle-orm/pg-core";

// ---------------------------------------------------------------------------
// admins
// ---------------------------------------------------------------------------
export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(), // bcrypt hash
  createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------------------------------------------------------
// website_settings  (key => value)
// ---------------------------------------------------------------------------
export const websiteSettings = pgTable("website_settings", {
  id: serial("id").primaryKey(),
  settingKey: text("setting_key").notNull().unique(),
  settingValue: text("setting_value").notNull().default(""),
});

// ---------------------------------------------------------------------------
// properties
// ---------------------------------------------------------------------------
export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  price: decimal("price", { precision: 14, scale: 2 }).notNull(),
  city: text("city").notNull().default(""),
  area: text("area").notNull().default(""),
  address: text("address").notNull().default(""),
  marla: decimal("marla", { precision: 10, scale: 2 }).notNull().default("0"),
  coveredArea: decimal("covered_area", { precision: 12, scale: 2 })
    .notNull()
    .default("0"),
  bedrooms: integer("bedrooms").notNull().default(0),
  bathrooms: integer("bathrooms").notNull().default(0),
  kitchen: integer("kitchen").notNull().default(0),
  garage: integer("garage").notNull().default(0),
  floors: integer("floors").notNull().default(1),
  electricity: boolean("electricity").notNull().default(true),
  gas: boolean("gas").notNull().default(true),
  water: boolean("water").notNull().default(true),
  parking: integer("parking").notNull().default(0),
  description: text("description").notNull().default(""),
  featuredImage: text("featured_image").notNull().default(""),
  features: jsonb("features").notNull().default([]), // array of strings
  featured: boolean("featured").notNull().default(false),
  status: text("status").notNull().default("available"), // available | sold
  createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------------------------------------------------------
// property_images
// ---------------------------------------------------------------------------
export const propertyImages = pgTable("property_images", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").notNull(),
  path: text("path").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------------------------------------------------------
// contact_inquiries  (from contact page)
// ---------------------------------------------------------------------------
export const contactInquiries = pgTable("contact_inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  message: text("message").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------------------------------------------------------
// property_inquiries  (whatsapp / inquiry from property detail)
// ---------------------------------------------------------------------------
export const propertyInquiries = pgTable("property_inquiries", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id"),
  name: text("name").notNull().default(""),
  phone: text("phone").notNull().default(""),
  message: text("message").notNull().default(""),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------------------------------------------------------
// testimonials
// ---------------------------------------------------------------------------
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull().default(""),
  content: text("content").notNull(),
  rating: integer("rating").notNull().default(5),
  image: text("image").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------------------------------------------------------
// services
// ---------------------------------------------------------------------------
export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  icon: text("icon").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// ---------------------------------------------------------------------------
// about  (single row with content sections / key-value)
// ---------------------------------------------------------------------------
export const about = pgTable("about", {
  id: serial("id").primaryKey(),
  intro: text("intro").notNull().default(""),
  mission: text("mission").notNull().default(""),
  vision: text("vision").notNull().default(""),
  experience: text("experience").notNull().default(""),
  services: jsonb("services").notNull().default([]),
  whyChooseUs: jsonb("why_choose_us").notNull().default([]),
  image: text("image").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Property = typeof properties.$inferSelect;
export type SiteSetting = typeof websiteSettings.$inferSelect;
