import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Award, Users, Zap } from "lucide-react";

export default function Rankings() {
  const [timeframe, setTimeframe] = useState("all");

  const rankings = {
    videos: [
      {
        rank: 1,
        title: "Bitcoin Surge: Market Analysis",
        creator: "Alex Digital",
        value: 2450.75,
        invested: 125000,
        gains: 18500,
        gainPercent: 14.8,
        views: 125400,
      },
      {
        rank: 2,
        title: "Ethereum Smart Contracts",
        creator: "Crypto Maven",
        value: 1876.50,
        invested: 98000,
        gains: 12400,
        gainPercent: 12.6,
        views: 98750,
      },
      {
        rank: 3,
        title: "DeFi Protocols Explained",
        creator: "Bitcoin Trader",
        value: 1543.20,
        invested: 87000,
        gains: 9800,
        gainPercent: 11.3,
        views: 87650,
      },
    ],
    creators: [
      {
        rank: 1,
        name: "Alex Digital",
        followers: 125400,
        earnings: 45000,
        videos: 23,
        totalInvested: 125000,
        gains: 18500,
      },
      {
        rank: 2,
        name: "Crypto Maven",
        followers: 98750,
        earnings: 32000,
        videos: 18,
        totalInvested: 98000,
        gains: 12400,
      },
      {
        rank: 3,
        name: "Bitcoin Trader",
        followers: 87650,
        earnings: 28000,
        videos: 15,
        totalInvested: 87000,
        gains: 9800,
      },
    ],
    angels: [
      {
        rank: 1,
        name: "Investment Angel #1",
        invested: 500000,
        portfolio: 625000,
        gains: 125000,
        gainPercent: 25,
        positions: 42,
      },
      {
        rank: 2,
        name: "Investment Angel #2",
        invested: 350000,
        portfolio: 420000,
        gains: 70000,
        gainPercent: 20,
        positions: 28,
      },
      {
        rank: 3,
        name: "Investment Angel #3",
        invested: 250000,
        portfolio: 287500,
        gains: 37500,
        gainPercent: 15,
        positions: 19,
      },
    ],
    producers: [
      {
        rank: 1,
        name: "Solana Labs",
        videos: 45,
        totalRevenue: 125000,
        avgViewsPerVideo: 8900,
        followers: 234000,
      },
      {
        rank: 2,
        name: "Chainlink Dev",
        videos: 38,
        totalRevenue: 98000,
        avgViewsPerVideo: 7650,
        followers: 187000,
      },
      {
        rank: 3,
        name: "Polygon Network",
        videos: 32,
        totalRevenue: 87000,
        avgViewsPerVideo: 6850,
        followers: 156000,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-2">
          <TrendingUp className="w-10 h-10" />
          HASHPO Rankings
        </h1>
        <p className="text-blue-100">
          Top performers, biggest gainers, and community leaders
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Timeframe Filter */}
        <div className="flex gap-2 mb-8">
          {["24h", "7d", "30d", "all"].map((tf) => (
            <Button
              key={tf}
              variant={timeframe === tf ? "default" : "outline"}
              onClick={() => setTimeframe(tf)}
              className={
                timeframe === tf
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "text-gray-300"
              }
            >
              {tf === "24h"
                ? "24 Hours"
                : tf === "7d"
                  ? "7 Days"
                  : tf === "30d"
                    ? "30 Days"
                    : "All Time"}
            </Button>
          ))}
        </div>

        {/* Rankings Tabs */}
        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800 border border-slate-700 mb-6">
            <TabsTrigger value="videos" className="text-white">
              <Zap className="w-4 h-4 mr-2" />
              Videos
            </TabsTrigger>
            <TabsTrigger value="creators" className="text-white">
              <Award className="w-4 h-4 mr-2" />
              Creators
            </TabsTrigger>
            <TabsTrigger value="angels" className="text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              Angels
            </TabsTrigger>
            <TabsTrigger value="producers" className="text-white">
              <Users className="w-4 h-4 mr-2" />
              Producers
            </TabsTrigger>
          </TabsList>

          {/* Videos Tab */}
          <TabsContent value="videos">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <div className="space-y-4">
                {rankings.videos.map((video) => (
                  <div
                    key={video.rank}
                    className="p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold">#{video.rank}</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold">{video.title}</p>
                          <p className="text-gray-400 text-sm">by {video.creator}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">
                          ${video.value.toFixed(2)}
                        </p>
                        <p className="text-gray-400 text-xs">{video.views.toLocaleString()} views</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Invested</p>
                        <p className="text-white font-semibold">
                          ${(video.invested / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Gains</p>
                        <p className="text-green-500 font-semibold">
                          ${(video.gains / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Return</p>
                        <p className="text-green-500 font-semibold">+{video.gainPercent}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Creators Tab */}
          <TabsContent value="creators">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <div className="space-y-4">
                {rankings.creators.map((creator) => (
                  <div
                    key={creator.rank}
                    className="p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold">#{creator.rank}</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold">{creator.name}</p>
                          <p className="text-gray-400 text-sm">
                            {creator.followers.toLocaleString()} followers
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">
                          ${(creator.earnings / 1000).toFixed(0)}K
                        </p>
                        <p className="text-gray-400 text-xs">{creator.videos} videos</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Invested</p>
                        <p className="text-white font-semibold">
                          ${(creator.totalInvested / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Gains</p>
                        <p className="text-green-500 font-semibold">
                          ${(creator.gains / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Earnings</p>
                        <p className="text-yellow-500 font-semibold">
                          ${(creator.earnings / 1000).toFixed(0)}K
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Angels Tab */}
          <TabsContent value="angels">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <div className="space-y-4">
                {rankings.angels.map((angel) => (
                  <div
                    key={angel.rank}
                    className="p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold">#{angel.rank}</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold">{angel.name}</p>
                          <p className="text-gray-400 text-sm">
                            {angel.positions} positions
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">
                          ${(angel.portfolio / 1000).toFixed(0)}K
                        </p>
                        <p className="text-green-500 text-xs">+{angel.gainPercent}%</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Invested</p>
                        <p className="text-white font-semibold">
                          ${(angel.invested / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Portfolio</p>
                        <p className="text-white font-semibold">
                          ${(angel.portfolio / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Gains</p>
                        <p className="text-green-500 font-semibold">
                          ${(angel.gains / 1000).toFixed(0)}K
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Producers Tab */}
          <TabsContent value="producers">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <div className="space-y-4">
                {rankings.producers.map((producer) => (
                  <div
                    key={producer.rank}
                    className="p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold">#{producer.rank}</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold">{producer.name}</p>
                          <p className="text-gray-400 text-sm">
                            {producer.followers.toLocaleString()} followers
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">
                          ${(producer.totalRevenue / 1000).toFixed(0)}K
                        </p>
                        <p className="text-gray-400 text-xs">{producer.videos} videos</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Avg Views</p>
                        <p className="text-white font-semibold">
                          {(producer.avgViewsPerVideo / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Revenue</p>
                        <p className="text-yellow-500 font-semibold">
                          ${(producer.totalRevenue / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div className="p-2 bg-slate-800 rounded">
                        <p className="text-gray-400">Videos</p>
                        <p className="text-white font-semibold">{producer.videos}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
