import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, MessageCircle, Share2, Users, TrendingUp } from "lucide-react";

interface Creator {
  id: number;
  name: string;
  avatar: string;
  banner: string;
  bio: string;
  followers: number;
  following: number;
  totalVideos: number;
  totalEarnings: number;
  isFollowing: boolean;
}

export default function CreatorProfile({ params }: any) {
  const creatorId = params?.creatorId || 1;
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(1250);

  // Mock creator data
  const creator: Creator = {
    id: 1,
    name: "Alex Digital",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    banner: "https://images.unsplash.com/photo-1516321318423-f06f70504504?w=1200&h=300&fit=crop",
    bio: "Web3 educator | Video creator | Building the future of content 🚀",
    followers: 1250,
    following: 342,
    totalVideos: 24,
    totalEarnings: 5420.5,
    isFollowing: false,
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowerCount(isFollowing ? followerCount - 1 : followerCount + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Banner */}
      <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
        <img
          src={creator.banner}
          alt="Banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 -mt-20 relative z-10">
        {/* Profile Header */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mb-6">
          <div className="flex items-start gap-6 mb-6">
            {/* Avatar */}
            <img
              src={creator.avatar}
              alt={creator.name}
              className="w-32 h-32 rounded-full border-4 border-slate-700"
            />

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white">{creator.name}</h1>
                  <p className="text-slate-400">@{creator.name.toLowerCase().replace(" ", "")}</p>
                </div>
                <Button
                  onClick={handleFollow}
                  className={`${
                    isFollowing
                      ? "bg-slate-700 hover:bg-slate-600"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
              </div>

              <p className="text-slate-300 mb-4">{creator.bio}</p>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-slate-400 text-sm">Videos</p>
                  <p className="text-white font-bold text-lg">{creator.totalVideos}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Followers</p>
                  <p className="text-white font-bold text-lg">{followerCount}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Following</p>
                  <p className="text-white font-bold text-lg">{creator.following}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Earnings</p>
                  <p className="text-green-400 font-bold text-lg">${creator.totalEarnings.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-slate-700">
          <button className="px-4 py-2 border-b-2 border-blue-500 text-white font-semibold">
            Videos
          </button>
          <button className="px-4 py-2 text-slate-400 hover:text-white">Playlists</button>
          <button className="px-4 py-2 text-slate-400 hover:text-white">About</button>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="bg-slate-800 border-slate-700 overflow-hidden hover:border-blue-500 transition cursor-pointer">
              <div className="aspect-video bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <div className="text-6xl">🎬</div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold mb-2">Video Title {i}</h3>
                <div className="flex items-center justify-between text-slate-400 text-sm">
                  <span>1.2K views</span>
                  <span>$45.50</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded text-sm flex items-center justify-center gap-1">
                    <Heart className="w-4 h-4" /> 234
                  </button>
                  <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded text-sm flex items-center justify-center gap-1">
                    <MessageCircle className="w-4 h-4" /> 12
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
