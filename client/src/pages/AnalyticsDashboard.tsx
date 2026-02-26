import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Eye, DollarSign, Share2, Download } from "lucide-react";

export default function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState("30d");

  // Mock data
  const viewsData = [
    { date: "Feb 1", views: 450, earnings: 45 },
    { date: "Feb 5", views: 620, earnings: 62 },
    { date: "Feb 10", views: 890, earnings: 89 },
    { date: "Feb 15", views: 1200, earnings: 120 },
    { date: "Feb 20", views: 1450, earnings: 145 },
    { date: "Feb 25", views: 1800, earnings: 180 },
  ];

  const earningsBreakdown = [
    { name: "Paywall", value: 850, color: "#3b82f6" },
    { name: "Boosts", value: 320, color: "#10b981" },
    { name: "Dividends", value: 180, color: "#f59e0b" },
  ];

  const videoStats = [
    {
      title: "Bitcoin Surge: Market Analysis",
      views: 4500,
      earnings: 450,
      shares: 1200,
      engagement: 8.5,
    },
    {
      title: "Ethereum Smart Contracts",
      views: 3200,
      earnings: 320,
      shares: 850,
      engagement: 7.2,
    },
    {
      title: "Web3 Basics for Beginners",
      views: 2100,
      earnings: 210,
      shares: 560,
      engagement: 6.8,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
            <p className="text-slate-400">Track your video performance and earnings</p>
          </div>
          <div className="flex gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="all">All time</option>
            </select>
            <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Total Views</p>
                <p className="text-3xl font-bold text-white">9,970</p>
                <p className="text-green-400 text-sm mt-2">+12% from last period</p>
              </div>
              <Eye className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Total Earnings</p>
                <p className="text-3xl font-bold text-white">$1,350</p>
                <p className="text-green-400 text-sm mt-2">+18% from last period</p>
              </div>
              <DollarSign className="w-12 h-12 text-green-500 opacity-20" />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Shares Sold</p>
                <p className="text-3xl font-bold text-white">2,610</p>
                <p className="text-green-400 text-sm mt-2">+8% from last period</p>
              </div>
              <Share2 className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm mb-2">Engagement Rate</p>
                <p className="text-3xl font-bold text-white">7.5%</p>
                <p className="text-green-400 text-sm mt-2">+2.1% from last period</p>
              </div>
              <TrendingUp className="w-12 h-12 text-orange-500 opacity-20" />
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Views & Earnings Chart */}
          <Card className="bg-slate-800 border-slate-700 p-6 lg:col-span-2">
            <h2 className="text-white font-semibold mb-4">Views & Earnings Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={viewsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #475569",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#f1f5f9" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="views"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6" }}
                />
                <Line
                  type="monotone"
                  dataKey="earnings"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Earnings Breakdown */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h2 className="text-white font-semibold mb-4">Earnings Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={earningsBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {earningsBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #475569",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#f1f5f9" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Video Performance Table */}
        <Card className="bg-slate-800 border-slate-700 p-6">
          <h2 className="text-white font-semibold mb-4">Video Performance</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left text-slate-400 font-semibold py-3 px-4">Video Title</th>
                  <th className="text-right text-slate-400 font-semibold py-3 px-4">Views</th>
                  <th className="text-right text-slate-400 font-semibold py-3 px-4">Earnings</th>
                  <th className="text-right text-slate-400 font-semibold py-3 px-4">Shares</th>
                  <th className="text-right text-slate-400 font-semibold py-3 px-4">Engagement</th>
                  <th className="text-right text-slate-400 font-semibold py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {videoStats.map((video, idx) => (
                  <tr key={idx} className="border-b border-slate-700 hover:bg-slate-700/50 transition">
                    <td className="text-white py-3 px-4">{video.title}</td>
                    <td className="text-right text-slate-300 py-3 px-4">{video.views.toLocaleString()}</td>
                    <td className="text-right text-green-400 py-3 px-4">${video.earnings}</td>
                    <td className="text-right text-slate-300 py-3 px-4">{video.shares.toLocaleString()}</td>
                    <td className="text-right text-slate-300 py-3 px-4">{video.engagement}%</td>
                    <td className="text-right py-3 px-4">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Withdrawal Section */}
        <Card className="bg-slate-800 border-slate-700 p-6 mt-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-white font-semibold mb-2">Available Balance</h2>
              <p className="text-3xl font-bold text-green-400">$1,350.00 USDC</p>
              <p className="text-slate-400 text-sm mt-2">Minimum withdrawal: $10</p>
            </div>
            <Button className="bg-green-600 hover:bg-green-700 h-12 px-8">
              Withdraw to Wallet
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
