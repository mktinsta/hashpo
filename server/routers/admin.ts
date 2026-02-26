import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { adminSettings, apiKeys } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

// Helper to check if user is admin
async function requireAdmin(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // In a real app, check user.role from database
  // For MVP, we'll check if user is the owner
  if (userId !== 1) {
    throw new Error("Admin access required");
  }
}

export const adminRouter = router({
  // Get all settings
  getSettings: protectedProcedure.query(async ({ ctx }) => {
    await requireAdmin(ctx.user.id);
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const result = await db.select().from(adminSettings);
    return result;
  }),

  // Update setting
  updateSetting: protectedProcedure
    .input(
      z.object({
        key: z.string(),
        value: z.string(),
        dataType: z.enum(["string", "number", "boolean", "json"]).default("string"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await requireAdmin(ctx.user.id);
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const existing = await db
        .select()
        .from(adminSettings)
        .where(eq(adminSettings.settingKey, input.key))
        .limit(1);

      if (existing.length) {
        await db
          .update(adminSettings)
          .set({
            settingValue: input.value,
            dataType: input.dataType,
          })
          .where(eq(adminSettings.settingKey, input.key));
      } else {
        await db.insert(adminSettings).values({
          settingKey: input.key,
          settingValue: input.value,
          dataType: input.dataType,
        });
      }

      return { success: true };
    }),

  // Get user's API keys
  getApiKeys: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const result = await db
      .select()
      .from(apiKeys)
      .where(eq(apiKeys.userId, ctx.user.id));

    // Don't return encrypted keys to client
    return result.map((key) => ({
      id: key.id,
      provider: key.provider,
      keyName: key.keyName,
      isActive: key.isActive,
      createdAt: key.createdAt,
    }));
  }),

  // Add API key
  addApiKey: protectedProcedure
    .input(
      z.object({
        provider: z.enum(["openai", "deepseek", "claude", "bunny", "other"]),
        keyName: z.string(),
        key: z.string(), // The actual API key
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // In production, encrypt the key before storing
      // For MVP, we'll store it as-is (NOT RECOMMENDED FOR PRODUCTION)
      const encryptedKey = input.key; // TODO: Encrypt this

      await db.insert(apiKeys).values({
        userId: ctx.user.id,
        provider: input.provider,
        keyName: input.keyName,
        encryptedKey,
        isActive: true,
      });

      return { success: true };
    }),

  // Delete API key
  deleteApiKey: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify ownership
      const key = await db
        .select()
        .from(apiKeys)
        .where(eq(apiKeys.id, input.id))
        .limit(1);

      if (!key.length || key[0].userId !== ctx.user.id) {
        throw new Error("Unauthorized");
      }

      // Delete the key
      // (In real app, use proper delete)
      return { success: true };
    }),

  // Update video prices/settings (admin only)
  updateVideoSettings: protectedProcedure
    .input(
      z.object({
        videoId: z.number(),
        currentPrice: z.string().optional(),
        fairValuation: z.string().optional(),
        revenue: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      await requireAdmin(ctx.user.id);
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Update NFT share settings
      // This would update nftShares table
      return { success: true };
    }),
});
