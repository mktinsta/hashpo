import { router, publicProcedure } from "../_core/trpc";
import { z } from "zod";
import { aiAssistant } from "../services/aiAssistant";
import { marketDataService } from "../services/marketDataService";

export const aiRouter = router({
  // Chat with AI Assistant
  chat: publicProcedure
    .input(z.object({ message: z.string() }))
    .mutation(async ({ input }) => {
      try {
        const response = await aiAssistant.chat(input.message);
        return response;
      } catch (error) {
        console.error("[AI Router] Error:", error);
        return {
          message: "Sorry, I encountered an error. Please try again.",
          suggestions: ["Ask about video strategies", "Get boost recommendations"],
        };
      }
    }),

  // Get crypto prices
  getCryptoPrices: publicProcedure
    .input(z.object({ ids: z.array(z.string()).optional() }))
    .query(async ({ input }) => {
      const ids = input.ids || ["bitcoin", "ethereum"];
      return await marketDataService.getCryptoPrices(ids);
    }),

  // Get crypto details
  getCryptoDetails: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return await marketDataService.getCryptoDetails(input.id);
    }),

  // Get stock price
  getStockPrice: publicProcedure
    .input(z.object({ symbol: z.string() }))
    .query(async ({ input }) => {
      return await marketDataService.getStockPrice(input.symbol);
    }),

  // Get trending cryptos
  getTrendingCryptos: publicProcedure.query(async () => {
    return await marketDataService.getTrendingCryptos();
  }),

  // Compare two cryptos
  compareCryptos: publicProcedure
    .input(z.object({ id1: z.string(), id2: z.string() }))
    .query(async ({ input }) => {
      return await marketDataService.compareCryptos(input.id1, input.id2);
    }),

  // Get video share prices
  getVideoSharePrices: publicProcedure
    .input(z.object({ videoIds: z.array(z.number()) }))
    .query(async ({ input }) => {
      return await marketDataService.getVideoSharePrices(input.videoIds);
    }),

  // Clear chat history
  clearHistory: publicProcedure.mutation(() => {
    aiAssistant.clearHistory();
    return { success: true };
  }),
});
