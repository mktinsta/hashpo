import { useState } from "react";
import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Award, DollarSign, Share2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

/**
 * User Profile Page
 * Shows creator profile with valorization, buy/sell options, and boost
 */
export default function UserProfile() {
  const { userId } = useParams();
  const [boostAmount, setBoostAmount] = useState(0);
  const [selectedAction, setSelectedAction] = useState<"buy" | "sell" | null>(null);

  // Mock user data - replace with actual API call
  const user = {
    id: parseInt(userId || "0"),
    name: "Alex Digital",
    bio: "Crypto analyst & trading educator",
    followers: 125400,
    profileValue: 2450.75,
    earnings: 45000,
    videos: 23,
    totalInvested: 125000,
    profitLoss: 18500,
    profitLossPercent: 14.8,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-48 relative">
        {/* Background gradient */}
      </div>

      {/* Profile Content */}
      <div className="max-w-6xl mx-auto px-4 -mt-24 relative z-10">
        {/* Profile Card */}
        <Card className="p-8 bg-slate-800 border-slate-700 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-slate-800" />

              {/* Info */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
                <p className="text-gray-400 mb-4">{user.bio}</p>

                <div className="flex gap-6 text-sm">
                  <div>
                    <p className="text-gray-400">Followers</p>
                    <p className="text-xl font-bold text-white">
                      {(user.followers / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400">Videos</p>
                    <p className="text-xl font-bold text-white">{user.videos}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Earnings</p>
                    <p className="text-xl font-bold text-white">
                      ${(user.earnings / 1000).toFixed(0)}K
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Connect Metamask
              </Button>
              <Button variant="outline" className="text-gray-300">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Profile Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 bg-slate-700 rounded-lg">
              <p className="text-gray-400 text-sm">Profile Value</p>
              <p className="text-2xl font-bold text-white mt-1">
                ${user.profileValue.toFixed(2)}
              </p>
            </div>

            <div className="p-4 bg-slate-700 rounded-lg">
              <p className="text-gray-400 text-sm">Total Invested</p>
              <p className="text-2xl font-bold text-white mt-1">
                ${(user.totalInvested / 1000).toFixed(0)}K
              </p>
            </div>

            <div className="p-4 bg-slate-700 rounded-lg">
              <p className="text-gray-400 text-sm">Profit/Loss</p>
              <p
                className={`text-2xl font-bold mt-1 ${
                  user.profitLoss > 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                ${user.profitLoss.toLocaleString()}
              </p>
              <p
                className={`text-xs mt-1 ${
                  user.profitLossPercent > 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {user.profitLossPercent > 0 ? "+" : ""}
                {user.profitLossPercent}%
              </p>
            </div>

            <div className="p-4 bg-slate-700 rounded-lg">
              <p className="text-gray-400 text-sm">Ranking</p>
              <div className="flex items-center gap-2 mt-1">
                <Award className="w-6 h-6 text-yellow-500" />
                <p className="text-2xl font-bold text-white">#42</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Trading Section */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Buy Profile */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              Buy Profile Shares
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm">Amount (USD)</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  className="w-full mt-2 p-3 bg-slate-700 border border-slate-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="p-3 bg-slate-700 rounded">
                <p className="text-gray-400 text-sm">You will receive</p>
                <p className="text-xl font-bold text-white">0.00 shares</p>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Buy Now
              </Button>
            </div>
          </Card>

          {/* Sell Profile */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-500 rotate-180" />
              Sell Profile Shares
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm">Shares to Sell</label>
                <input
                  type="number"
                  placeholder="Enter shares"
                  className="w-full mt-2 p-3 bg-slate-700 border border-slate-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="p-3 bg-slate-700 rounded">
                <p className="text-gray-400 text-sm">You will receive</p>
                <p className="text-xl font-bold text-white">$0.00</p>
              </div>

              <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                Sell Now
              </Button>
            </div>
          </Card>

          {/* Boost Profile */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-yellow-500" />
              Boost Profile
            </h3>

            <div className="space-y-3 mb-4">
              {[0.5, 1, 5, 10, 50].map((amount) => (
                <Button
                  key={amount}
                  variant={boostAmount === amount ? "default" : "outline"}
                  className={`w-full ${
                    boostAmount === amount
                      ? "bg-orange-500 hover:bg-orange-600"
                      : "text-gray-300"
                  }`}
                  onClick={() => setBoostAmount(amount)}
                >
                  ${amount}
                </Button>
              ))}
            </div>

            {boostAmount > 0 && (
              <>
                <div className="p-3 bg-slate-700 rounded mb-4">
                  <p className="text-gray-400 text-sm">Boost amount</p>
                  <p className="text-xl font-bold text-white">${boostAmount}</p>
                </div>

                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  Boost for ${boostAmount}
                </Button>
              </>
            )}
          </Card>
        </div>

        {/* Recent Videos */}
        <Card className="p-6 bg-slate-800 border-slate-700">
          <h3 className="text-xl font-bold text-white mb-6">Recent Videos</h3>

          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="group cursor-pointer"
              >
                <div className="w-full aspect-video bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg mb-3 group-hover:opacity-80 transition" />
                <p className="text-white font-semibold text-sm truncate">
                  Video Title {i}
                </p>
                <p className="text-gray-400 text-xs">125K views</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
