import { eq, and, gt } from "drizzle-orm";
import { getDb } from "../db";
import { paywallAccess } from "../../drizzle/schema";

export interface PaywallAccessRequest {
  videoId: number;
  userId: number;
  ipAddress: string;
  userAgent: string;
}

export interface PaywallAccessResponse {
  allowed: boolean;
  reason?: string;
  viewsRemaining?: number;
  expiresAt?: Date;
}

/**
 * Check if user can access paywall content
 * Rules:
 * - 24 hour access window
 * - 3 views maximum per purchase
 * - IP-based blocking for sharing
 */
export async function checkPaywallAccess(
  request: PaywallAccessRequest
): Promise<PaywallAccessResponse> {
  const db = await getDb();
  if (!db) {
    return { allowed: false, reason: "Database unavailable" };
  }

  try {
    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Find valid access record
    const accessRecords = await db
      .select()
      .from(paywallAccess)
      .where(
        and(
          eq(paywallAccess.videoId, request.videoId),
          eq(paywallAccess.userId, request.userId),
          gt(paywallAccess.expiresAt, now),
          gt(paywallAccess.viewCount, 0)
        )
      );

    if (accessRecords.length === 0) {
      return {
        allowed: false,
        reason: "No valid access. Please purchase to view.",
      };
    }

    const record = accessRecords[0];

    // Check IP match (prevent sharing)
    if (record.ipAddress !== request.ipAddress) {
      return {
        allowed: false,
        reason: "IP address mismatch. Access blocked to prevent sharing.",
      };
    }

    // Check views remaining
    if (record.viewCount <= 0) {
      return {
        allowed: false,
        reason: "View limit exceeded (3 views maximum)",
      };
    }

    // Decrement view count
    await db
      .update(paywallAccess)
      .set({ viewCount: record.viewCount - 1 })
      .where(eq(paywallAccess.id, record.id));

    return {
      allowed: true,
      viewsRemaining: record.viewCount - 1,
      expiresAt: record.expiresAt,
    };
  } catch (error) {
    console.error("[Paywall] Access check error:", error);
    return { allowed: false, reason: "Access check failed" };
  }
}

/**
 * Grant paywall access after payment
 */
export async function grantPaywallAccess(
  videoId: number,
  userId: number,
  ipAddress: string,
  userAgent: string
): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours

    await db.insert(paywallAccess).values({
      videoId,
      userId,
      ipAddress,
      userAgent,
      viewCount: 3, // 3 views allowed
      expiresAt,
      createdAt: now,
      updatedAt: now,
    });

    return true;
  } catch (error) {
    console.error("[Paywall] Grant access error:", error);
    return false;
  }
}

/**
 * Revoke access (for refunds or violations)
 */
export async function revokePaywallAccess(
  videoId: number,
  userId: number
): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db
      .delete(paywallAccess)
      .where(
        and(
          eq(paywallAccess.videoId, videoId),
          eq(paywallAccess.userId, userId)
        )
      );

    return true;
  } catch (error) {
    console.error("[Paywall] Revoke access error:", error);
    return false;
  }
}

/**
 * Check if IP is suspicious (multiple users from same IP)
 */
export async function checkSuspiciousIP(
  ipAddress: string
): Promise<{ suspicious: boolean; userCount: number }> {
  const db = await getDb();
  if (!db) return { suspicious: false, userCount: 0 };

  try {
    const records = await db
      .select()
      .from(paywallAccess)
      .where(eq(paywallAccess.ipAddress, ipAddress));

    // If more than 5 different users from same IP in 24h, flag as suspicious
    const uniqueUsers = new Set(records.map((r) => r.userId));
    const suspicious = uniqueUsers.size > 5;

    return { suspicious, userCount: uniqueUsers.size };
  } catch (error) {
    console.error("[Paywall] IP check error:", error);
    return { suspicious: false, userCount: 0 };
  }
}
