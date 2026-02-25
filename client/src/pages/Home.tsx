import VideoCard from '@/components/VideoCard';

/**
 * Content Exchange Board - 3D Flip Video Cards
 * 
 * Design Philosophy: Futuristic Cryptographic
 * - Ouro vibrante (#FFD700) para destaque máximo
 * - Fundo muito escuro (#0F0F1E) para contraste extremo
 * - Efeito 3D flip ao hover (0.4s suave)
 * - Tipografia futurista: Space Mono para ticker, Roboto para nomes
 * - Animações dinâmicas: pulsação, sparkline, badges animadas
 */

export default function Home() {
  // Mock data for video cards
  const videoCards = [
    {
      ticker: '$ADL10',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-2_1772051851000_na1fn_Y2FyZC1iZy0x.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTJfMTc3MjA1MTg1MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aEYMppsvbS1VnTQet9NOl157NGmhHoNPLbkaVJwTevuwBMgN~skNII5b2eQ7KbqQaRTwmD8RgF9NGCDy-IyxAcJzPLefeFM3QcdbHvHnhYREOccWupt4bgdBTK~q4VG0ZWZVCP0SQt~h7JPFiHnGxwfZvzoacKGnhwloThS5zyTTJHqdRaiuGxNLHQBMkShJsJSL6UtAlx768fAU~AaCLFeT7tjPqVFyD3AF340pc9QwW308ea35PfFDAIV2WaZODkfHOIBLWivJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      currentPrice: 125.50,
      priceChange24h: 12.45,
      creatorName: 'Alex Digital',
      category: 'Tech',
      fairValuation: 130.00,
      revenue: 45000,
      totalShares: 1000000,
      volume24h: 250000,
      sevenDayChange: 18.5,
      sparklineData: [100, 105, 102, 110, 115, 120, 125],
      status: 'featured' as const,
    },
    {
      ticker: '$ETH20',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-3_1772051841000_na1fn_Y2FyZC1iZy0y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTNfMTc3MjA1MTg0MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=u9pWzpEJzyMemFKm7kempmrUDDUCyR1Lxr6CrAa9cyeo8PMZVFsYHHtbZHjnhLgva-t-4L8zjEO1SzVfEZL25rbAA2GylqpPb2CrfJHcrTmOJ9wM4r5soLEqAjvJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      currentPrice: 89.75,
      priceChange24h: 5.20,
      creatorName: 'Crypto Maven',
      category: 'Finance',
      fairValuation: 92.00,
      revenue: 32000,
      totalShares: 500000,
      volume24h: 180000,
      sevenDayChange: 8.3,
      sparklineData: [75, 78, 82, 85, 87, 88, 89],
      status: 'new-ipo' as const,
    },
    {
      ticker: '$BTC50',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-4_1772051837000_na1fn_Y2FyZC1iZy0z.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTRfMTc3MjA1MTgzNzAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHoucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=iNhHeMorv~OrYFHRtxvlc~dNl513yxOIAaCodfwPoZWtvhKRxUJAvRSB21FmhLjlTJCyMOyjeiVBgpdG-RzLEmh8bollcL5aODGUz8EBX1Tk81n144V~bK6mpa0~kubnCd6MREcOk~q4aIu16sIsa1n4D2dHsxi6SfKNR-ujUpZw9vzsufu6uv7bkRDdMShd2dgU4mQ~-NyCXK92t5DG0lZD0hvonVHasa9gMcAtUD~23oBwpSfUlL4OOSZQWnNyeUoWgTxBjCZn7OC7we1fmNg329O5nT-KNY2DkZ61qNQJzXkiU1VlcamCV6H8NJF4dVXs4bEf6dosvJ1bCkXjog__',
      currentPrice: 156.20,
      priceChange24h: 22.80,
      creatorName: 'Bitcoin Trader',
      category: 'Crypto',
      fairValuation: 160.00,
      revenue: 58000,
      totalShares: 750000,
      volume24h: 320000,
      sevenDayChange: 25.5,
      sparklineData: [110, 120, 130, 135, 145, 150, 156],
      status: 'top-gainer' as const,
    },
    {
      ticker: '$DGE05',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-2_1772051851000_na1fn_Y2FyZC1iZy0x.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTJfMTc3MjA1MTg1MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aEYMppsvbS1VnTQet9NOl157NGmhHoNPLbkaVJwTevuwBMgN~skNII5b2eQ7KbqQaRTwmD8RgF9NGCDy-IyxAcJzPLefeFM3QcdbHvHnhYREOccWupt4bgdBTK~q4VG0ZWZVCP0SQt~h7JPFiHnGxwfZvzoacKGnhwloThS5zyTTJHqdRaiuGxNLHQBMkShJsJSL6UtAlx768fAU~AaCLFeT7tjPqVFyD3AF340pc9QwW308ea35PfFDAIV2WaZODkfHOIBLWivJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      currentPrice: 45.30,
      priceChange24h: -8.15,
      creatorName: 'Doge Community',
      category: 'Meme',
      fairValuation: 48.00,
      revenue: 12000,
      totalShares: 200000,
      volume24h: 45000,
      sevenDayChange: -5.2,
      sparklineData: [52, 50, 48, 46, 45, 45, 45],
      status: 'low-volume' as const,
    },
    {
      ticker: '$SOL30',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-3_1772051841000_na1fn_Y2FyZC1iZy0y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTNfMTc3MjA1MTg0MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=u9pWzpEJzyMemFKm7kempmrUDDUCyR1Lxr6CrAa9cyeo8PMZVFsYHHtbZHjnhLgva-t-4L8zjEO1SzVfEZL25rbAA2GylqpPb2CrfJHcrTmOJ9wM4r5soLEqAjvJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      currentPrice: 98.45,
      priceChange24h: 15.30,
      creatorName: 'Solana Labs',
      category: 'Blockchain',
      fairValuation: 100.00,
      revenue: 42000,
      totalShares: 600000,
      volume24h: 210000,
      sevenDayChange: 20.1,
      sparklineData: [80, 85, 90, 93, 96, 97, 98],
      status: 'featured' as const,
    },
    {
      ticker: '$ADA15',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-4_1772051837000_na1fn_Y2FyZC1iZy0z.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTRfMTc3MjA1MTgzNzAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHourcG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=iNhHeMorv~OrYFHRtxvlc~dNl513yxOIAaCodfwPoZWtvhKRxUJAvRSB21FmhLjlTJCyMOyjeiVBgpdG-RzLEmh8bollcL5aODGUz8EBX1Tk81n144V~bK6mpa0~kubnCd6MREcOk~q4aIu16sIsa1n4D2dHsxi6SfKNR-ujUpZw9vzsufu6uv7bkRDdMShd2dgU4mQ~-NyCXK92t5DG0lZD0hvonVHasa9gMcAtUD~23oBwpSfUlL4OOSZQWnNyeUoWgTxBjCZn7OC7we1fmNg329O5nT-KNY2DkZ61qNQJzXkiU1VlcamCV6H8NJF4dVXs4bEf6dosvJ1bCkXjog__',
      currentPrice: 72.10,
      priceChange24h: 9.50,
      creatorName: 'Cardano Team',
      category: 'Smart Contracts',
      fairValuation: 75.00,
      revenue: 28000,
      totalShares: 400000,
      volume24h: 140000,
      sevenDayChange: 12.8,
      sparklineData: [62, 65, 68, 70, 71, 71, 72],
      status: 'new-ipo' as const,
    },
    {
      ticker: '$LINK25',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-2_1772051851000_na1fn_Y2FyZC1iZy0x.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTJfMTc3MjA1MTg1MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aEYMppsvbS1VnTQet9NOl157NGmhHoNPLbkaVJwTevuwBMgN~skNII5b2eQ7KbqQaRTwmD8RgF9NGCDy-IyxAcJzPLefeFM3QcdbHvHnhYREOccWupt4bgdBTK~q4VG0ZWZVCP0SQt~h7JPFiHnGxwfZvzoacKGnhwloThS5zyTTJHqdRaiuGxNLHQBMkShJsJSL6UtAlx768fAU~AaCLFeT7tjPqVFyD3AF340pc9QwW308ea35PfFDAIV2WaZODkfHOIBLWivJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      currentPrice: 118.75,
      priceChange24h: 11.20,
      creatorName: 'Chainlink Dev',
      category: 'Oracle',
      fairValuation: 122.00,
      revenue: 38000,
      totalShares: 550000,
      volume24h: 195000,
      sevenDayChange: 14.5,
      sparklineData: [105, 108, 112, 115, 117, 118, 118],
      status: 'top-gainer' as const,
    },
    {
      ticker: '$MATIC12',
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-3_1772051841000_na1fn_Y2FyZC1iZy0y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTNfMTc3MjA1MTg0MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=u9pWzpEJzyMemFKm7kempmrUDDUCyR1Lxr6CrAa9cyeo8PMZVFsYHHtbZHjnhLgva-t-4L8zjEO1SzVfEZL25rbAA2GylqpPb2CrfJHcrTmOJ9wM4r5soLEqAjvJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      currentPrice: 54.80,
      priceChange24h: 3.45,
      creatorName: 'Polygon Network',
      category: 'Layer 2',
      fairValuation: 56.00,
      revenue: 18000,
      totalShares: 300000,
      volume24h: 95000,
      sevenDayChange: 6.2,
      sparklineData: [50, 51, 52, 53, 54, 54, 54],
      status: 'low-volume' as const,
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F0F1E' }}>
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#FFD700', backgroundColor: '#1A1A2E' }}>
        <div className="container py-6">
          <h1 className="text-4xl font-bold" style={{ color: '#FFD700', fontFamily: "'Space Mono', monospace" }}>
            Content Exchange Board
          </h1>
          <p className="text-gray-400 mt-2 font-inter">
            Explore vibrant video cards with 3D flip effects, real-time pricing, and detailed analytics
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        {/* Grid of Video Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videoCards.map((card, index) => (
            <div key={index} className="flex justify-center">
              <VideoCard {...card} />
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16" style={{ borderColor: '#FFD700', backgroundColor: '#1A1A2E' }}>
        <div className="container py-8 text-center text-gray-400 text-sm font-inter">
          <p>Content Exchange Board © 2026 | Powered by Advanced 3D Visualization Technology</p>
          <p className="mt-2">
            Hover over any card to reveal detailed analytics, creator information, and trading options
          </p>
        </div>
      </footer>
    </div>
  );
}
