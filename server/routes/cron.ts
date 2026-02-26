import { Router } from "express";
import { getDb } from "../db";
import { transactions, holdings, nftShares } from "../../drizzle/schema";
import { eq, gt } from "drizzle-orm";
import { runAllCronJobs } from "../cron/rankingDecay";

const router = Router();

/**
 * Dividend Distribution Cron Endpoint
 * 
 * Setup for Vercel:
 * 1. Add to vercel.json:
 * {
 *   "crons": [{
 *     "path": "/api/cron/dividends",
 *     "schedule": "0 2 * * *"
 *   }]
 * }
 * 
 * 2. Set CRON_SECRET in environment variables
 * 3. Call with: curl -H "Authorization: Bearer $CRON_SECRET" https://your-app.vercel.app/api/cron/dividends
 */

router.post("/dividends", async (req, res) => {
  // Verify cron secret
  const authHeader = req.headers.authorization;
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const db = await getDb();
  if (!db) {
    return res.status(500).json({ error: "Database not available" });
  }

  try {
    console.log("[Cron] Starting daily dividend distribution...");

    // Get all videos with revenue
    const videosWithRevenue = await db
      .select()
      .from(nftShares)
      .where(gt(nftShares.revenue, "0"));

    console.log(`[Cron] Found ${videosWithRevenue.length} videos with revenue`);

    let totalDistributed = 0;
    let totalTransactions = 0;

    for (const video of videosWithRevenue) {
      // Get all shareholders for this video
      const shareholders = await db
        .select()
        .from(holdings)
        .where(eq(holdings.videoId, video.videoId));

      if (shareholders.length === 0) continue;

      // Calculate dividend per share
      const totalShares = shareholders.reduce(
        (sum, h) => sum + Number(h.quantity),
        0
      );
      const revenueAmount = parseFloat(video.revenue || "0");
      const dividendPerShare = revenueAmount / totalShares;

      console.log(
        `[Cron] Video ${video.videoId}: ${revenueAmount} USDC / ${totalShares} shares = ${dividendPerShare} per share`
      );

      // Distribute dividends to each shareholder
      for (const shareholder of shareholders) {
        const dividendAmount = (
          dividendPerShare * Number(shareholder.quantity)
        ).toString();

        // Create dividend transaction
        await db.insert(transactions).values({
          userId: shareholder.userId,
          videoId: video.videoId,
          transactionType: "dividend",
          amount: dividendAmount,
          status: "confirmed",
        });

        totalDistributed += parseFloat(dividendAmount);
        totalTransactions++;

        console.log(
          `[Cron] Distributed ${dividendAmount} USDC to user ${shareholder.userId}`
        );
      }

      // Reset revenue for next period
      await db
        .update(nftShares)
        .set({
          revenue: "0",
        })
        .where(eq(nftShares.videoId, video.videoId));
    }

    console.log(
      `[Cron] Dividend distribution completed: ${totalTransactions} transactions, ${totalDistributed} USDC distributed`
    );

    return res.json({
      success: true,
      videosProcessed: videosWithRevenue.length,
      transactionsCreated: totalTransactions,
      totalDistributed,
    });
  } catch (error) {
    console.error("[Cron] Error during dividend distribution:", error);
    return res.status(500).json({
      error: "Dividend distribution failed",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

/**
 * Health check endpoint for cron jobs
 */
router.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default router;
