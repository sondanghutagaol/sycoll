import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const Arlancartable = pgTable("arlancartable", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  customer: text("customer").notNull(),
  notapenjualan: text("notapenjualan").notNull(),
  value: integer("value").notNull(),
  description: text("description").notNull(),
});

export const Arkhusustable = pgTable("arkhusustable", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  customer: text("customer").notNull(),
  notapenjualan: text("notapenjualan").notNull(),
  value: integer("value").notNull(),
  description: text("description").notNull(),
});

export const Arkuranglancartable = pgTable("arkuranglancartable", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  customer: text("customer").notNull(),
  notapenjualan: text("notapenjualan").notNull(),
  value: integer("value").notNull(),
  description: text("description").notNull(),
});

export const Ardiragukantable = pgTable("ardiragukantable", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  customer: text("customer").notNull(),
  notapenjualan: text("notapenjualan").notNull(),
  value: integer("value").notNull(),
  description: text("description").notNull(),
});

export const Armacet = pgTable("armacettable", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  customer: text("customer").notNull(),
  notapenjualan: text("notapenjualan").notNull(),
  value: integer("value").notNull(),
  description: text("description").notNull(),
});
