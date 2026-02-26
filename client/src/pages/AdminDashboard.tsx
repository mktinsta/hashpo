import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Settings,
  Users,
  Video,
  Palette,
  DollarSign,
  AlertCircle,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

/**
 * Admin Dashboard
 * Full control over platform: colors, values, accounts, moderation
 */
export default function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [themeColors, setThemeColors] = useState({
    primary: "#1677FF",
    secondary: "#16C784",
    danger: "#E5533D",
    accent: "#F5C542",
  });

  // Check admin role
  if (user?.role !== "admin") {
    return (
      <div className="p-8 text-center">
        <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-500" />
        <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
        <p className="text-gray-600">You don't have permission to access this page.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-700 p-6">
        <h1 className="text-3xl font-bold text-white flex items-center gap-2">
          <Settings className="w-8 h-8" />
          Admin Dashboard
        </h1>
        <p className="text-gray-400 mt-2">Manage platform settings, users, and content</p>
      </div>

      {/* Main Content */}
      <div className="p-6 max-w-7xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800 border border-slate-700">
            <TabsTrigger value="overview" className="text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="theme" className="text-white">
              <Palette className="w-4 h-4 mr-2" />
              Theme
            </TabsTrigger>
            <TabsTrigger value="users" className="text-white">
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="videos" className="text-white">
              <Video className="w-4 h-4 mr-2" />
              Videos
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-white">
              <DollarSign className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-4 gap-4">
              <Card className="p-6 bg-slate-800 border-slate-700">
                <p className="text-gray-400 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-white mt-2">12,543</p>
                <p className="text-green-500 text-sm mt-2">+5.2% this month</p>
              </Card>

              <Card className="p-6 bg-slate-800 border-slate-700">
                <p className="text-gray-400 text-sm">Total Videos</p>
                <p className="text-3xl font-bold text-white mt-2">3,847</p>
                <p className="text-green-500 text-sm mt-2">+12.3% this month</p>
              </Card>

              <Card className="p-6 bg-slate-800 border-slate-700">
                <p className="text-gray-400 text-sm">Platform Revenue</p>
                <p className="text-3xl font-bold text-white mt-2">$524,300</p>
                <p className="text-green-500 text-sm mt-2">+18.5% this month</p>
              </Card>

              <Card className="p-6 bg-slate-800 border-slate-700">
                <p className="text-gray-400 text-sm">Pending Reports</p>
                <p className="text-3xl font-bold text-white mt-2">47</p>
                <p className="text-red-500 text-sm mt-2">Requires action</p>
              </Card>
            </div>
          </TabsContent>

          {/* Theme Tab */}
          <TabsContent value="theme" className="space-y-6 mt-6">
            <Card className="p-8 bg-slate-800 border-slate-700">
              <h2 className="text-xl font-bold text-white mb-6">Theme Customization</h2>

              <div className="grid grid-cols-2 gap-6">
                {/* Color Picker */}
                {Object.entries(themeColors).map(([key, color]) => (
                  <div key={key} className="space-y-2">
                    <label className="text-white capitalize font-semibold">
                      {key} Color
                    </label>
                    <div className="flex gap-4 items-center">
                      <input
                        type="color"
                        value={color}
                        onChange={(e) =>
                          setThemeColors({
                            ...themeColors,
                            [key]: e.target.value,
                          })
                        }
                        className="w-16 h-16 rounded cursor-pointer"
                      />
                      <Input
                        value={color}
                        onChange={(e) =>
                          setThemeColors({
                            ...themeColors,
                            [key]: e.target.value,
                          })
                        }
                        className="flex-1 bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Preview */}
              <div className="mt-8 p-6 rounded-lg border border-slate-600 bg-slate-900">
                <h3 className="text-white font-semibold mb-4">Preview</h3>
                <div className="flex gap-4">
                  <button
                    style={{ backgroundColor: themeColors.primary }}
                    className="px-6 py-2 rounded text-white font-semibold"
                  >
                    Primary
                  </button>
                  <button
                    style={{ backgroundColor: themeColors.secondary }}
                    className="px-6 py-2 rounded text-white font-semibold"
                  >
                    Secondary
                  </button>
                  <button
                    style={{ backgroundColor: themeColors.danger }}
                    className="px-6 py-2 rounded text-white font-semibold"
                  >
                    Danger
                  </button>
                  <button
                    style={{ backgroundColor: themeColors.accent }}
                    className="px-6 py-2 rounded text-white font-semibold"
                  >
                    Accent
                  </button>
                </div>
              </div>

              <Button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white">
                Save Theme
              </Button>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6 mt-6">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <h2 className="text-xl font-bold text-white mb-6">User Management</h2>

              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-700 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full" />
                      <div>
                        <p className="text-white font-semibold">User {i}</p>
                        <p className="text-gray-400 text-sm">user{i}@example.com</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="text-gray-300">
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-500 hover:text-red-600"
                      >
                        Block
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Videos Tab */}
          <TabsContent value="videos" className="space-y-6 mt-6">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <h2 className="text-xl font-bold text-white mb-6">Video Moderation</h2>

              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-700 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-600 rounded" />
                      <div>
                        <p className="text-white font-semibold">Video Title {i}</p>
                        <p className="text-gray-400 text-sm">
                          Reported for: Copyright violation
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-green-500 hover:text-green-600"
                      >
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-500 hover:text-red-600"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6 mt-6">
            <Card className="p-6 bg-slate-800 border-slate-700">
              <h2 className="text-xl font-bold text-white mb-6">Platform Settings</h2>

              <div className="space-y-6">
                {/* Boost Amounts */}
                <div>
                  <label className="text-white font-semibold block mb-3">
                    Boost Amounts (USD)
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {["0.50", "1.00", "5.00", "10.00", "50.00"].map((amount, i) => (
                      <Input
                        key={i}
                        value={amount}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    ))}
                  </div>
                </div>

                {/* Jackpot Distribution */}
                <div>
                  <label className="text-white font-semibold block mb-3">
                    Jackpot Distribution
                  </label>
                  <div className="space-y-2">
                    <div className="flex gap-2 items-center">
                      <Input
                        placeholder="System %"
                        defaultValue="50"
                        className="bg-slate-700 border-slate-600 text-white w-32"
                      />
                      <span className="text-gray-400">System</span>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Input
                        placeholder="Creator %"
                        defaultValue="30"
                        className="bg-slate-700 border-slate-600 text-white w-32"
                      />
                      <span className="text-gray-400">Creator (X)</span>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Input
                        placeholder="Other %"
                        defaultValue="20"
                        className="bg-slate-700 border-slate-600 text-white w-32"
                      />
                      <span className="text-gray-400">Other (Y)</span>
                    </div>
                  </div>
                </div>

                {/* Futures Settings */}
                <div>
                  <label className="text-white font-semibold block mb-3">
                    Futures Leverage
                  </label>
                  <div className="flex gap-2 items-center">
                    <Input
                      placeholder="Min"
                      defaultValue="10"
                      className="bg-slate-700 border-slate-600 text-white w-20"
                    />
                    <span className="text-gray-400">to</span>
                    <Input
                      placeholder="Max"
                      defaultValue="50"
                      className="bg-slate-700 border-slate-600 text-white w-20"
                    />
                    <span className="text-gray-400">x</span>
                  </div>
                </div>
              </div>

              <Button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white">
                Save Settings
              </Button>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
