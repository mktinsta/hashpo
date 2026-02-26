import axios from "axios";

export interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  price: number;
  priceChange24h: number;
  marketCap: number;
  volume24h: number;
  image: string;
}

export interface StockPrice {
  symbol: string;
  price: number;
  priceChange: number;
  priceChangePercent: number;
  timestamp: string;
}

export interface VideoSharePrice {
  videoId: number;
  ticker: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  holders: number;
}

export class MarketDataService {
  private coingeckoBaseUrl = "https://api.coingecko.com/api/v3";
  private alphaVantageBaseUrl = "https://www.alphavantage.co/query";
  private alphaVantageKey = process.env.ALPHA_VANTAGE_API_KEY || "demo";

  /**
   * Get crypto prices from CoinGecko (Free tier)
   */
  async getCryptoPrices(ids: string[] = ["bitcoin", "ethereum"]): Promise<CryptoPrice[]> {
    try {
      const response = await axios.get(`${this.coingeckoBaseUrl}/simple/price`, {
        params: {
          ids: ids.join(","),
          vs_currencies: "usd",
          include_market_cap: true,
          include_24hr_vol: true,
          include_24hr_change: true,
          include_last_updated_at: true,
        },
      });

      const data = response.data;
      return ids.map((id) => ({
        id,
        symbol: id.substring(0, 3).toUpperCase(),
        name: id.charAt(0).toUpperCase() + id.slice(1),
        price: data[id]?.usd || 0,
        priceChange24h: data[id]?.usd_24h_change || 0,
        marketCap: data[id]?.usd_market_cap || 0,
        volume24h: data[id]?.usd_24h_vol || 0,
        image: `https://assets.coingecko.com/coins/images/${id}.png`,
      }));
    } catch (error) {
      console.error("[MarketDataService] Error fetching crypto prices:", error);
      return [];
    }
  }

  /**
   * Get crypto market data with more details
   */
  async getCryptoDetails(id: string): Promise<any> {
    try {
      const response = await axios.get(`${this.coingeckoBaseUrl}/coins/${id}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
        },
      });

      return response.data;
    } catch (error) {
      console.error("[MarketDataService] Error fetching crypto details:", error);
      return null;
    }
  }

  /**
   * Get stock price from Alpha Vantage (Free tier: 25 requests/day)
   */
  async getStockPrice(symbol: string): Promise<StockPrice | null> {
    try {
      const response = await axios.get(this.alphaVantageBaseUrl, {
        params: {
          function: "GLOBAL_QUOTE",
          symbol,
          apikey: this.alphaVantageKey,
        },
      });

      const quote = response.data["Global Quote"];
      if (!quote || !quote.symbol) {
        return null;
      }

      return {
        symbol: quote.symbol,
        price: parseFloat(quote["05. price"]),
        priceChange: parseFloat(quote["09. change"]),
        priceChangePercent: parseFloat(quote["10. change percent"].replace("%", "")),
        timestamp: quote["07. latest trading day"],
      };
    } catch (error) {
      console.error("[MarketDataService] Error fetching stock price:", error);
      return null;
    }
  }

  /**
   * Get multiple stock prices
   */
  async getStockPrices(symbols: string[]): Promise<StockPrice[]> {
    const prices: StockPrice[] = [];

    for (const symbol of symbols) {
      const price = await this.getStockPrice(symbol);
      if (price) {
        prices.push(price);
      }
      // Rate limit: 5 requests per minute
      await new Promise((resolve) => setTimeout(resolve, 12000));
    }

    return prices;
  }

  /**
   * Get trending cryptocurrencies
   */
  async getTrendingCryptos(): Promise<CryptoPrice[]> {
    try {
      const response = await axios.get(`${this.coingeckoBaseUrl}/search/trending`);

      return response.data.coins.slice(0, 10).map((coin: any) => ({
        id: coin.item.id,
        symbol: coin.item.symbol.toUpperCase(),
        name: coin.item.name,
        price: coin.item.data.price,
        priceChange24h: coin.item.data.price_change_percentage_24h?.usd || 0,
        marketCap: 0,
        volume24h: 0,
        image: coin.item.large,
      }));
    } catch (error) {
      console.error("[MarketDataService] Error fetching trending cryptos:", error);
      return [];
    }
  }

  /**
   * Mock video share prices (would be fetched from DEX in production)
   */
  async getVideoSharePrices(videoIds: number[]): Promise<VideoSharePrice[]> {
    // In production, this would fetch from Uniswap V4 or another DEX
    return videoIds.map((id) => ({
      videoId: id,
      ticker: `VSH${id}`,
      price: Math.random() * 100 + 10,
      priceChange24h: (Math.random() - 0.5) * 20,
      volume24h: Math.random() * 50000,
      holders: Math.floor(Math.random() * 1000),
    }));
  }

  /**
   * Compare two cryptocurrencies
   */
  async compareCryptos(id1: string, id2: string): Promise<any> {
    const prices = await this.getCryptoPrices([id1, id2]);
    const details = await Promise.all([
      this.getCryptoDetails(id1),
      this.getCryptoDetails(id2),
    ]);

    return {
      comparison: prices,
      details,
    };
  }
}

export const marketDataService = new MarketDataService();
