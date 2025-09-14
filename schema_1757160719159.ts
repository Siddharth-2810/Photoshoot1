import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  phone: varchar("phone"),
  businessType: varchar("business_type"),
  isAdmin: boolean("is_admin").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Orders table
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  productName: varchar("product_name").notNull(),
  category: varchar("category").notNull(),
  status: varchar("status").notNull().default("uploaded"), // uploaded, processing, completed, cancelled
  totalCost: decimal("total_cost", { precision: 10, scale: 2 }).notNull(),
  stylePreferences: text("style_preferences").array(),
  specialInstructions: text("special_instructions"),
  originalFilesCount: integer("original_files_count").default(0),
  processedFilesCount: integer("processed_files_count").default(0),
  deliveryUrl: varchar("delivery_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Uploaded files table
export const uploadedFiles = pgTable("uploaded_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull().references(() => orders.id),
  originalName: varchar("original_name").notNull(),
  fileName: varchar("file_name").notNull(),
  filePath: varchar("file_path").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: varchar("mime_type").notNull(),
  isProcessed: boolean("is_processed").default(false),
  processedFilePath: varchar("processed_file_path"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Subscription plans table
export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  planType: varchar("plan_type").notNull(), // starter, growth, premium
  planCost: decimal("plan_cost", { precision: 10, scale: 2 }).notNull(),
  imagesRemaining: integer("images_remaining").notNull(),
  isActive: boolean("is_active").default(true),
  startDate: timestamp("start_date").defaultNow(),
  endDate: timestamp("end_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Payment records table
export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  orderId: varchar("order_id").references(() => orders.id),
  subscriptionId: varchar("subscription_id").references(() => subscriptions.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency").notNull().default("INR"),
  paymentMethod: varchar("payment_method").notNull(),
  paymentStatus: varchar("payment_status").notNull(), // pending, completed, failed, refunded
  razorpayPaymentId: varchar("razorpay_payment_id"),
  razorpayOrderId: varchar("razorpay_order_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
  phone: true,
  businessType: true,
});

export const insertOrderSchema = createInsertSchema(orders).pick({
  productName: true,
  category: true,
  totalCost: true,
  stylePreferences: true,
  specialInstructions: true,
});

export const insertFileSchema = createInsertSchema(uploadedFiles).pick({
  orderId: true,
  originalName: true,
  fileName: true,
  filePath: true,
  fileSize: true,
  mimeType: true,
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).pick({
  planType: true,
  planCost: true,
  imagesRemaining: true,
  endDate: true,
});

export const insertPaymentSchema = createInsertSchema(payments).pick({
  orderId: true,
  subscriptionId: true,
  amount: true,
  paymentMethod: true,
  razorpayPaymentId: true,
  razorpayOrderId: true,
});

// Types
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type UploadedFile = typeof uploadedFiles.$inferSelect;
export type InsertFile = z.infer<typeof insertFileSchema>;
export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Payment = typeof payments.$inferSelect;
export type InsertPayment = z.infer<typeof insertPaymentSchema>;
