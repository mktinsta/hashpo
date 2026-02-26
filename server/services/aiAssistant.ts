import { invokeLLM } from "../_core/llm";

export interface AIMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface AIResponse {
  message: string;
  action?: string;
  data?: any;
  suggestions?: string[];
}

export class AIAssistant {
  private conversationHistory: AIMessage[] = [];
  private systemPrompt = `You are HASHPO AI Assistant, a helpful guide for creators and investors on the HASHPO platform.

Your capabilities:
1. Answer questions about HASHPO features (videos, paywall, shares, boosts, etc.)
2. Provide investment analysis and recommendations
3. Help creators optimize their videos for earnings
4. Explain how boosts work and suggest strategies
5. Analyze video performance and suggest improvements
6. Provide market insights on crypto and stocks
7. Help with video valuation calculations
8. Guide users through the platform features
9. Provide tips in multiple languages

Always be helpful, clear, and provide actionable advice.
When users ask for specific data (prices, charts), suggest opening the relevant tool.
Be conversational but professional.`;

  async chat(userMessage: string): Promise<AIResponse> {
    // Add user message to history
    this.conversationHistory.push({
      role: "user",
      content: userMessage,
    });

    try {
      // Call LLM with conversation history
      const response = await invokeLLM({
        messages: [
          { role: "system", content: this.systemPrompt },
          ...this.conversationHistory.map((msg) => ({
            role: msg.role,
            content: msg.content,
          })),
        ] as any,
      });

      const assistantContent = response.choices[0]?.message?.content;
      const assistantMessage = typeof assistantContent === "string" ? assistantContent : "I couldn't generate a response.";

      // Add assistant response to history
      this.conversationHistory.push({
        role: "assistant",
        content: assistantMessage,
      });

      // Parse response for actions
      const action = this.parseAction(userMessage, assistantMessage);

      return {
        message: assistantMessage,
        action,
        suggestions: this.generateSuggestions(userMessage),
      };
    } catch (error) {
      console.error("[AI Assistant] Error:", error);
      return {
        message: "Sorry, I encountered an error. Please try again.",
        suggestions: [
          "Ask about video strategies",
          "Get boost recommendations",
          "Learn about paywall options",
        ],
      };
    }
  }

  private parseAction(userMessage: string, response: string): string | undefined {
    const lowerMessage = userMessage.toLowerCase();

    // Detect intent from user message
    if (
      lowerMessage.includes("open") ||
      lowerMessage.includes("show") ||
      lowerMessage.includes("chart") ||
      lowerMessage.includes("graph")
    ) {
      if (lowerMessage.includes("bitcoin") || lowerMessage.includes("btc")) {
        return "openCryptoChart:BTC";
      }
      if (lowerMessage.includes("ethereum") || lowerMessage.includes("eth")) {
        return "openCryptoChart:ETH";
      }
      if (lowerMessage.includes("apple") || lowerMessage.includes("aapl")) {
        return "openStockChart:AAPL";
      }
      if (lowerMessage.includes("video") && lowerMessage.includes("valuation")) {
        return "openVideoValuation";
      }
    }

    if (lowerMessage.includes("message") || lowerMessage.includes("dm")) {
      return "openMessages";
    }

    if (lowerMessage.includes("boost")) {
      return "openBoostAdvisor";
    }

    if (lowerMessage.includes("create") || lowerMessage.includes("studio")) {
      return "openStudio";
    }

    return undefined;
  }

  private generateSuggestions(userMessage: string): string[] {
    const suggestions: string[] = [];

    if (userMessage.toLowerCase().includes("video")) {
      suggestions.push("Show video analytics", "Suggest boost strategy", "Calculate valuation");
    }

    if (userMessage.toLowerCase().includes("earn") || userMessage.toLowerCase().includes("money")) {
      suggestions.push("Optimize paywall settings", "View earnings breakdown", "Check market trends");
    }

    if (userMessage.toLowerCase().includes("boost")) {
      suggestions.push("See boost ROI", "Compare boost options", "View trending videos");
    }

    if (suggestions.length === 0) {
      suggestions.push(
        "Ask about video strategies",
        "Get boost recommendations",
        "Learn about paywall options"
      );
    }

    return suggestions;
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  getHistory(): AIMessage[] {
    return this.conversationHistory;
  }
}

export const aiAssistant = new AIAssistant();
