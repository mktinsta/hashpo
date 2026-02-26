import { useEffect, useState } from "react";
import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Share2, Flag, MessageCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

/**
 * YouTube-like Video Player
 * Full-width player with no whitespace, keywords header, and trading features
 */
export default function VideoPlayer() {
  const { videoId } = useParams();
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);
  const [boostAmount, setBoostAmount] = useState(0);

  // Fetch video data
  const { data: video, isLoading } = trpc.videos.getById.useQuery(
    { id: parseInt(videoId || "0") },
    { enabled: !!videoId }
  );

  if (isLoading) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading video...</div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-white">Video not found</div>
      </div>
    );
  }

  return (
    <div className="w-full bg-black text-white">
      {/* Full-width Video Player */}
      <div className="w-full aspect-video bg-black relative">
        <video
          src={video.videoUrl || ""}
          controls
          className="w-full h-full"
          controlsList="nodownload"
        />

        {/* Keywords Header (Scrolling) */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["crypto", "trading", "bitcoin", "ethereum", "defi"].map(
              (keyword: string, i: number) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-white/20 rounded-full text-sm whitespace-nowrap hover:bg-white/30 cursor-pointer transition"
                >
                  #{keyword}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Video Info & Actions */}
      <div className="max-w-full px-4 py-6 border-b border-white/10">
        <h1 className="text-3xl font-bold mb-4">{video.title}</h1>

        <div className="flex items-center justify-between mb-6">
          {/* Creator Info */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full" />
            <div>
              <p className="font-semibold">{video.title}</p>
              <p className="text-sm text-gray-400">125,400 views</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLiked(!liked)}
              className={liked ? "bg-red-500/20" : ""}
            >
              <Heart
                className={`w-4 h-4 mr-2 ${liked ? "fill-red-500" : ""}`}
              />
              {video.likes || 0}
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="text-red-500">
              <Flag className="w-4 h-4 mr-2" />
              Report
            </Button>
          </div>
        </div>

        {/* Video Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4 bg-white/5 border-white/10">
            <p className="text-xs text-gray-400">Current Price</p>
            <p className="text-2xl font-bold">
              ${parseFloat(video.nft?.currentPrice || "0").toFixed(2)}
            </p>
            <p className="text-xs text-green-500">+12.5%</p>
          </Card>

          <Card className="p-4 bg-white/5 border-white/10">
            <p className="text-xs text-gray-400">24h Volume</p>
            <p className="text-2xl font-bold">$125,400</p>
          </Card>

          <Card className="p-4 bg-white/5 border-white/10">
            <p className="text-xs text-gray-400">Total Shares</p>
            <p className="text-2xl font-bold">
              {(video.nft?.totalShares || 0).toLocaleString()}
            </p>
          </Card>

          <Card className="p-4 bg-white/5 border-white/10">
            <p className="text-xs text-gray-400">Revenue</p>
            <p className="text-2xl font-bold">$45,000</p>
          </Card>
        </div>

        {/* Boost System */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Boost This Video</h3>
          <div className="grid grid-cols-5 gap-2">
            {[0.5, 1, 5, 10, 50].map((amount) => (
              <Button
                key={amount}
                variant={boostAmount === amount ? "default" : "outline"}
                onClick={() => setBoostAmount(amount)}
                className={
                  boostAmount === amount
                    ? "bg-orange-500 hover:bg-orange-600"
                    : ""
                }
              >
                ${amount}
              </Button>
            ))}
          </div>
          {boostAmount > 0 && (
            <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
              Boost for ${boostAmount}
            </Button>
          )}
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">About</h3>
          <p className="text-gray-300">{video.description || "No description provided"}</p>
        </div>
      </div>

      {/* Comments Section */}
      <div className="max-w-full px-4 py-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          Comments
        </h3>

        {/* Comment Input */}
        {user && (
          <div className="mb-6 flex gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex-shrink-0" />
            <div className="flex-1">
              <textarea
                placeholder="Add a comment..."
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30"
                rows={3}
              />
              <div className="flex gap-2 mt-2 justify-end">
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Comment
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {/* Sample comments - will be replaced with Realtime data */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold">User {i}</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
                <p className="text-gray-300">
                  This is an amazing video! Love the analysis and insights.
                </p>
                <div className="flex gap-4 mt-2 text-sm text-gray-500">
                  <button className="hover:text-white">👍 123</button>
                  <button className="hover:text-white">Reply</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
