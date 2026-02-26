import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, Clock, Play } from "lucide-react";

interface PaywallPreviewProps {
  embedUrl?: string;
  isPaid?: boolean;
  previewExpiresAt?: Date;
  onUnlock?: () => void;
}

export default function PaywallPreview({
  embedUrl,
  isPaid = false,
  previewExpiresAt,
  onUnlock,
}: PaywallPreviewProps) {
  const [isExpired, setIsExpired] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<string>("");

  // Calculate time remaining
  useEffect(() => {
    if (!previewExpiresAt) return;

    const updateTimer = () => {
      const now = new Date();
      const diff = previewExpiresAt.getTime() - now.getTime();

      if (diff <= 0) {
        setIsExpired(true);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [previewExpiresAt]);

  // If user already paid, show full video
  if (isPaid) {
    return (
      <div className="w-full bg-black rounded-lg overflow-hidden">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            className="w-full aspect-video"
            allowFullScreen
            allow="autoplay; fullscreen"
          />
        ) : (
          <div className="w-full aspect-video bg-gray-800 flex items-center justify-center">
            <p className="text-gray-400">Video not available</p>
          </div>
        )}
      </div>
    );
  }

  // If preview expired
  if (isExpired) {
    return (
      <Card className="p-8 bg-gradient-to-br from-slate-800 to-slate-700 border-slate-700 text-center">
        <Lock className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Preview Expired</h3>
        <p className="text-gray-400 mb-6">
          This preview is no longer available. Purchase the video to watch the full content.
        </p>
        <Button
          onClick={onUnlock}
          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold"
        >
          Unlock Full Video
        </Button>
      </Card>
    );
  }

  // Show preview with countdown
  return (
    <div className="space-y-4">
      {/* Preview Video */}
      <div className="w-full bg-black rounded-lg overflow-hidden relative">
        {embedUrl ? (
          <>
            <iframe
              src={embedUrl}
              className="w-full aspect-video"
              allowFullScreen
              allow="autoplay; fullscreen"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
          </>
        ) : (
          <div className="w-full aspect-video bg-gray-800 flex items-center justify-center">
            <div className="text-center">
              <Play className="w-16 h-16 text-gray-600 mx-auto mb-2" />
              <p className="text-gray-400">Preview not available</p>
            </div>
          </div>
        )}
      </div>

      {/* Preview Info Card */}
      <Card className="p-4 bg-gradient-to-r from-amber-900/30 to-orange-900/30 border-amber-700/50">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-white font-semibold">Preview Available for 24 Hours</p>
            <p className="text-amber-200 text-sm">
              Time remaining: <span className="font-bold">{timeRemaining}</span>
            </p>
            <p className="text-gray-300 text-xs mt-2">
              After the preview expires, you'll need to purchase the video to watch the full content.
            </p>
          </div>
        </div>
      </Card>

      {/* Unlock Button */}
      <Button
        onClick={onUnlock}
        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-6 text-lg"
      >
        <Lock className="w-5 h-5 mr-2" />
        Unlock Full Video
      </Button>

      {/* Info */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
        <p className="text-blue-300 text-xs">
          💡 <strong>Tip:</strong> This is a preview of the video. Purchase now to get unlimited
          access to the full content.
        </p>
      </div>
    </div>
  );
}
