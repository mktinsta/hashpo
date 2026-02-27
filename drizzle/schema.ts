import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  json,
  bigint,
  datetime,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  walletAddress: varchar("walletAddress", { length: 42 }), // Ethereum address
  profileImage: text("profileImage"),
  bio: text("bio"),
  role: mysqlEnum("role", ["user", "creator", "admin"]).default("user").notNull(),
  isVerified: boolean("isVerified").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============ VIDEOS & CONTENT ============

export const videos = mysqlTable("videos", {
  id: int("id").autoincrement().primaryKey(),
  creatorId: int("creatorId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  thumbnail: text("thumbnail"),
  videoUrl: text("videoUrl"), // Bunny.net CDN URL
  duration: int("duration"), // seconds
  views: int("views").default(0),
  likes: int("likes").default(0),
  category: varchar("category", { length: 50 }),
  language: varchar("language", { length: 10 }).default("en"),
  isPublished: boolean("isPublished").default(false),
  isPaid: boolean("isPaid").default(false),
  paymentType: mysqlEnum("paymentType", ["free", "subscription", "ppv"]).default("free"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Video = typeof videos.$inferSelect;
export type InsertVideo = typeof videos.$inferInsert;

// ============ NFT & SHARES ============

export const nftShares = mysqlTable("nftShares", {
  id: int("id").autoincrement().primaryKey(),
  videoId: int("videoId").notNull(),
  contractAddress: varchar("contractAddress", { length: 42 }), // ERC-1155 contract
  tokenId: bigint("tokenId", { mode: "number" }),
  totalShares: bigint("totalShares", { mode: "number" }), // 1M shares per video
  circulatingShares: bigint("circulatingShares", { mode: "number" }),
  currentPrice: decimal("currentPrice", { precision: 18, scale: 6 }).default("0"),
  priceChange24h: decimal("priceChange24h", { precision: 10, scale: 2 }).default("0"),
  fairValuation: decimal("fairValuation", { precision: 18, scale: 6 }).default("0"),
  revenue: decimal("revenue", { precision: 18, scale: 6 }).default("0"),
  volume24h: decimal("volume24h", { precision: 18, scale: 6 }).default("0"),
  sevenDayChange: decimal("sevenDayChange", { precision: 10, scale: 2 }).default("0"),
  marketCap: decimal("marketCap", { precision: 18, scale: 6 }).default("0"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NFTShare = typeof nftShares.$inferSelect;
export type InsertNFTShare = typeof nftShares.$inferInsert;

// ============ TRADING & ORDERS ============

export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  videoId: int("videoId").notNull(),
  orderType: mysqlEnum("orderType", ["buy", "sell"]).notNull(),
  quantity: bigint("quantity", { mode: "number" }).notNull(),
  pricePerShare: decimal("pricePerShare", { precision: 18, scale: 6 }).notNull(),
  totalPrice: decimal("totalPrice", { precision: 18, scale: 6 }).notNull(),
  status: mysqlEnum("status", ["pending", "filled", "cancelled", "partial"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

export const transactions = mysqlTable("transactions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  videoId: int("videoId"),
  transactionType: mysqlEnum("transactionType", [
    "buy",
    "sell",
    "deposit",
    "withdraw",
    "dividend",
  ]).notNull(),
  amount: decimal("amount", { precision: 18, scale: 6 }).notNull(),
  tokenAddress: varchar("tokenAddress", { length: 42 }), // USDC address
  txHash: varchar("txHash", { length: 66 }), // Blockchain tx hash
  status: mysqlEnum("txStatus", ["pending", "confirmed", "failed"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;

// ============ USER PORTFOLIO ============

export const portfolios = mysqlTable("portfolios", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  totalBalance: decimal("totalBalance", { precision: 18, scale: 6 }).default("0"),
  totalInvested: decimal("totalInvested", { precision: 18, scale: 6 }).default("0"),
  totalReturns: decimal("totalReturns", { precision: 18, scale: 6 }).default("0"),
  returnsPercentage: decimal("returnsPercentage", { precision: 10, scale: 2 }).default("0"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Portfolio = typeof portfolios.$inferSelect;
export type InsertPortfolio = typeof portfolios.$inferInsert;

export const holdings = mysqlTable("holdings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  videoId: int("videoId").notNull(),
  quantity: bigint("quantity", { mode: "number" }).notNull(),
  averageBuyPrice: decimal("averageBuyPrice", { precision: 18, scale: 6 }).notNull(),
  currentValue: decimal("currentValue", { precision: 18, scale: 6 }).default("0"),
  unrealizedGain: decimal("unrealizedGain", { precision: 18, scale: 6 }).default("0"),
  gainPercentage: decimal("gainPercentage", { precision: 10, scale: 2 }).default("0"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Holding = typeof holdings.$inferSelect;
export type InsertHolding = typeof holdings.$inferInsert;

// ============ PRICE HISTORY & ANALYTICS ============

export const priceHistory = mysqlTable("priceHistory", {
  id: int("id").autoincrement().primaryKey(),
  videoId: int("videoId").notNull(),
  price: decimal("price", { precision: 18, scale: 6 }).notNull(),
  volume: decimal("volume", { precision: 18, scale: 6 }).default("0"),
  timestamp: datetime("timestamp").notNull(),
});

export type PriceHistory = typeof priceHistory.$inferSelect;
export type InsertPriceHistory = typeof priceHistory.$inferInsert;

export const sparklineData = mysqlTable("sparklineData", {
  id: int("id").autoincrement().primaryKey(),
  videoId: int("videoId").notNull(),
  prices: json("prices"), // Array of prices for sparkline
  timestamps: json("timestamps"), // Array of timestamps
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SparklineData = typeof sparklineData.$inferSelect;
export type InsertSparklineData = typeof sparklineData.$inferInsert;

// ============ RANKINGS & LEADERBOARDS ============

export const rankings = mysqlTable("rankings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  rank: int("rank"),
  totalReturns: decimal("totalReturns", { precision: 18, scale: 6 }).default("0"),
  returnsPercentage: decimal("returnsPercentage", { precision: 10, scale: 2 }).default("0"),
  portfolioValue: decimal("portfolioValue", { precision: 18, scale: 6 }).default("0"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Ranking = typeof rankings.$inferSelect;
export type InsertRanking = typeof rankings.$inferInsert;

export const videoRankings = mysqlTable("videoRankings", {
  id: int("id").autoincrement().primaryKey(),
  videoId: int("videoId").notNull(),
  rank: int("rank"),
  views: int("views").default(0),
  volume24h: decimal("volume24h", { precision: 18, scale: 6 }).default("0"),
  priceChange24h: decimal("priceChange24h", { precision: 10, scale: 2 }).default("0"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type VideoRanking = typeof videoRankings.$inferSelect;
export type InsertVideoRanking = typeof videoRankings.$inferInsert;

// ============ ADMIN & SETTINGS ============

export const adminSettings = mysqlTable("adminSettings", {
  id: int("id").autoincrement().primaryKey(),
  settingKey: varchar("settingKey", { length: 100 }).notNull().unique(),
  settingValue: text("settingValue"),
  dataType: mysqlEnum("dataType", ["string", "number", "boolean", "json"]).default("string"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AdminSetting = typeof adminSettings.$inferSelect;
export type InsertAdminSetting = typeof adminSettings.$inferInsert;

export const apiKeys = mysqlTable("apiKeys", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  provider: mysqlEnum("provider", ["openai", "deepseek", "claude", "bunny", "other"]).notNull(),
  keyName: varchar("keyName", { length: 100 }),
  encryptedKey: text("encryptedKey").notNull(),
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ApiKey = typeof apiKeys.$inferSelect;
export type InsertApiKey = typeof apiKeys.$inferInsert;

// ============ MODERATION & CONTENT ============

export const contentModeration = mysqlTable("contentModeration", {
  id: int("id").autoincrement().primaryKey(),
  videoId: int("videoId").notNull(),
  status: mysqlEnum("modStatus", ["pending", "approved", "rejected", "flagged"]).default("pending"),
  reason: text("reason"),
  moderatorId: int("moderatorId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContentModeration = typeof contentModeration.$inferSelect;
export type InsertContentModeration = typeof contentModeration.$inferInsert;

// ============ NOTIFICATIONS ============

export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("notificationType", [
    "trade",
    "price_alert",
    "dividend",
    "new_video",
    "system",
  ]).notNull(),
  title: varchar("title", { length: 255 }),
  message: text("message"),
  isRead: boolean("isRead").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

// ============ FAVORITES & WATCHLIST ============

export const watchlist = mysqlTable("watchlist", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  videoId: int("videoId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Watchlist = typeof watchlist.$inferSelect;
export type InsertWatchlist = typeof watchlist.$inferInsert;

// ============ COMMENTS & ENGAGEMENT ============

export const comments = mysqlTable("comments", {
  id: int("id").autoincrement().primaryKey(),
  videoId: int("videoId").notNull(),
  userId: int("userId").notNull(),
  content: text("content").notNull(),
  likes: int("likes").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Comment = typeof comments.$inferSelect;
export type InsertComment = typeof comments.$inferInsert;

// ============ REALTIME & ACTIVITY ============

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

// Shares table for tracking NFT share ownership (Realtime enabled)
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

// ============ PAYWALL & ACCESS CONTROL ============

export const paywallAccess = mysqlTable("paywallAccess", {
  id: int("id").autoincrement().primaryKey(),
  videoId: int("videoId").notNull(),
  userId: int("userId").notNull(),
  ipAddress: varchar("ipAddress", { length: 45 }).notNull(), // IPv4 or IPv6
  userAgent: text("userAgent"),
  viewCount: int("viewCount").default(3).notNull(), // 3 views allowed
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PaywallAccess = typeof paywallAccess.$inferSelect;
export type InsertPaywallAccess = typeof paywallAccess.$inferInsert;

// Subscription plans table
export const subscriptionPlans = mysqlTable("subscriptionPlans", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(), // "Criador", "Investidor", "Studio", "Enterprise"
  priceUSDC: decimal("priceUSDC", { precision: 10, scale: 2 }).notNull(),
  billingCycle: varchar("billingCycle", { length: 20 }).default("monthly").notNull(), // "monthly", "yearly"
  description: text("description"),
  features: json("features"), // Array of feature strings
  maxUploadGB: int("maxUploadGB").default(100),
  maxAIRequests: int("maxAIRequests").default(1000),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SubscriptionPlan = typeof subscriptionPlans.$inferSelect;
export type InsertSubscriptionPlan = typeof subscriptionPlans.$inferInsert;

// User subscriptions
export const userSubscriptions = mysqlTable("userSubscriptions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  planId: int("planId").notNull(),
  status: mysqlEnum("status", ["active", "cancelled", "expired"]).default("active").notNull(),
  startDate: timestamp("startDate").defaultNow().notNull(),
  renewalDate: timestamp("renewalDate").notNull(),
  cancelledAt: timestamp("cancelledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserSubscription = typeof userSubscriptions.$inferSelect;
export type InsertUserSubscription = typeof userSubscriptions.$inferInsert;

// User channels (mini sites)
export const userChannels = mysqlTable("userChannels", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  slug: varchar("slug", { length: 100 }).notNull().unique(), // URL slug (hashpo.com/p/slug)
  displayName: varchar("displayName", { length: 255 }).notNull(),
  description: text("description"),
  bannerImage: text("bannerImage"),
  avatarImage: text("avatarImage"),
  theme: json("theme"), // Color scheme, fonts, etc
  paywallPrice: decimal("paywallPrice", { precision: 10, scale: 2 }).default("19.99"),
  paywallType: mysqlEnum("paywallType", ["free", "monthly", "yearly"]).default("monthly").notNull(),
  subscriberCount: int("subscriberCount").default(0),
  totalEarnings: decimal("totalEarnings", { precision: 18, scale: 6 }).default("0"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserChannel = typeof userChannels.$inferSelect;
export type InsertUserChannel = typeof userChannels.$inferInsert;

// Channel subscribers
export const channelSubscribers = mysqlTable("channelSubscribers", {
  id: int("id").autoincrement().primaryKey(),
  channelId: int("channelId").notNull(),
  subscriberId: int("subscriberId").notNull(),
  subscriptionStatus: mysqlEnum("subscriptionStatus", ["active", "expired", "cancelled"]).default("active").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ChannelSubscriber = typeof channelSubscribers.$inferSelect;
export type InsertChannelSubscriber = typeof channelSubscribers.$inferInsert;


