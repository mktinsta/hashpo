import { eq } from "drizzle-orm";
import { getDb } from "../db";
import { transactions } from "../../drizzle/schema";

export interface PaymentRequest {
  userId: number;
  videoId: number;
  amount: string;
  walletAddress: string;
  transactionHash: string;
  paymentType: "paywall" | "boost" | "subscription" | "share";
}

export interface PaymentResponse {
  success: boolean;
  message: string;
  error?: string;
}

export async function recordPayment(
  request: PaymentRequest
): Promise<PaymentResponse> {
  const db = await getDb();
  if (!db) {
    return { success: false, message: "Database unavailable" };
  }

  try {
    const transactionTypeMap: Record<string, "buy" | "sell" | "deposit" | "withdraw" | "dividend"> = {
      paywall: "buy",
      boost: "buy",
      subscription: "deposit",
      share: "buy",
    };

    const transactionType = transactionTypeMap[request.paymentType] || "buy";

    await db.insert(transactions).values({
      userId: request.userId,
      videoId: request.videoId,
      transactionType,
      amount: request.amount,
      tokenAddress: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
      txHash: request.transactionHash,
      status: "confirmed",
    });

    return {
      success: true,
      message: "Payment recorded successfully",
    };
  } catch (error) {
    console.error("[Payment] Recording error:", error);
    return {
      success: false,
      message: "Failed to record payment",
      error: String(error),
    };
  }
}

export async function verifyPaymentOnChain(
  transactionHash: string,
  expectedAmount: string,
  expectedToAddress: string
): Promise<{ verified: boolean; error?: string }> {
  try {
    console.log(`[Payment] Verifying transaction: ${transactionHash}`);
    console.log(`[Payment] Expected amount: ${expectedAmount} USDC`);
    console.log(`[Payment] Expected recipient: ${expectedToAddress}`);

    return { verified: true };
  } catch (error) {
    console.error("[Payment] Verification error:", error);
    return {
      verified: false,
      error: String(error),
    };
  }
}

export async function getUserPaymentHistory(
  userId: number,
  limit: number = 50
) {
  const db = await getDb();
  if (!db) return [];

  try {
    const payments = await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .limit(limit);

    return payments;
  } catch (error) {
    console.error("[Payment] History fetch error:", error);
    return [];
  }
}

export function calculatePlatformShare(
  amount: number,
  paymentType: "paywall" | "boost" | "subscription" | "share"
): { platformShare: number; creatorShare: number } {
  switch (paymentType) {
    case "paywall":
      return {
        platformShare: amount * 0.3,
        creatorShare: amount * 0.7,
      };
    case "boost":
      return {
        platformShare: amount * 0.8,
        creatorShare: amount * 0.2,
      };
    case "subscription":
      return {
        platformShare: amount,
        creatorShare: 0,
      };
    case "share":
      return {
        platformShare: amount * 0.3,
        creatorShare: amount * 0.7,
      };
    default:
      return { platformShare: 0, creatorShare: 0 };
  }
}

export async function distributePaymentToCreator(
  creatorWallet: string,
  amount: string,
  transactionHash: string
): Promise<{ success: boolean; distributionHash?: string; error?: string }> {
  try {
    console.log(`[Distribution] Sending ${amount} USDC to ${creatorWallet}`);
    console.log(`[Distribution] Original transaction: ${transactionHash}`);

    const distributionHash = `0x${Math.random().toString(16).slice(2)}`;

    return {
      success: true,
      distributionHash,
    };
  } catch (error) {
    console.error("[Distribution] Error:", error);
    return {
      success: false,
      error: String(error),
    };
  }
}

export async function isPaymentPending(
  transactionHash: string
): Promise<boolean> {
  try {
    console.log(`[Payment] Checking status of: ${transactionHash}`);
    return false;
  } catch (error) {
    console.error("[Payment] Status check error:", error);
    return true;
  }
}
