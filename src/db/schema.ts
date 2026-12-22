import {
  integer,
  jsonb,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: text("name").notNull(),
  brand: varchar("brand", { length: 64 }).notNull(),
  category: varchar("category", { length: 64 }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  oldPrice: numeric("old_price", { precision: 10, scale: 2 }),
  rating: numeric("rating", { precision: 2, scale: 1 }).notNull(),
  reviews: integer("reviews").notNull().default(0),
  image: text("image").notNull(),
  blurb: text("blurb").notNull(),
  rooms: jsonb("rooms").$type<string[]>().notNull(),
  tags: jsonb("tags").$type<string[]>().notNull(),
  colors: jsonb("colors").$type<{ name: string; hex: string }[]>().notNull(),
  specs: jsonb("specs").$type<string[]>().notNull(),
  stock: integer("stock").notNull().default(0),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull().unique(),
  customer: text("customer").notNull(),
  email: text("email").notNull(),
  address: text("address").notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 24 }).notNull().default("confirmed"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull(),
  productId: varchar("product_id", { length: 64 }).notNull(),
  name: text("name").notNull(),
  unitPrice: numeric("unit_price", { precision: 10, scale: 2 }).notNull(),
  quantity: integer("quantity").notNull(),
});

export const savedRooms = pgTable("saved_rooms", {
  id: serial("id").primaryKey(),
  roomSlug: varchar("room_slug", { length: 64 }).notNull(),
  productIds: jsonb("product_ids").$type<string[]>().notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
