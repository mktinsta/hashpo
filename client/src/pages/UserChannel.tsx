import { useParams } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Share2, Bell } from "lucide-react";
import { useState } from "react";

/**
 * User Channel Page (Mini Site)
 * Route: /p/:username
 * Features: Custom theme, paywall, subscriber management, analytics
 */
export default function UserChannel() {
  const { username } = useParams<{ username: string }>();
  const { user } = useAuth();
  const [isSubscribed, setIsSubscribed] = useState(false);

  const { data: channel, isLoading } = trpc.channels.getByUsername.useQuery(
    { username: username || "" },
    { enabled: !!username }
  );

  const { data: videos } = trpc.channels.getVideos.useQuery(
    { channelId: channel?.id || 0 },
    { enabled: !!channel?.id }
  );

  const subscribeMutation = trpc.channels.subscribe.useMutation({
    onSuccess: () => setIsSubscribed(true),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white">Loading channel...</div>
      </div>
    );
  }

  if (!channel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-3xl font-bold mb-4">Channel not found</h1>
          <p className="text-gray-400">This creator channel doesn't exist</p>
        </div>
      </div>
    );
  }

  const isOwner = user?.id === channel.userId;

  return (
    <div
      className="min-h-screen"
      style={{
        background: channel.theme?.backgroundColor || "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
      }}
    >
      {/* Channel Header */}
      <div className="relative h-64 bg-gradient-to-r from-purple-600 to-blue-600 overflow-hidden">
        {channel.theme?.bannerUrl && (
          <img
            src={channel.theme.bannerUrl}
            alt="Channel banner"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/40" />

        {/* Channel Info */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="flex items-end gap-6">
            {channel.avatarUrl && (
              <img
                src={channel.avatarUrl}
                alt={channel.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
              />
            )}
            <div className="flex-1 text-white mb-4">
              <h1 className="text-4xl font-bold">{channel.name}</h1>
              <p className="text-gray-200 mt-2">{channel.description}</p>
              <div className="flex gap-4 mt-4">
                <span className="text-sm">
                  <strong>{channel.subscriberCount || 0}</strong> Subscribers
                </span>
                <span className="text-sm">
                  <strong>{videos?.length || 0}</strong> Videos
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-4">
              {!isOwner && (
                <>
                  <Button
                    onClick={() =>
                      subscribeMutation.mutate({ channelId: channel.id })
                    }
                    className={`gap-2 ${
                      isSubscribed
                        ? "bg-gray-600 hover:bg-gray-700"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                    {isSubscribed ? "Subscribed" : "Subscribe"}
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </>
              )}
              {isOwner && (
                <Button variant="outline">Edit Channel</Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="bg-slate-800 border-b border-slate-700">
            <TabsTrigger value="videos" className="text-white">
              Videos
            </TabsTrigger>
            <TabsTrigger value="about" className="text-white">
              About
            </TabsTrigger>
            {isOwner && (
              <>
                <TabsTrigger value="analytics" className="text-white">
                  Analytics
                </TabsTrigger>
                <TabsTrigger value="settings" className="text-white">
                  Settings
                </TabsTrigger>
              </>
            )}
          </TabsList>

          {/* Videos Tab */}
          <TabsContent value="videos" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos?.map((video: any) => (
                <Card
                  key={video.id}
                  className="bg-slate-800 border-slate-700 overflow-hidden hover:border-purple-500 transition cursor-pointer"
                >
                  <div className="relative h-40 bg-slate-700">
                    {video.thumbnailUrl && (
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/20 transition">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                        ▶
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-white line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-2">
                      {video.viewCount} views
                    </p>
                    {video.price && (
                      <p className="text-sm text-purple-400 font-semibold mt-2">
                        ${video.price} USDC
                      </p>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about" className="mt-8">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-4">About</h2>
              <p className="text-gray-300">{channel.description}</p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="bg-slate-700 p-4 rounded">
                  <p className="text-gray-400 text-sm">Total Earnings</p>
                  <p className="text-2xl font-bold text-white mt-2">
                    ${channel.totalEarnings || 0} USDC
                  </p>
                </div>
                <div className="bg-slate-700 p-4 rounded">
                  <p className="text-gray-400 text-sm">Subscribers</p>
                  <p className="text-2xl font-bold text-white mt-2">
                    {channel.subscriberCount || 0}
                  </p>
                </div>
                <div className="bg-slate-700 p-4 rounded">
                  <p className="text-gray-400 text-sm">Join Date</p>
                  <p className="text-2xl font-bold text-white mt-2">
                    {new Date(channel.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Analytics Tab (Owner Only) */}
          {isOwner && (
            <TabsContent value="analytics" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Monthly Revenue
                  </h3>
                  <p className="text-3xl font-bold text-green-400">
                    ${channel.monthlyEarnings || 0} USDC
                  </p>
                </Card>
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Total Views
                  </h3>
                  <p className="text-3xl font-bold text-blue-400">
                    {channel.totalViews || 0}
                  </p>
                </Card>
              </div>
            </TabsContent>
          )}

          {/* Settings Tab (Owner Only) */}
          {isOwner && (
            <TabsContent value="settings" className="mt-8">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Channel Settings
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Channel Name
                    </label>
                    <input
                      type="text"
                      defaultValue={channel.name}
                      className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600 focus:border-purple-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Description
                    </label>
                    <textarea
                      defaultValue={channel.description}
                      rows={4}
                      className="w-full bg-slate-700 text-white px-4 py-2 rounded border border-slate-600 focus:border-purple-500 outline-none"
                    />
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Save Changes
                  </Button>
                </div>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}
