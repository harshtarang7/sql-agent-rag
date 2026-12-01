import { sql } from "drizzle-orm";
import {
    integer,
  pgTable,
  real,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  price: real("price").notNull(),
  stock: integer("stock").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const salesTable = pgTable("sales", {
  id: serial("id").primaryKey(),
  product_id:integer('product_id').notNull().references(()=>productsTable.id),
  quantity: integer("quantity").notNull(),
  total_amount: real("total_amount").notNull(),
  sale_date: text("sale_date").default(sql`CURRENT_TIMESTAMP`),
  customer_name: text("customer_name").notNull(),
  region: text("region").notNull(),
});