import VideoCard from '@/components/VideoCard';
import { useAuth } from '@/_core/hooks/useAuth';

/**
 * Content Exchange Board - Video + Market Hybrid
 * 
 * Design: Vibrante, Moderno, Profissional
 * Cores: Azul (#1677FF), Verde (#16C784), Vermelho (#E5533D), Dourado (#F5C542)
 * FRONT: Streaming video experience
 * BACK: Financial trading market
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  // Mock data for video cards - VIDEO + MARKET hybrid
  const videoCards = [
    {
      videoTitle: 'Bitcoin Surge: Market Analysis & Trading Tips',
      creatorName: 'Alex Digital',
      duration: '12:45',
      views: 125400,
      
      ticker: '$ADL10',
      currentPrice: 125.50,
      priceChange24h: 12.45,
      fairValuation: 130.00,
      revenue: 45000,
      totalShares: 1000000,
      volume24h: 250000,
      sevenDayChange: 18.5,
      sparklineData: [100, 105, 102, 110, 115, 120, 125],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-2_1772051851000_na1fn_Y2FyZC1iZy0x.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTJfMTc3MjA1MTg1MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aEYMppsvbS1VnTQet9NOl157NGmhHoNPLbkaVJwTevuwBMgN~skNII5b2eQ7KbqQaRTwmD8RgF9NGCDy-IyxAcJzPLefeFM3QcdbHvHnhYREOccWupt4bgdBTK~q4VG0ZWZVCP0SQt~h7JPFiHnGxwfZvzoacKGnhwloThS5zyTTJHqdRaiuGxNLHQBMkShJsJSL6UtAlx768fAU~AaCLFeT7tjPqVFyD3AF340pc9QwW308ea35PfFDAIV2WaZODkfHOIBLWivJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      status: 'featured' as const,
    },
    {
      videoTitle: 'Ethereum Smart Contracts Explained',
      creatorName: 'Crypto Maven',
      duration: '18:30',
      views: 89750,
      
      ticker: '$ETH20',
      currentPrice: 89.75,
      priceChange24h: 5.20,
      fairValuation: 92.00,
      revenue: 32000,
      totalShares: 500000,
      volume24h: 180000,
      sevenDayChange: 8.3,
      sparklineData: [75, 78, 82, 85, 87, 88, 89],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-3_1772051841000_na1fn_Y2FyZC1iZy0y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTNfMTc3MjA1MTg0MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=u9pWzpEJzyMemFKm7kempmrUDDUCyR1Lxr6CrAa9cyeo8PMZVFsYHHtbZHjnhLgva-t-4L8zjEO1SzVfEZL25rbAA2GylqpPb2CrfJHcrTmOJ9wM4r5soLEqAjvJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      status: 'new-ipo' as const,
    },
    {
      videoTitle: 'Bitcoin Reaches New ATH - Live Reaction',
      creatorName: 'Bitcoin Trader',
      duration: '8:15',
      views: 156200,
      
      ticker: '$BTC50',
      currentPrice: 156.20,
      priceChange24h: 22.80,
      fairValuation: 160.00,
      revenue: 58000,
      totalShares: 750000,
      volume24h: 320000,
      sevenDayChange: 25.5,
      sparklineData: [110, 120, 130, 135, 145, 150, 156],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-4_1772051837000_na1fn_Y2FyZC1iZy0z.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTRfMTc3MjA1MTgzNzAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHourcG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=iNhHeMorv~OrYFHRtxvlc~dNl513yxOIAaCodfwPoZWtvhKRxUJAvRSB21FmhLjlTJCyMOyjeiVBgpdG-RzLEmh8bollcL5aODGUz8EBX1Tk81n144V~bK6mpa0~kubnCd6MREcOk~q4aIu16sIsa1n4D2dHsxi6SfKNR-ujUpZw9vzsufu6uv7bkRDdMShd2dgU4mQ~-NyCXK92t5DG0lZD0hvonVHasa9gMcAtUD~23oBwpSfUlL4OOSZQWnNyeUoWgTxBjCZn7OC7we1fmNg329O5nT-KNY2DkZ61qNQJzXkiU1VlcamCV6H8NJF4dVXs4bEf6dosvJ1bCkXjog__',
      status: 'top-gainer' as const,
    },
    {
      videoTitle: 'Dogecoin Community Spotlight',
      creatorName: 'Doge Community',
      duration: '5:30',
      views: 45300,
      
      ticker: '$DGE05',
      currentPrice: 45.30,
      priceChange24h: -8.15,
      fairValuation: 48.00,
      revenue: 12000,
      totalShares: 200000,
      volume24h: 45000,
      sevenDayChange: -5.2,
      sparklineData: [52, 50, 48, 46, 45, 45, 45],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-2_1772051851000_na1fn_Y2FyZC1iZy0x.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTJfMTc3MjA1MTg1MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aEYMppsvbS1VnTQet9NOl157NGmhHoNPLbkaVJwTevuwBMgN~skNII5b2eQ7KbqQaRTwmD8RgF9NGCDy-IyxAcJzPLefeFM3QcdbHvHnhYREOccWupt4bgdBTK~q4VG0ZWZVCP0SQt~h7JPFiHnGxwfZvzoacKGnhwloThS5zyTTJHqdRaiuGxNLHQBMkShJsJSL6UtAlx768fAU~AaCLFeT7tjPqVFyD3AF340pc9QwW308ea35PfFDAIV2WaZODkfHOIBLWivJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      status: 'low-volume' as const,
    },
    {
      videoTitle: 'Solana Ecosystem Growth in 2026',
      creatorName: 'Solana Labs',
      duration: '14:20',
      views: 98450,
      
      ticker: '$SOL30',
      currentPrice: 98.45,
      priceChange24h: 15.30,
      fairValuation: 100.00,
      revenue: 42000,
      totalShares: 600000,
      volume24h: 210000,
      sevenDayChange: 20.1,
      sparklineData: [80, 85, 90, 93, 96, 97, 98],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-3_1772051841000_na1fn_Y2FyZC1iZy0y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTNfMTc3MjA1MTg0MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=u9pWzpEJzyMemFKm7kempmrUDDUCyR1Lxr6CrAa9cyeo8PMZVFsYHHtbZHjnhLgva-t-4L8zjEO1SzVfEZL25rbAA2GylqpPb2CrfJHcrTmOJ9wM4r5soLEqAjvJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      status: 'featured' as const,
    },
    {
      videoTitle: 'Cardano Development Roadmap',
      creatorName: 'Cardano Team',
      duration: '11:45',
      views: 72100,
      
      ticker: '$ADA15',
      currentPrice: 72.10,
      priceChange24h: 9.50,
      fairValuation: 75.00,
      revenue: 28000,
      totalShares: 400000,
      volume24h: 140000,
      sevenDayChange: 12.8,
      sparklineData: [62, 65, 68, 70, 71, 71, 72],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-4_1772051837000_na1fn_Y2FyZC1iZy0z.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTRfMTc3MjA1MTgzNzAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHourcG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=iNhHeMorv~OrYFHRtxvlc~dNl513yxOIAaCodfwPoZWtvhKRxUJAvRSB21FmhLjlTJCyMOyjeiVBgpdG-RzLEmh8bollcL5aODGUz8EBX1Tk81n144V~bK6mpa0~kubnCd6MREcOk~q4aIu16sIsa1n4D2dHsxi6SfKNR-ujUpZw9vzsufu6uv7bkRDdMShd2dgU4mQ~-NyCXK92t5DG0lZD0hvonVHasa9gMcAtUD~23oBwpSfUlL4OOSZQWnNyeUoWgTxBjCZn7OC7we1fmNg329O5nT-KNY2DkZ61qNQJzXkiU1VlcamCV6H8NJF4dVXs4bEf6dosvJ1bCkXjog__',
      status: 'new-ipo' as const,
    },
    {
      videoTitle: 'Chainlink Price Feed Integration',
      creatorName: 'Chainlink Dev',
      duration: '16:10',
      views: 118750,
      
      ticker: '$LINK25',
      currentPrice: 118.75,
      priceChange24h: 11.20,
      fairValuation: 122.00,
      revenue: 38000,
      totalShares: 550000,
      volume24h: 195000,
      sevenDayChange: 14.5,
      sparklineData: [105, 108, 112, 115, 117, 118, 118],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-2_1772051851000_na1fn_Y2FyZC1iZy0x.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTJfMTc3MjA1MTg1MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHgucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=aEYMppsvbS1VnTQet9NOl157NGmhHoNPLbkaVJwTevuwBMgN~skNII5b2eQ7KbqQaRTwmD8RgF9NGCDy-IyxAcJzPLefeFM3QcdbHvHnhYREOccWupt4bgdBTK~q4VG0ZWZVCP0SQt~h7JPFiHnGxwfZvzoacKGnhwloThS5zyTTJHqdRaiuGxNLHQBMkShJsJSL6UtAlx768fAU~AaCLFeT7tjPqVFyD3AF340pc9QwW308ea35PfFDAIV2WaZODkfHOIBLWivJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      status: 'top-gainer' as const,
    },
    {
      videoTitle: 'Polygon Network Scaling Solutions',
      creatorName: 'Polygon Network',
      duration: '9:55',
      views: 54800,
      
      ticker: '$MATIC12',
      currentPrice: 54.80,
      priceChange24h: 3.45,
      fairValuation: 56.00,
      revenue: 18000,
      totalShares: 300000,
      volume24h: 95000,
      sevenDayChange: 6.2,
      sparklineData: [50, 51, 52, 53, 54, 54, 54],
      
      thumbnailUrl: 'https://private-us-east-1.manuscdn.com/sessionFile/t3iZPmomHgfEvN9ToFMhpk/sandbox/2A2gZwRBGSzrZ3jhSKEO4x-img-3_1772051841000_na1fn_Y2FyZC1iZy0y.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdDNpWlBtb21IZ2ZFdk45VG9GTWhway9zYW5kYm94LzJBMmdad1JCR1N6clozamhTS0VPNHgtaW1nLTNfMTc3MjA1MTg0MTAwMF9uYTFmbl9ZMkZ5WkMxaVp5MHkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=u9pWzpEJzyMemFKm7kempmrUDDUCyR1Lxr6CrAa9cyeo8PMZVFsYHHtbZHjnhLgva-t-4L8zjEO1SzVfEZL25rbAA2GylqpPb2CrfJHcrTmOJ9wM4r5soLEqAjvJidX5BbFkBUiLwMojXS-cHfCO6dQrzVphTDO5~A8Wh07Hqw-LrUfiqV2exDJ6XPTHCk-48Q4opw__',
      status: 'low-volume' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b" style={{ borderColor: '#D6E4FF', backgroundColor: '#F6F8FB' }}>
        <div className="container py-8">
          <h1 className="text-4xl font-black" style={{ color: '#0A1E3F' }}>
            Content Exchange Board
          </h1>
          <p className="text-muted mt-2">
            Discover video content with tradable market assets. Hover to flip between streaming and trading views.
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
      <footer className="border-t mt-16" style={{ borderColor: '#D6E4FF', backgroundColor: '#F6F8FB' }}>
        <div className="container py-8 text-center text-muted text-sm">
          <p className="font-bold">Content Exchange Board © 2026 | Video + Market Hybrid Platform</p>
          <p className="mt-2">
            Front: Streaming experience • Back: Trading data • Flip to explore both sides
          </p>
        </div>
      </footer>
    </div>
  );
}
