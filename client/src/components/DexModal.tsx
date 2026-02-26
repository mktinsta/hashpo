import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface DexModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokenAddress?: string;
  tokenName?: string;
}

export default function DexModal({
  isOpen,
  onClose,
  tokenAddress = "0x0000000000000000000000000000000000000000",
  tokenName = "Share Token",
}: DexModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 rounded-lg w-full max-w-2xl h-[600px] flex flex-col border border-slate-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-white">Trade {tokenName}</h2>
            <p className="text-gray-400 text-sm mt-1">
              Powered by Uniswap on Polygon (MATIC)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          {/* Placeholder for Uniswap Widget */}
          <div className="bg-slate-800 rounded-lg p-8 text-center h-full flex flex-col items-center justify-center border border-slate-700">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                DEX Trading Interface
              </h3>
              <p className="text-gray-400 mb-4">
                Token Address: {tokenAddress.slice(0, 10)}...{tokenAddress.slice(-8)}
              </p>
              <p className="text-gray-500 text-sm mb-6">
                This space will display the Uniswap V4 widget for seamless token swapping.
                You can buy and sell {tokenName} directly within HASHPO.
              </p>

              {/* Feature List */}
              <div className="grid grid-cols-2 gap-4 mt-6 text-left">
                <div className="bg-slate-700 p-3 rounded">
                  <p className="text-green-400 font-semibold">✓ Instant Swap</p>
                  <p className="text-gray-400 text-xs">No slippage surprises</p>
                </div>
                <div className="bg-slate-700 p-3 rounded">
                  <p className="text-green-400 font-semibold">✓ Low Fees</p>
                  <p className="text-gray-400 text-xs">Polygon network</p>
                </div>
                <div className="bg-slate-700 p-3 rounded">
                  <p className="text-green-400 font-semibold">✓ Safe</p>
                  <p className="text-gray-400 text-xs">Audited contracts</p>
                </div>
                <div className="bg-slate-700 p-3 rounded">
                  <p className="text-green-400 font-semibold">✓ Transparent</p>
                  <p className="text-gray-400 text-xs">Blockchain recorded</p>
                </div>
              </div>

              {/* Info Box */}
              <div className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded p-4">
                <p className="text-blue-300 text-sm">
                  💡 <strong>Tip:</strong> Connect your wallet first to start trading.
                  All transactions are recorded on the Polygon blockchain.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-slate-700 bg-slate-800/50">
          <Button
            onClick={onClose}
            variant="outline"
            className="flex-1 border-slate-600 text-white hover:bg-slate-700"
          >
            Close
          </Button>
          <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
            Connect Wallet to Trade
          </Button>
        </div>
      </div>
    </div>
  );
}
