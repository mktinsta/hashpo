import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { videos, nftShares } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export const videosRouter = router({
  // Get all published videos
  list: publicProcedure
    .input(
      z.object({
        limit: z.number().default(20),
        offset: z.number().default(0),
        category: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const result = await db
        .select()
        .from(videos)
        .where(eq(videos.isPublished, true))
        .limit(input.limit)
        .offset(input.offset);

      return result;
    }),

  // Get single video with NFT data
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const video = await db
        .select()
        .from(videos)
        .where(eq(videos.id, input.id))
        .limit(1);

      if (!video.length) return null;

      const nft = await db
        .select()
        .from(nftShares)
        .where(eq(nftShares.videoId, input.id))
        .limit(1);

      return {
        ...video[0],
        nft: nft[0] || null,
      };
    }),

  // Create video (creator only)
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(255),
        description: z.string().optional(),
        category: z.string().optional(),
        language: z.string().default("en"),
        isPaid: z.boolean().default(false),
        paymentType: z.enum(["free", "subscription", "ppv"]).default("free"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.insert(videos).values({
        creatorId: ctx.user.id,
        title: input.title,
        description: input.description,
        category: input.category,
        language: input.language,
        isPaid: input.isPaid,
        paymentType: input.paymentType,
        isPublished: false,
      });

      return { success: true };
    }),

  // Update video
  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        thumbnail: z.string().optional(),
        videoUrl: z.string().optional(),
        isPublished: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Verify ownership
      const video = await db
        .select()
        .from(videos)
        .where(eq(videos.id, input.id))
        .limit(1);

      if (!video.length || video[0].creatorId !== ctx.user.id) {
        throw new Error("Unauthorized");
      }

      await db
        .update(videos)
        .set({
          title: input.title,
          description: input.description,
          thumbnail: input.thumbnail,
          videoUrl: input.videoUrl,
          isPublished: input.isPublished,
        })
        .where(eq(videos.id, input.id));

      return { success: true };
    }),
});
