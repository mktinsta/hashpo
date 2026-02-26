import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Award, Heart, TrendingUp } from "lucide-react";

export default function Awards() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [boostAmount, setBoostAmount] = useState(0);
  const [boostType, setBoostType] = useState<"normal" | "voting">("normal");

  const categories = [
    {
      id: 1,
      name: "Best Creator",
      description: "Most influential content creator",
      totalVotes: 125400,
      prizePool: 500000,
    },
    {
      id: 2,
      name: "Top Video",
      description: "Most viewed and traded video",
      totalVotes: 98750,
      prizePool: 350000,
    },
    {
      id: 3,
      name: "Best Angel",
      description: "Most successful investor",
      totalVotes: 67890,
      prizePool: 250000,
    },
    {
      id: 4,
      name: "Top Producer",
      description: "Most prolific content producer",
      totalVotes: 54320,
      prizePool: 200000,
    },
  ];

  const nominees = [
    {
      id: 1,
      name: "Alex Digital",
      votes: 45230,
      percentage: 36,
      image: "from-blue-500 to-purple-500",
    },
    {
      id: 2,
      name: "Crypto Maven",
      votes: 38450,
      percentage: 31,
      image: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      name: "Bitcoin Trader",
      votes: 28920,
      percentage: 23,
      image: "from-yellow-500 to-orange-500",
    },
    {
      id: 4,
      name: "Ethereum Expert",
      votes: 12800,
      percentage: 10,
      image: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-2">
          <Award className="w-10 h-10" />
          HASHPO Awards 2026
        </h1>
        <p className="text-purple-100">Vote with boost tokens. Shape the future. Win big. 🏆</p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Dual-Boost System */}
        <Card className="p-6 bg-slate-800 border-slate-700 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Choose Your Boost Type</h2>

          <div className="grid grid-cols-2 gap-4">
            {/* Green Boost - Normal */}
            <button
              onClick={() => setBoostType("normal")}
              className={`p-6 rounded-lg border-2 transition ${
                boostType === "normal"
                  ? "border-green-500 bg-green-500/10"
                  : "border-slate-600 bg-slate-700"
              }`}
            >
              <div className="w-12 h-12 bg-green-500 rounded-full mb-3 mx-auto" />
              <p className="text-white font-bold">Green Boost</p>
              <p className="text-gray-400 text-sm mt-1">Normal Boost</p>
              <p className="text-gray-500 text-xs mt-2">Videos • Profiles • Shares</p>
            </button>

            {/* Blue Boost - Voting */}
            <button
              onClick={() => setBoostType("voting")}
              className={`p-6 rounded-lg border-2 transition ${
                boostType === "voting"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-600 bg-slate-700"
              }`}
            >
              <div className="w-12 h-12 bg-blue-500 rounded-full mb-3 mx-auto" />
              <p className="text-white font-bold">Blue Boost</p>
              <p className="text-gray-400 text-sm mt-1">Voting Boost</p>
              <p className="text-gray-500 text-xs mt-2">Awards • Categories • Voting</p>
            </button>
          </div>
        </Card>

        {/* Categories Tabs */}
        <Tabs value={selectedCategory.toString()} onValueChange={(v) => setSelectedCategory(parseInt(v))}>
          <TabsList className="grid w-full grid-cols-4 bg-slate-800 border border-slate-700 mb-6">
            {categories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id.toString()} className="text-white">
                {cat.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id.toString()}>
              <div className="grid grid-cols-3 gap-6">
                {/* Nominees */}
                <div className="col-span-2 space-y-4">
                  <Card className="p-6 bg-slate-800 border-slate-700">
                    <h3 className="text-xl font-bold text-white mb-6">Nominees</h3>

                    {nominees.map((nominee) => (
                      <div
                        key={nominee.id}
                        className="p-4 bg-slate-700 rounded-lg mb-4 last:mb-0"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-12 h-12 bg-gradient-to-br ${nominee.image} rounded-full`}
                            />
                            <div>
                              <p className="text-white font-semibold">{nominee.name}</p>
                              <p className="text-gray-400 text-sm">
                                {nominee.votes.toLocaleString()} votes
                              </p>
                            </div>
                          </div>
                          <p className="text-2xl font-bold text-white">{nominee.percentage}%</p>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-slate-600 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition"
                            style={{ width: `${nominee.percentage}%` }}
                          />
                        </div>

                        {/* Vote Button */}
                        <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                          Vote for {nominee.name}
                        </Button>
                      </div>
                    ))}
                  </Card>
                </div>

                {/* Voting Panel */}
                <div className="col-span-1">
                  <Card className="p-6 bg-slate-800 border-slate-700 sticky top-4">
                    <h3 className="text-lg font-bold text-white mb-4">{category.name}</h3>

                    <div className="space-y-4 mb-6">
                      <div className="p-3 bg-slate-700 rounded">
                        <p className="text-gray-400 text-sm">Total Votes</p>
                        <p className="text-2xl font-bold text-white">
                          {(category.totalVotes / 1000).toFixed(0)}K
                        </p>
                      </div>

                      <div className="p-3 bg-slate-700 rounded">
                        <p className="text-gray-400 text-sm">Prize Pool</p>
                        <p className="text-2xl font-bold text-yellow-500">
                          ${(category.prizePool / 1000).toFixed(0)}K
                        </p>
                      </div>
                    </div>

                    {/* Boost Amount Selection */}
                    <div className="mb-6">
                      <p className="text-white font-semibold mb-3">Vote Amount</p>
                      <div className="grid grid-cols-2 gap-2">
                        {[1, 5, 10, 50].map((amount) => (
                          <Button
                            key={amount}
                            variant={boostAmount === amount ? "default" : "outline"}
                            size="sm"
                            onClick={() => setBoostAmount(amount)}
                            className={
                              boostAmount === amount
                                ? boostType === "voting"
                                  ? "bg-blue-600 hover:bg-blue-700"
                                  : "bg-green-600 hover:bg-green-700"
                                : "text-gray-300"
                            }
                          >
                            ${amount}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {boostAmount > 0 && (
                      <div className="p-4 bg-slate-700 rounded mb-4">
                        <p className="text-gray-400 text-sm">Voting Power</p>
                        <p className="text-2xl font-bold text-white">${boostAmount}</p>
                      </div>
                    )}

                    <Button
                      className={`w-full py-6 text-lg font-bold ${
                        boostType === "voting"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "bg-green-600 hover:bg-green-700"
                      } text-white disabled:opacity-50`}
                      disabled={boostAmount === 0}
                    >
                      {boostAmount > 0 ? `Vote with $${boostAmount}` : "Select Amount"}
                    </Button>

                    <p className="text-gray-400 text-xs mt-4 text-center">
                      Your vote is recorded on blockchain
                    </p>
                  </Card>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
