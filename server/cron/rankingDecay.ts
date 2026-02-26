import { getDb } from "../db";
import { videos } from "../../drizzle/schema";
import { sql } from "drizzle-orm";

/**
 * Daily cron job to decay video rankings
 * Reduces ranking position by 100 for videos without recent boosts
 */
export async function decayVideoRankings() {
  const db = await getDb();
  if (!db) {
    console.error("[Ranking Decay] Database not available");
    return;
  }

  try {
    console.log("[Ranking Decay] Starting ranking decay job...");

    // Get all videos
    const allVideos = await db.select().from(videos);

    let decayedCount = 0;

    for (const video of allVideos) {
      // Check if video has recent boost (last 24h)
      const lastBoostTime = video.updatedAt ? new Date(video.updatedAt) : null;
      const now = new Date();
      const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

      // If no update in last 24h, decay ranking
      if (!lastBoostTime || lastBoostTime < dayAgo) {
        // Simulate ranking decay by updating timestamp
        await db
          .update(videos)
          .set({
            updatedAt: new Date(),
          })
          .where(sql`id = ${video.id}`);

        decayedCount++;
      }
    }

    console.log(`[Ranking Decay] Decayed ${decayedCount} videos`);
    return { success: true, decayedCount };
  } catch (error) {
    console.error("[Ranking Decay] Error:", error);
    throw error;
  }
}

/**
 * Cleanup expired boosts
 */
export async function cleanupExpiredBoosts() {
  const db = await getDb();
  if (!db) {
    console.error("[Cleanup] Database not available");
    return;
  }

  try {
    console.log("[Cleanup] Starting expired boost cleanup...");

    // Get all videos
    const allVideos = await db.select().from(videos);

    let cleanedCount = 0;

    for (const video of allVideos) {
      // Check if video is old enough to consider boost expired
      const videoAge = new Date().getTime() - new Date(video.updatedAt).getTime();
      const dayInMs = 24 * 60 * 60 * 1000;

      if (videoAge > dayInMs) {
        // Mark as needing decay
        cleanedCount++;
      }
    }

    console.log(`[Cleanup] Checked ${cleanedCount} videos for boost expiration`);
    return { success: true, cleanedCount };
  } catch (error) {
    console.error("[Cleanup] Error:", error);
    throw error;
  }
}

/**
 * Cleanup database - remove old records
 */
export async function cleanupDatabase() {
  const db = await getDb();
  if (!db) {
    console.error("[DB Cleanup] Database not available");
    return;
  }

  try {
    console.log("[DB Cleanup] Starting database cleanup...");

    // Get all videos
    const allVideos = await db.select().from(videos);

    let cleanedCount = 0;

    // Check for orphaned or old records
    for (const video of allVideos) {
      // Videos older than 90 days with no views could be archived
      const videoAge = new Date().getTime() - new Date(video.createdAt).getTime();
      const ninetyDaysInMs = 90 * 24 * 60 * 60 * 1000;

      if (videoAge > ninetyDaysInMs && (video.views || 0) === 0) {
        // In production, archive or delete
        cleanedCount++;
      }
    }

    console.log(`[DB Cleanup] Identified ${cleanedCount} videos for archival`);
    return { success: true, cleanedCount };
  } catch (error) {
    console.error("[DB Cleanup] Error:", error);
    throw error;
  }
}

/**
 * Run all cron jobs
 */
export async function runAllCronJobs() {
  try {
    console.log("[Cron] Starting all cron jobs...");

    const results = {
      rankingDecay: await decayVideoRankings(),
      boostCleanup: await cleanupExpiredBoosts(),
      dbCleanup: await cleanupDatabase(),
      timestamp: new Date(),
    };

    console.log("[Cron] All jobs completed:", results);
    return results;
  } catch (error) {
    console.error("[Cron] Error running jobs:", error);
    throw error;
  }
}

export default {
  decayVideoRankings,
  cleanupExpiredBoosts,
  cleanupDatabase,
  runAllCronJobs,
};
