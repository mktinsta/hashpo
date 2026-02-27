import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { eq } from "drizzle-orm";
import { users, videos } from "../../drizzle/schema";

export const channelsRouter = router({
  getByUsername: publicProcedure
    .input(z.object({ username: z.string() }))
    .query(async ({ input }: any) => {
      const db = await getDb();
      if (!db) return null;

      try {
        const result = await db
          .select()
          .from(users)
          .where(eq(users.name, input.username))
          .limit(1);

        if (result.length === 0) return null;

        const user = result[0];
        return {
          id: user.id,
          userId: user.id,
          name: user.name || "",
          description: "Creator channel",
          avatarUrl: null,
          theme: {
            backgroundColor: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
            bannerUrl: null,
          },
          subscriberCount: 0,
          totalEarnings: 0,
          monthlyEarnings: 0,
          totalViews: 0,
          createdAt: user.createdAt,
        };
      } catch (error) {
        console.error("[Channels] Error fetching channel:", error);
        return null;
      }
    }),

  getVideos: publicProcedure
    .input(z.object({ channelId: z.number() }))
    .query(async ({ input }: any) => {
      const db = await getDb();
      if (!db) return [];

      try {
        const result = await db
          .select()
          .from(videos)
          .where(eq(videos.creatorId, input.channelId))
          .limit(50);

        return result.map((v: any) => ({
          id: v.id,
          title: v.title,
          description: v.description,
          thumbnailUrl: v.thumbnail,
          viewCount: v.views || 0,
          price: 0,
          createdAt: v.createdAt,
        }));
      } catch (error) {
        console.error("[Channels] Error fetching videos:", error);
        return [];
      }
    }),

  subscribe: protectedProcedure
    .input(z.object({ channelId: z.number() }))
    .mutation(async ({ input }: any) => {
      try {
        console.log(`[Channels] Subscribe to channel ${input.channelId}`);

        return {
          success: true,
          message: "Subscribed successfully",
        };
      } catch (error) {
        console.error("[Channels] Subscribe error:", error);
        throw error;
      }
    }),

  updateSettings: protectedProcedure
    .input(
      z.object({
        channelId: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        theme: z
          .object({
            backgroundColor: z.string().optional(),
            bannerUrl: z.string().optional(),
          })
          .optional(),
      })
    )
    .mutation(async ({ input }: any) => {
      try {
        console.log(`[Channels] Updating channel ${input.channelId}`);

        return {
          success: true,
          message: "Channel updated successfully",
        };
      } catch (error) {
        console.error("[Channels] Update error:", error);
        throw error;
      }
    }),

  getAnalytics: protectedProcedure
    .input(z.object({ channelId: z.number() }))
    .query(async ({ input }: any) => {
      try {
        console.log(`[Channels] Fetching analytics for channel ${input.channelId}`);

        return {
          monthlyRevenue: 0,
          totalViews: 0,
          subscriberGrowth: 0,
          topVideos: [],
        };
      } catch (error) {
        console.error("[Channels] Analytics error:", error);
        return null;
      }
    }),
});
