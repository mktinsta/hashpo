import {
  int,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
} from "drizzle-orm/mysql-core";

/**
 * Additional tables for Realtime features
 * Add these to drizzle/schema.ts
 */

// Activity feed for Realtime updates
export const activityFeed = mysqlTable("activityFeed", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  videoId: int("videoId"),
  activityType: varchar("activityType", { length: 50 }).notNull(), // "buy", "sell", "price_change", "new_video"
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  metadata: text("metadata"), // JSON string with additional data
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ActivityFeed = typeof activityFeed.$inferSelect;
export type InsertActivityFeed = typeof activityFeed.$inferInsert;

// Shares table for tracking NFT share ownership
export const shares = mysqlTable("shares", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  videoId: int("videoId").notNull(),
  quantity: decimal("quantity", { precision: 20, scale: 0 }).notNull(),
  pricePerShare: decimal("pricePerShare", { precision: 18, scale: 6 }).notNull(),
  totalValue: decimal("totalValue", { precision: 18, scale: 6 }).notNull(),
  acquiredAt: timestamp("acquiredAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Share = typeof shares.$inferSelect;
export type InsertShare = typeof shares.$inferInsert;
