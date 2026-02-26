import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Copy, Check, AlertCircle, Wallet } from "lucide-react";

interface WalletManagerProps {
  currentWallet?: string;
  onSave?: (wallet: string) => void;
}

export default function WalletManager({ currentWallet = "", onSave }: WalletManagerProps) {
  const [walletAddress, setWalletAddress] = useState(currentWallet);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Validate Polygon address format
  const isValidPolygonAddress = (address: string): boolean => {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = async () => {
    setError("");

    if (!walletAddress.trim()) {
      setError("Wallet address is required");
      return;
    }

    if (!isValidPolygonAddress(walletAddress)) {
      setError("Invalid Polygon address format (must start with 0x and be 42 characters)");
      return;
    }

    setIsSaving(true);
    try {
      if (onSave) {
        await onSave(walletAddress);
      }
      setIsEditing(false);
    } catch (err) {
      setError("Failed to save wallet address");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card className="p-6 bg-slate-800 border-slate-700">
      <div className="flex items-center gap-3 mb-6">
        <Wallet className="w-6 h-6 text-green-500" />
        <h3 className="text-xl font-bold text-white">Wallet Management</h3>
      </div>

      {/* Display Mode */}
      {!isEditing && (
        <div className="space-y-4">
          {walletAddress ? (
            <>
              <div className="bg-slate-700 rounded-lg p-4">
                <p className="text-gray-400 text-sm mb-2">Connected Wallet</p>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-white font-mono text-sm break-all">
                    {walletAddress.slice(0, 10)}...{walletAddress.slice(-8)}
                  </p>
                  <button
                    onClick={handleCopy}
                    className="p-2 hover:bg-slate-600 rounded transition"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Wallet Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700 rounded p-3">
                  <p className="text-gray-400 text-xs mb-1">Network</p>
                  <p className="text-white font-semibold">Polygon (137)</p>
                </div>
                <div className="bg-slate-700 rounded p-3">
                  <p className="text-gray-400 text-xs mb-1">Status</p>
                  <p className="text-green-400 font-semibold">✓ Connected</p>
                </div>
              </div>

              <Button
                onClick={() => setIsEditing(true)}
                variant="outline"
                className="w-full border-slate-600 text-white hover:bg-slate-700"
              >
                Change Wallet
              </Button>
            </>
          ) : (
            <div className="bg-slate-700 rounded-lg p-6 text-center">
              <Wallet className="w-12 h-12 text-gray-500 mx-auto mb-3" />
              <p className="text-gray-400 mb-4">No wallet connected yet</p>
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Add Wallet
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Edit Mode */}
      {isEditing && (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-2">
              Polygon Wallet Address (0x...)
            </label>
            <Input
              type="text"
              value={walletAddress}
              onChange={(e) => {
                setWalletAddress(e.target.value);
                setError("");
              }}
              placeholder="0x1234567890123456789012345678901234567890"
              className="bg-slate-700 border-slate-600 text-white placeholder-gray-500"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded p-3">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          {/* Info Box */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
            <p className="text-blue-300 text-sm">
              💡 <strong>Tip:</strong> Use your MetaMask or other Polygon-compatible wallet address.
              This wallet will receive all your earnings from video sales and boosts.
            </p>
          </div>

          {/* Format Hint */}
          <div className="text-xs text-gray-400">
            <p>✓ Format: 0x + 40 hexadecimal characters</p>
            <p>✓ Example: 0x1234567890abcdef1234567890abcdef12345678</p>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => {
                setIsEditing(false);
                setError("");
              }}
              variant="outline"
              className="flex-1 border-slate-600 text-white hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
            >
              {isSaving ? "Saving..." : "Save Wallet"}
            </Button>
          </div>
        </div>
      )}

      {/* Security Notice */}
      <div className="mt-6 pt-6 border-t border-slate-700">
        <p className="text-gray-400 text-xs">
          🔒 <strong>Security:</strong> Your wallet address is stored securely. Only you can
          withdraw earnings. HASHPO never has access to your private keys.
        </p>
      </div>
    </Card>
  );
}
