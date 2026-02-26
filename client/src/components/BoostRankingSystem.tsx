import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Zap, AlertCircle } from "lucide-react";

interface BoostOption {
  amount: number;
  positionChange: number;
  duration: number;
  description: string;
  badge?: string;
}

interface BoostRankingProps {
  currentRank: number;
  videoId: string;
  onBoost?: (amount: number) => void;
}

export default function BoostRankingSystem({
  currentRank,
  videoId,
  onBoost,
}: BoostRankingProps) {
  const [selectedBoost, setSelectedBoost] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const boostOptions: BoostOption[] = [
    {
      amount: 1,
      positionChange: 2,
      duration: 1,
      description: "Small boost",
    },
    {
      amount: 10,
      positionChange: 20,
      duration: 1,
      description: "Medium boost",
    },
    {
      amount: 100,
      positionChange: 200,
      duration: 1,
      description: "Large boost",
    },
    {
      amount: 500,
      positionChange: 300,
      duration: 1,
      description: "Mega boost",
      badge: "POPULAR",
    },
    {
      amount: 1000,
      positionChange: 9999, // Top 150
      duration: 10,
      description: "Featured on Home (10 days)",
      badge: "FEATURED",
    },
    {
      amount: 50,
      positionChange: 0,
      duration: 1,
      description: "Hold position for 1 day",
      badge: "MAINTENANCE",
    },
  ];

  const handleBoost = async () => {
    if (!selectedBoost) return;

    setIsProcessing(true);
    try {
      if (onBoost) {
        await onBoost(selectedBoost);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedOption = boostOptions.find((b) => b.amount === selectedBoost);
  const projectedRank = selectedOption
    ? Math.max(1, currentRank - selectedOption.positionChange)
    : currentRank;

  return (
    <div className="space-y-6">
      {/* Current Rank */}
      <Card className="p-6 bg-gradient-to-r from-slate-800 to-slate-700 border-slate-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm mb-1">Current Rank</p>
            <p className="text-4xl font-bold text-white">#{currentRank}</p>
          </div>
          <TrendingUp className="w-12 h-12 text-green-500 opacity-50" />
        </div>
      </Card>

      {/* Boost Options */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-500" />
          Boost Your Video
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {boostOptions.map((option) => (
            <div
              key={option.amount}
              onClick={() => setSelectedBoost(option.amount)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition relative ${
                selectedBoost === option.amount
                  ? "border-green-500 bg-green-500/10"
                  : "border-slate-600 bg-slate-700 hover:border-slate-500"
              }`}
            >
              {option.badge && (
                <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                  {option.badge}
                </div>
              )}

              <div className="mb-3">
                <p className="text-2xl font-bold text-white">${option.amount}</p>
                <p className="text-gray-400 text-sm">{option.description}</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Position Change</span>
                  <span className="text-green-400 font-semibold">
                    {option.positionChange === 9999 ? "Top 150" : `+${option.positionChange}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Duration</span>
                  <span className="text-white font-semibold">{option.duration}d</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Decay</span>
                  <span className="text-orange-400 font-semibold">-100/day</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Projection */}
        {selectedOption && (
          <Card className="p-4 bg-slate-700 border-slate-600 mb-6">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-gray-400 text-xs mb-1">Current Rank</p>
                <p className="text-2xl font-bold text-white">#{currentRank}</p>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-2xl text-green-500">→</div>
              </div>
              <div>
                <p className="text-gray-400 text-xs mb-1">After Boost</p>
                <p className="text-2xl font-bold text-green-400">#{projectedRank}</p>
              </div>
            </div>
            <p className="text-gray-400 text-xs mt-3">
              📈 You'll move up{" "}
              <span className="text-green-400 font-semibold">
                {currentRank - projectedRank} positions
              </span>{" "}
              for {selectedOption.duration} day{selectedOption.duration > 1 ? "s" : ""}
            </p>
          </Card>
        )}

        {/* Info */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded p-4 mb-6">
          <p className="text-blue-300 text-sm">
            💡 <strong>How it works:</strong> Each boost moves your video up in the ranking.
            Without boosts, your rank decays -100 positions per day. Use $50 boosts to maintain
            your position.
          </p>
        </div>

        {/* Boost Button */}
        <Button
          onClick={handleBoost}
          disabled={!selectedBoost || isProcessing}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-6 text-lg"
        >
          {isProcessing ? "Processing..." : `Boost for $${selectedBoost}`}
        </Button>
      </Card>

      {/* Ranking Decay Info */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h4 className="font-bold text-white mb-4">Ranking Decay System</h4>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-white font-semibold">Daily Decay: -100 positions</p>
              <p className="text-gray-400 text-sm">
                Your rank drops 100 positions each day without boosts
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-5 h-5 bg-green-500 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-xs">✓</span>
            </div>
            <div>
              <p className="text-white font-semibold">$50 Maintenance Boost</p>
              <p className="text-gray-400 text-sm">Holds your position for 1 day</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-xs">★</span>
            </div>
            <div>
              <p className="text-white font-semibold">$1,000 Featured Boost</p>
              <p className="text-gray-400 text-sm">
                Lands you in Top 150 on home page for 10 days
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ROI Calculator */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h4 className="font-bold text-white mb-4">Boost ROI Estimate</h4>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-slate-700">
            <span className="text-gray-400">Avg. views per rank position</span>
            <span className="text-white font-semibold">~50-100</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-700">
            <span className="text-gray-400">Avg. conversion rate</span>
            <span className="text-white font-semibold">~2-5%</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-400">Potential earnings from boost</span>
            <span className="text-green-400 font-bold">$50-500+</span>
          </div>
        </div>
        <p className="text-gray-400 text-xs mt-4">
          ℹ️ Estimates based on average platform performance. Your actual results may vary.
        </p>
      </Card>
    </div>
  );
}
