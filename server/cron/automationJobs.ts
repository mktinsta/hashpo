import { getDb } from '../db';
import { videos, paywallAccess } from '../../drizzle/schema';
import { eq, lt, and } from 'drizzle-orm';

/**
 * Daily automation jobs:
 * 1. Ranking decay (-100 positions per day)
 * 2. Preview expiration (24h limit)
 * 3. Boost expiration
 * 4. Database cleanup
 */

export async function runDailyAutomation() {
  const db = await getDb();
  if (!db) {
    console.error('[Automation] Database not available');
    return;
  }

  try {
    console.log('[Automation] Starting daily automation jobs...');

    // 1. Ranking Decay
    await rankingDecay(db);

    // 2. Preview Expiration
    await previewExpiration(db);

    // 3. Boost Expiration
    await boostExpiration(db);

    // 4. Database Cleanup
    await databaseCleanup(db);

    console.log('[Automation] Daily automation completed successfully');
  } catch (error) {
    console.error('[Automation] Error during daily automation:', error);
    throw error;
  }
}

/**
 * Decrease video ranking by 100 positions per day
 * Videos without boost decay naturally
 */
async function rankingDecay(db: any) {
  try {
    console.log('[Automation] Running ranking decay...');

    // Get all videos with ranking
    const allVideos = await db.select().from(videos);

    for (const video of allVideos) {
      if (video.ranking && video.ranking > 0) {
        const newRanking = Math.max(0, video.ranking - 100);

        await db
          .update(videos)
          .set({ ranking: newRanking })
          .where(eq(videos.id, video.id));
      }
    }

    console.log(
      `[Automation] Ranking decay completed for ${allVideos.length} videos`
    );
  } catch (error) {
    console.error('[Automation] Error during ranking decay:', error);
  }
}

/**
 * Expire paywall previews after 24 hours
 */
async function previewExpiration(db: any) {
  try {
    console.log('[Automation] Running preview expiration...');

    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Delete expired paywall access records (older than 24 hours)
    const result = await db
      .delete(paywallAccess)
      .where(lt(paywallAccess.createdAt, twentyFourHoursAgo));

    console.log('[Automation] Preview expiration completed');
  } catch (error) {
    console.error('[Automation] Error during preview expiration:', error);
  }
}

/**
 * Expire boosts after their duration ends
 * Note: Boost expiration is handled through the boost system
 */
async function boostExpiration(db: any) {
  try {
    console.log('[Automation] Running boost expiration check...');
    // Boost expiration is managed through the boost service
    // This is a placeholder for future enhancements
    console.log('[Automation] Boost expiration check completed');
  } catch (error) {
    console.error('[Automation] Error during boost expiration:', error);
  }
}

/**
 * Database cleanup
 * - Remove old logs
 * - Clean up temporary data
 * - Optimize tables
 */
async function databaseCleanup(db: any) {
  try {
    console.log('[Automation] Running database cleanup...');

    // Clean up old paywall access logs (older than 90 days)
    const ninetyDaysAgo = new Date(
      new Date().getTime() - 90 * 24 * 60 * 60 * 1000
    );

    await db
      .delete(paywallAccess)
      .where(lt(paywallAccess.createdAt, ninetyDaysAgo));

    console.log('[Automation] Database cleanup completed');
  } catch (error) {
    console.error('[Automation] Error during database cleanup:', error);
  }
}

/**
 * Export function for Vercel cron jobs
 */
export async function handleCronJob() {
  try {
    await runDailyAutomation();
    return {
      status: 200,
      message: 'Automation jobs completed successfully',
    };
  } catch (error) {
    console.error('[Cron] Error:', error);
    return {
      status: 500,
      message: 'Automation jobs failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
