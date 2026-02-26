import { getDb } from "../db";
import { eq } from "drizzle-orm";
import { videos, users } from "../../drizzle/schema";

interface BoostTransaction {
  boostAmount: number; // in USDC
  videoId: number;
  userId: number;
  platformShare: number; // 80%
  creatorShare: number; // 20%
  platformWallet: string;
  creatorWallet: string;
  txHash?: string;
  timestamp: Date;
}

/**
 * Calculate 80/20 boost distribution
 */
export function calculateBoostDistribution(
  boostAmount: number
): { platformShare: number; creatorShare: number } {
  const platformShare = boostAmount * 0.8; // 80% to platform
  const creatorShare = boostAmount * 0.2; // 20% to creator

  return {
    platformShare: Math.round(platformShare * 100) / 100,
    creatorShare: Math.round(creatorShare * 100) / 100,
  };
}

/**
 * Process boost payment and distribute funds
 */
export async function processBoostPayment(
  videoId: number,
  userId: number,
  boostAmount: number,
  platformWallet: string
): Promise<BoostTransaction> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    // Get video creator
    const video = await db.select().from(videos).where(eq(videos.id, videoId)).limit(1);

    if (!video || video.length === 0) {
      throw new Error("Video not found");
    }

    const creatorId = video[0].creatorId;

    // Get creator wallet
    const creator = await db.select().from(users).where(eq(users.id, creatorId)).limit(1);

    if (!creator || creator.length === 0) {
      throw new Error("Creator not found");
    }

    const creatorWallet = creator[0].walletAddress || "";

    // Calculate distribution
    const { platformShare, creatorShare } = calculateBoostDistribution(boostAmount);

    // Create transaction record
    const transaction: BoostTransaction = {
      boostAmount,
      videoId,
      userId,
      platformShare,
      creatorShare,
      platformWallet,
      creatorWallet,
      timestamp: new Date(),
    };

    // TODO: Send USDC transactions to wallets via Polygon
    // This would be done via wagmi/ethers.js in production
    console.log("[Boost Distribution]", {
      videoId,
      boostAmount,
      platformShare,
      creatorShare,
      platformWallet,
      creatorWallet,
    });

    return transaction;
  } catch (error) {
    console.error("[Boost Distribution] Error:", error);
    throw error;
  }
}

/**
 * Get boost distribution history for a video
 */
export async function getVideoBoostHistory(videoId: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    // TODO: Query boost_transactions table
    // For now, return mock data
    return {
      videoId,
      totalBoosts: 0,
      platformEarnings: 0,
      creatorEarnings: 0,
      transactions: [],
    };
  } catch (error) {
    console.error("[Boost History] Error:", error);
    throw error;
  }
}

/**
 * Get creator boost earnings
 */
export async function getCreatorBoostEarnings(creatorId: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    // Get all videos by creator
    const creatorVideos = await db
      .select()
      .from(videos)
      .where(eq(videos.creatorId, creatorId));

    let totalEarnings = 0;
    let totalBoosts = 0;

    // TODO: Sum earnings from boost_transactions table
    // For now, return mock data
    for (const video of creatorVideos) {
      // Calculate earnings based on boosts
      // This would come from database in production
    }

    return {
      creatorId,
      totalEarnings,
      totalBoosts,
      videoCount: creatorVideos.length,
    };
  } catch (error) {
    console.error("[Creator Earnings] Error:", error);
    throw error;
  }
}

/**
 * Get platform boost earnings
 */
export async function getPlatformBoostEarnings() {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    // TODO: Sum all 80% shares from boost_transactions
    // For now, return mock data
    return {
      totalEarnings: 0,
      totalBoosts: 0,
      averageBoostSize: 0,
      topVideos: [],
    };
  } catch (error) {
    console.error("[Platform Earnings] Error:", error);
    throw error;
  }
}

export default {
  calculateBoostDistribution,
  processBoostPayment,
  getVideoBoostHistory,
  getCreatorBoostEarnings,
  getPlatformBoostEarnings,
};
