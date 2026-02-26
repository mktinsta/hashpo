import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, TrendingUp } from "lucide-react";

export default function ShareBaskets() {
  const [selectedBasket, setSelectedBasket] = useState<number | null>(null);

  const baskets = [
    {
      id: 1,
      name: "Starter Bundle",
      shares: 10,
      price: 10,
      description: "Perfect for beginners",
      color: "from-blue-500 to-blue-600",
      videos: [
        { name: "Bitcoin Analysis", price: 125.5 },
        { name: "Ethereum Guide", price: 89.75 },
        { name: "DeFi Explained", price: 45.3 },
      ],
    },
    {
      id: 2,
      name: "Growth Bundle",
      shares: 20,
      price: 50,
      description: "Diversified portfolio",
      color: "from-green-500 to-green-600",
      videos: [
        { name: "Market Analysis", price: 156.2 },
        { name: "Trading Tips", price: 98.45 },
        { name: "Portfolio Management", price: 72.1 },
        { name: "Risk Management", price: 118.75 },
      ],
    },
    {
      id: 3,
      name: "Pro Bundle",
      shares: 30,
      price: 100,
      description: "Advanced traders",
      color: "from-purple-500 to-purple-600",
      videos: [
        { name: "Advanced Trading", price: 245.8 },
        { name: "Smart Contracts", price: 178.9 },
        { name: "Blockchain Dev", price: 156.4 },
        { name: "Crypto Regulation", price: 98.6 },
        { name: "Futures Trading", price: 234.5 },
      ],
    },
    {
      id: 4,
      name: "Elite Bundle",
      shares: 50,
      price: 500,
      description: "Premium selection",
      color: "from-yellow-500 to-yellow-600",
      videos: [
        { name: "Institutional Trading", price: 456.8 },
        { name: "Macro Economics", price: 378.9 },
        { name: "Blockchain Security", price: 356.4 },
        { name: "DeFi Protocols", price: 298.6 },
        { name: "NFT Strategies", price: 434.5 },
        { name: "Web3 Development", price: 512.3 },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="bg-slate-900 border-b border-slate-700 p-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-2">
          <ShoppingCart className="w-10 h-10" />
          Share Baskets
        </h1>
        <p className="text-gray-400 text-lg">
          Pre-curated bundles of video shares. One-click investing.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {baskets.map((basket) => (
            <Card
              key={basket.id}
              className={`p-6 bg-slate-800 border-slate-700 cursor-pointer transition hover:border-slate-500 ${
                selectedBasket === basket.id ? "ring-2 ring-blue-500" : ""
              }`}
              onClick={() => setSelectedBasket(basket.id)}
            >
              <div
                className={`h-24 bg-gradient-to-br ${basket.color} rounded-lg mb-4 flex items-center justify-center`}
              >
                <TrendingUp className="w-12 h-12 text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{basket.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{basket.description}</p>

              <div className="space-y-2 mb-6 pb-6 border-b border-slate-700">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Shares</span>
                  <span className="text-white font-bold">{basket.shares}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Videos</span>
                  <span className="text-white font-bold">{basket.videos.length}</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-gray-400 text-sm mb-1">Price</p>
                <p className="text-3xl font-bold text-white">${basket.price}</p>
              </div>

              <Button
                className={`w-full ${
                  selectedBasket === basket.id
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-slate-700 hover:bg-slate-600"
                } text-white`}
              >
                {selectedBasket === basket.id ? "Selected" : "Select"}
              </Button>
            </Card>
          ))}
        </div>

        {selectedBasket && (
          <Card className="p-8 bg-slate-800 border-slate-700">
            {(() => {
              const basket = baskets.find((b) => b.id === selectedBasket)!;
              const totalValue = basket.videos.reduce((sum, v) => sum + v.price, 0);
              const savings = totalValue - basket.price;
              const discount = Math.round((savings / totalValue) * 100);

              return (
                <>
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-3xl font-bold text-white mb-2">
                        {basket.name}
                      </h2>
                      <p className="text-gray-400">
                        {basket.videos.length} premium videos, {basket.shares} shares total
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 mb-1">Total Price</p>
                      <p className="text-4xl font-bold text-white">${basket.price}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-white mb-4">Videos Included</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {basket.videos.map((video, i) => (
                        <div
                          key={i}
                          className="p-4 bg-slate-700 rounded-lg flex justify-between items-center"
                        >
                          <div>
                            <p className="text-white font-semibold">{video.name}</p>
                            <p className="text-gray-400 text-sm">Current price</p>
                          </div>
                          <p className="text-white font-bold">${video.price}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-700 rounded-lg p-6 mb-6">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Total Value</p>
                        <p className="text-2xl font-bold text-white">${totalValue.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Your Savings</p>
                        <p className="text-2xl font-bold text-green-500">${savings.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm mb-1">Discount</p>
                        <p className="text-2xl font-bold text-green-500">{discount}%</p>
                      </div>
                    </div>

                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">
                      Buy {basket.name} for ${basket.price}
                    </Button>
                  </div>
                </>
              );
            })()}
          </Card>
        )}
      </div>
    </div>
  );
}
