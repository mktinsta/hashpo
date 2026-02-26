import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Zap, TrendingUp, Clock } from "lucide-react";

export default function Jackpots() {
  const [timeLeft, setTimeLeft] = useState({
    days: 45,
    hours: 12,
    minutes: 34,
    seconds: 56,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          if (minutes < 0) {
            minutes = 59;
            hours--;
            if (hours < 0) {
              hours = 23;
              days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const jackpots = [
    {
      id: 1,
      name: "Automatic Jackpot",
      icon: Zap,
      color: "from-yellow-500 to-orange-500",
      current: 1250000,
      participants: 45230,
      percentage: 5,
      description: "Accumulates 5% of all boosts (videos, profiles, shares)",
    },
    {
      id: 2,
      name: "Annual Jackpot",
      icon: Trophy,
      color: "from-purple-500 to-pink-500",
      current: 5680000,
      participants: 128450,
      percentage: 50,
      description: "Accumulates 50% of automatic jackpots",
    },
    {
      id: 3,
      name: "Awards Jackpot",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
      current: 2340000,
      participants: 67890,
      percentage: 30,
      description: "Voting-based awards and categories",
    },
  ];

  const winners = [
    {
      rank: 1,
      name: "Alex Digital",
      prize: 500000,
      category: "Top Creator",
      date: "2026-01-15",
    },
    {
      rank: 2,
      name: "Crypto Maven",
      prize: 250000,
      category: "Best Video",
      date: "2026-01-15",
    },
    {
      rank: 3,
      name: "Bitcoin Trader",
      prize: 125000,
      category: "Top Angel",
      date: "2026-01-15",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-orange-600 p-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-2">
          <Trophy className="w-10 h-10" />
          HASHPO Jackpots
        </h1>
        <p className="text-yellow-100">
          Millions in prizes. Boost your way to fortune. 🚀
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Jackpot Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {jackpots.map((jackpot) => {
            const Icon = jackpot.icon;
            return (
              <Card
                key={jackpot.id}
                className="p-6 bg-slate-800 border-slate-700 overflow-hidden relative"
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${jackpot.color} opacity-10`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{jackpot.name}</h3>
                    <Icon className="w-6 h-6 text-yellow-500" />
                  </div>

                  <p className="text-gray-400 text-sm mb-6">{jackpot.description}</p>

                  {/* Current Prize */}
                  <div className="mb-6 p-4 bg-slate-700 rounded-lg">
                    <p className="text-gray-400 text-sm mb-1">Current Prize Pool</p>
                    <p className="text-3xl font-bold text-white">
                      ${(jackpot.current / 1000000).toFixed(1)}M
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Participants</span>
                      <span className="text-white font-semibold">
                        {(jackpot.participants / 1000).toFixed(0)}K
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Accumulation Rate</span>
                      <span className="text-yellow-500 font-semibold">{jackpot.percentage}%</span>
                    </div>
                  </div>

                  <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                    Join Now
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Countdown */}
        <Card className="p-8 bg-gradient-to-r from-slate-800 to-slate-700 border-slate-600 mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Clock className="w-6 h-6 text-blue-500" />
                Annual Draw Countdown
              </h2>
              <p className="text-gray-400 mt-1">Next draw: December 31, 2026</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item, i) => (
              <div key={i} className="p-4 bg-slate-800 rounded-lg text-center">
                <p className="text-4xl font-bold text-white mb-2">
                  {String(item.value).padStart(2, "0")}
                </p>
                <p className="text-gray-400 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="winners" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800 border border-slate-700">
            <TabsTrigger value="winners" className="text-white">
              Recent Winners
            </TabsTrigger>
            <TabsTrigger value="categories" className="text-white">
              Categories
            </TabsTrigger>
            <TabsTrigger value="rules" className="text-white">
              How It Works
            </TabsTrigger>
          </TabsList>

          {/* Winners Tab */}
          <TabsContent value="winners" className="mt-6">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <div className="space-y-4">
                {winners.map((winner) => (
                  <div
                    key={winner.rank}
                    className="flex items-center justify-between p-4 bg-slate-700 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">#{winner.rank}</span>
                      </div>
                      <div>
                        <p className="text-white font-semibold">{winner.name}</p>
                        <p className="text-gray-400 text-sm">{winner.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-yellow-500">
                        ${(winner.prize / 1000).toFixed(0)}K
                      </p>
                      <p className="text-gray-400 text-xs">{winner.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="mt-6">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Best Creator",
                  "Top Video",
                  "Best Angel Investor",
                  "Top Producer",
                  "Most Boosted Profile",
                  "Best Trading Strategy",
                  "Community Choice",
                  "Innovation Award",
                ].map((category, i) => (
                  <div key={i} className="p-4 bg-slate-700 rounded-lg">
                    <p className="text-white font-semibold">{category}</p>
                    <p className="text-gray-400 text-sm mt-1">Prize Pool: $100K+</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Rules Tab */}
          <TabsContent value="rules" className="mt-6">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="text-white font-semibold mb-2">How Jackpots Work</h4>
                  <p>
                    Every boost you make (on videos, profiles, or shares) contributes 5% to the
                    automatic jackpot pool. This accumulates throughout the year.
                  </p>
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-2">Voting with Boost</h4>
                  <p>
                    Use your boost tokens to vote for your favorite creators, videos, and
                    categories. The more you boost, the more voting power you have.
                  </p>
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-2">Prize Distribution</h4>
                  <p>
                    Prizes are distributed based on the admin-set percentages: 50% to system,
                    30% to creators, 20% to other winners.
                  </p>
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-2">Blockchain Recording</h4>
                  <p>
                    All draws, votes, and payouts are recorded on the blockchain for complete
                    transparency and security.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
