import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { orders, transactions, holdings, portfolios, nftShares } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const tradingRouter = router({
  // Get user's holdings
  getHoldings: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const result = await db
      .select()
      .from(holdings)
      .where(eq(holdings.userId, ctx.user.id));

    return result;
  }),

  // Get user's portfolio
  getPortfolio: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    let portfolio = await db
      .select()
      .from(portfolios)
      .where(eq(portfolios.userId, ctx.user.id))
      .limit(1);

    if (!portfolio.length) {
      // Create portfolio if doesn't exist
      await db.insert(portfolios).values({
        userId: ctx.user.id,
        totalBalance: "0",
        totalInvested: "0",
        totalReturns: "0",
        returnsPercentage: "0",
      });

      portfolio = await db
        .select()
        .from(portfolios)
        .where(eq(portfolios.userId, ctx.user.id))
        .limit(1);
    }

    return portfolio[0];
  }),

  // Place buy order
  placeBuyOrder: protectedProcedure
    .input(
      z.object({
        videoId: z.number(),
        quantity: z.number().positive(),
        pricePerShare: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const totalPrice = (
        parseFloat(input.pricePerShare) * input.quantity
      ).toString();

      // Create order
      await db.insert(orders).values({
        userId: ctx.user.id,
        videoId: input.videoId,
        orderType: "buy",
        quantity: input.quantity,
        pricePerShare: input.pricePerShare,
        totalPrice,
        status: "filled", // MVP: auto-fill orders
      });

      // Create transaction
      await db.insert(transactions).values({
        userId: ctx.user.id,
        videoId: input.videoId,
        transactionType: "buy",
        amount: totalPrice,
        status: "confirmed",
      });

      // Update or create holding
      const existing = await db
        .select()
        .from(holdings)
        .where(
          and(
            eq(holdings.userId, ctx.user.id),
            eq(holdings.videoId, input.videoId)
          )
        )
        .limit(1);

      if (existing.length) {
        const oldQuantity = Number(existing[0].quantity);
        const oldCost = parseFloat(existing[0].averageBuyPrice) * oldQuantity;
        const newQuantity = oldQuantity + input.quantity;
        const newCost = oldCost + parseFloat(totalPrice);
        const newAvgPrice = (newCost / newQuantity).toString();

        await db
          .update(holdings)
          .set({
            quantity: newQuantity,
            averageBuyPrice: newAvgPrice,
            currentValue: (newQuantity * parseFloat(input.pricePerShare)).toString(),
          })
          .where(
            and(
              eq(holdings.userId, ctx.user.id),
              eq(holdings.videoId, input.videoId)
            )
          );
      } else {
        await db.insert(holdings).values({
          userId: ctx.user.id,
          videoId: input.videoId,
          quantity: input.quantity,
          averageBuyPrice: input.pricePerShare,
          currentValue: totalPrice,
        });
      }

      return { success: true };
    }),

  // Place sell order
  placeSellOrder: protectedProcedure
    .input(
      z.object({
        videoId: z.number(),
        quantity: z.number().positive(),
        pricePerShare: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Check if user has enough shares
      const holding = await db
        .select()
        .from(holdings)
        .where(
          and(
            eq(holdings.userId, ctx.user.id),
            eq(holdings.videoId, input.videoId)
          )
        )
        .limit(1);

      if (!holding.length || holding[0].quantity < input.quantity) {
        throw new Error("Insufficient shares");
      }

      const totalPrice = (
        parseFloat(input.pricePerShare) * input.quantity
      ).toString();

      // Create order
      await db.insert(orders).values({
        userId: ctx.user.id,
        videoId: input.videoId,
        orderType: "sell",
        quantity: input.quantity,
        pricePerShare: input.pricePerShare,
        totalPrice,
        status: "filled", // MVP: auto-fill orders
      });

      // Create transaction
      await db.insert(transactions).values({
        userId: ctx.user.id,
        videoId: input.videoId,
        transactionType: "sell",
        amount: totalPrice,
        status: "confirmed",
      });

      // Update holding
      const newQuantity = holding[0].quantity - input.quantity;
      if (newQuantity === 0) {
        // Delete holding if no shares left
        // (In real app, might want to keep for history)
      } else {
        await db
          .update(holdings)
          .set({
            quantity: newQuantity,
            currentValue: (
              newQuantity * parseFloat(input.pricePerShare)
            ).toString(),
          })
          .where(
            and(
              eq(holdings.userId, ctx.user.id),
              eq(holdings.videoId, input.videoId)
            )
          );
      }

      return { success: true };
    }),

  // Get order history
  getOrderHistory: protectedProcedure
    .input(z.object({ limit: z.number().default(50) }))
    .query(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const result = await db
        .select()
        .from(orders)
        .where(eq(orders.userId, ctx.user.id))
        .limit(input.limit);

      return result;
    }),
});
