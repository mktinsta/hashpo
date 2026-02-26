import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lock, Zap } from "lucide-react";

interface PaywallOption {
  id: string;
  name: string;
  provider: string;
  price: string;
  platformFee: number;
  creatorFee: number;
  description: string;
  features: string[];
}

interface PaywallConfigProps {
  videoId: string;
  currentPaywall?: string;
  onSelect?: (paywall: string) => void;
}

export default function PaywallConfig({
  videoId,
  currentPaywall = "none",
  onSelect,
}: PaywallConfigProps) {
  const [selectedPaywall, setSelectedPaywall] = useState(currentPaywall);
  const [isSaving, setIsSaving] = useState(false);

  const paywallOptions: PaywallOption[] = [
    {
      id: "none",
      name: "No Paywall",
      provider: "Free",
      price: "Free",
      platformFee: 0,
      creatorFee: 100,
      description: "Video is completely free to watch",
      features: ["Free access", "Monetize via boosts only", "No subscription needed"],
    },
    {
      id: "bunny-embed",
      name: "Bunny Embed",
      provider: "Bunny.net",
      price: "$5.99/year",
      platformFee: 35,
      creatorFee: 65,
      description: "Embedded paywall, users stay on your site",
      features: [
        "Embedded player",
        "Smooth UX",
        "65% to creator",
        "Annual subscription",
      ],
    },
    {
      id: "bunny-native",
      name: "Bunny Native",
      provider: "Bunny.net",
      price: "$29.90/year",
      platformFee: 30,
      creatorFee: 70,
      description: "Native Bunny paywall with full features",
      features: [
        "Native paywall",
        "Full analytics",
        "70% to creator",
        "Annual subscription",
      ],
    },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (onSelect) {
        await onSelect(selectedPaywall);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const selected = paywallOptions.find((p) => p.id === selectedPaywall);

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-slate-800 border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <Lock className="w-6 h-6 text-blue-500" />
          <h3 className="text-xl font-bold text-white">Paywall Configuration</h3>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {paywallOptions.map((option) => (
            <div
              key={option.id}
              onClick={() => setSelectedPaywall(option.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                selectedPaywall === option.id
                  ? "border-green-500 bg-green-500/10"
                  : "border-slate-600 bg-slate-700 hover:border-slate-500"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-white">{option.name}</h4>
                  <p className="text-gray-400 text-sm">{option.provider}</p>
                </div>
                <div className="w-4 h-4 rounded border-2 border-gray-400 flex items-center justify-center">
                  {selectedPaywall === option.id && (
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  )}
                </div>
              </div>

              <p className="text-lg font-bold text-white mb-2">{option.price}</p>
              <p className="text-gray-400 text-xs mb-3">{option.description}</p>

              {/* Fee Breakdown */}
              <div className="space-y-1 text-xs mb-3 pb-3 border-b border-slate-600">
                <div className="flex justify-between">
                  <span className="text-gray-400">Platform</span>
                  <span className="text-red-400 font-semibold">{option.platformFee}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Creator</span>
                  <span className="text-green-400 font-semibold">{option.creatorFee}%</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-1">
                {option.features.map((feature, i) => (
                  <li key={i} className="text-gray-300 text-xs flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Selected Summary */}
        {selected && (
          <Card className="p-4 bg-slate-700 border-slate-600 mb-6">
            <div className="flex items-start gap-4">
              <Zap className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-bold text-white mb-2">
                  {selected.name} - {selected.price}
                </h4>
                <p className="text-gray-300 text-sm mb-3">{selected.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-gray-400 text-xs">Your Earnings</p>
                    <p className="text-green-400 font-bold">{selected.creatorFee}%</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Platform Fee</p>
                    <p className="text-gray-300 font-bold">{selected.platformFee}%</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Info Box */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded p-4 mb-6">
          <p className="text-blue-300 text-sm">
            💡 <strong>Tip:</strong> You can change your paywall settings anytime. Existing
            subscribers will keep their access.
          </p>
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          disabled={isSaving || selectedPaywall === currentPaywall}
          className="w-full bg-green-600 hover:bg-green-700 text-white"
        >
          {isSaving ? "Saving..." : "Save Paywall Configuration"}
        </Button>
      </Card>

      {/* Pricing Comparison Table */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h4 className="font-bold text-white mb-4">Revenue Comparison</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-2 px-3 text-gray-400">Paywall</th>
                <th className="text-right py-2 px-3 text-gray-400">Price</th>
                <th className="text-right py-2 px-3 text-gray-400">Your Cut</th>
                <th className="text-right py-2 px-3 text-gray-400">Per 100 Subs</th>
              </tr>
            </thead>
            <tbody>
              {paywallOptions.map((option) => {
                const annualPrice = option.id === "none" ? 0 : option.id === "bunny-embed" ? 5.99 : 29.9;
                const yourCut = (annualPrice * option.creatorFee) / 100;
                const per100 = yourCut * 100;

                return (
                  <tr key={option.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                    <td className="py-3 px-3 text-white">{option.name}</td>
                    <td className="py-3 px-3 text-right text-gray-300">${annualPrice}</td>
                    <td className="py-3 px-3 text-right text-green-400 font-semibold">
                      ${yourCut.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right text-green-400 font-bold">
                      ${per100.toFixed(0)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
