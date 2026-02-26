import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import DexModal from "@/components/DexModal";
import { TrendingUp, Zap, Shield, Wallet } from "lucide-react";

export default function Trading() {
  const [isDexOpen, setIsDexOpen] = useState(false);
  const [selectedToken, setSelectedToken] = useState<{
    address: string;
    name: string;
  } | null>(null);

  // Mock trading pairs
  const tradingPairs = [
    {
      id: 1,
      videoTitle: "Bitcoin Surge: Market Analysis",
      creator: "Alex Digital",
      tokenSymbol: "BVS",
      tokenAddress: "0x1234567890123456789012345678901234567890",
      price: 2.45,
      change24h: 12.5,
      volume24h: 125000,
      liquidity: 500000,
      holders: 1247,
    },
    {
      id: 2,
      videoTitle: "Ethereum Smart Contracts Explained",
      creator: "Crypto Maven",
      tokenSymbol: "ESC",
      tokenAddress: "0x2345678901234567890123456789012345678901",
      price: 1.89,
      change24h: -3.2,
      volume24h: 89750,
      liquidity: 350000,
      holders: 856,
    },
    {
      id: 3,
      videoTitle: "DeFi Strategies for 2026",
      creator: "Finance Pro",
      tokenSymbol: "DFS",
      tokenAddress: "0x3456789012345678901234567890123456789012",
      price: 5.67,
      change24h: 28.3,
      volume24h: 245000,
      liquidity: 750000,
      holders: 2103,
    },
    {
      id: 4,
      videoTitle: "NFT Market Analysis",
      creator: "Digital Artist",
      tokenSymbol: "NMA",
      tokenAddress: "0x4567890123456789012345678901234567890123",
      price: 0.95,
      change24h: -8.5,
      volume24h: 45000,
      liquidity: 200000,
      holders: 523,
    },
  ];

  const handleTrade = (token: { address: string; name: string }) => {
    setSelectedToken(token);
    setIsDexOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-2">
          <TrendingUp className="w-10 h-10" />
          Video Share Trading
        </h1>
        <p className="text-green-100">
          Trade video shares on Uniswap/QuickSwap. Powered by Polygon blockchain.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: Zap,
              label: "Instant Swaps",
              value: "Zero slippage",
            },
            {
              icon: Shield,
              label: "Safe & Secure",
              value: "Audited contracts",
            },
            {
              icon: Wallet,
              label: "Low Fees",
              value: "Polygon network",
            },
            {
              icon: TrendingUp,
              label: "High Volume",
              value: "$2.5M traded",
            },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Card key={i} className="p-4 bg-slate-800 border-slate-700">
                <Icon className="w-6 h-6 text-green-500 mb-2" />
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-lg font-bold text-white">{stat.value}</p>
              </Card>
            );
          })}
        </div>

        {/* Trading Table */}
        <Card className="p-6 bg-slate-800 border-slate-700 overflow-x-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Active Trading Pairs</h2>

          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                  Video
                </th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">
                  Symbol
                </th>
                <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                  Price
                </th>
                <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                  24h Change
                </th>
                <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                  Volume 24h
                </th>
                <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                  Liquidity
                </th>
                <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                  Holders
                </th>
                <th className="text-right py-3 px-4 text-gray-400 font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {tradingPairs.map((pair) => (
                <tr
                  key={pair.id}
                  className="border-b border-slate-700 hover:bg-slate-700/50 transition"
                >
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-white font-semibold">{pair.videoTitle}</p>
                      <p className="text-gray-400 text-sm">by {pair.creator}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded font-mono text-sm">
                      {pair.tokenSymbol}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="text-white font-semibold">${pair.price.toFixed(2)}</p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p
                      className={`font-semibold ${
                        pair.change24h >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {pair.change24h >= 0 ? "+" : ""}
                      {pair.change24h.toFixed(1)}%
                    </p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="text-white">${(pair.volume24h / 1000).toFixed(0)}K</p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="text-white">${(pair.liquidity / 1000).toFixed(0)}K</p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <p className="text-gray-400">{pair.holders.toLocaleString()}</p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <Button
                      onClick={() =>
                        handleTrade({
                          address: pair.tokenAddress,
                          name: pair.tokenSymbol,
                        })
                      }
                      className="bg-green-600 hover:bg-green-700 text-white text-sm"
                    >
                      Trade
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">How It Works</h3>
            <ol className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">1.</span>
                <span>Connect your wallet (MetaMask, WalletConnect, etc.)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">2.</span>
                <span>Select a video share token to trade</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">3.</span>
                <span>Click "Trade" to open the Uniswap widget</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">4.</span>
                <span>Swap USDC for video shares (or vice versa)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">5.</span>
                <span>Transaction recorded on Polygon blockchain</span>
              </li>
            </ol>
          </Card>

          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4">Token Allocation</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Creator Allocation</span>
                  <span className="text-white font-bold">70%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full w-[70%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Platform Allocation</span>
                  <span className="text-white font-bold">30%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full w-[30%]" />
                </div>
              </div>

              <p className="text-gray-400 text-sm mt-4">
                ℹ️ All tokens are automatically allocated when the video is launched. The
                creator receives 70% and the HASHPO platform receives 30%.
              </p>
            </div>
          </Card>
        </div>

        {/* Disclaimer */}
        <Card className="p-6 bg-blue-500/10 border border-blue-500/30 mt-8">
          <h3 className="text-lg font-bold text-blue-300 mb-3">⚠️ Disclaimer</h3>
          <p className="text-blue-200 text-sm">
            Trading video shares involves risk. Prices can be volatile. All transactions are
            conducted on the Polygon blockchain via Uniswap/QuickSwap. HASHPO does not charge
            trading fees—only Uniswap/QuickSwap network fees apply. Always do your own research
            before trading.
          </p>
        </Card>
      </div>

      {/* DEX Modal */}
      <DexModal
        isOpen={isDexOpen}
        onClose={() => setIsDexOpen(false)}
        tokenAddress={selectedToken?.address}
        tokenName={selectedToken?.name}
      />
    </div>
  );
}
