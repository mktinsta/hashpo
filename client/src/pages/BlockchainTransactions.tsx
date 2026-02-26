import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link as LinkIcon, CheckCircle, Clock, AlertCircle } from "lucide-react";

export default function BlockchainTransactions() {
  const [filter, setFilter] = useState("all");

  const transactions = [
    {
      id: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p",
      type: "boost",
      action: "Boost Video",
      amount: 50,
      status: "confirmed",
      timestamp: "2026-02-26 11:45:23",
      from: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE",
      to: "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
      hash: "0x1a2b...6p",
    },
    {
      id: "0x2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q",
      type: "purchase",
      action: "Buy Shares",
      amount: 250,
      status: "confirmed",
      timestamp: "2026-02-26 10:32:15",
      from: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE",
      to: "0x9ca2g210552Ce433914756346Bd247eee65Ecb83",
      hash: "0x2b3c...7q",
    },
    {
      id: "0x3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r",
      type: "jackpot",
      action: "Jackpot Payout",
      amount: 5000,
      status: "confirmed",
      timestamp: "2026-02-26 09:15:42",
      from: "0x0000000000000000000000000000000000000000",
      to: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE",
      hash: "0x3c4d...8r",
    },
    {
      id: "0x4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s",
      type: "vote",
      action: "Award Vote",
      amount: 10,
      status: "pending",
      timestamp: "2026-02-26 08:22:00",
      from: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE",
      to: "0xadb3h321663Df544926867457Ce358fff76Fdca94",
      hash: "0x4d5e...9s",
    },
    {
      id: "0x5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t",
      type: "transfer",
      action: "USDC Transfer",
      amount: 100,
      status: "confirmed",
      timestamp: "2026-02-26 07:10:33",
      from: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE",
      to: "0xbec4i432774Eg655a37978568Df469ggg87Gedba05",
      hash: "0x5e6f...0t",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "failed":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "boost":
        return "from-green-500 to-emerald-500";
      case "purchase":
        return "from-blue-500 to-cyan-500";
      case "jackpot":
        return "from-yellow-500 to-orange-500";
      case "vote":
        return "from-purple-500 to-pink-500";
      case "transfer":
        return "from-indigo-500 to-blue-500";
      default:
        return "from-gray-500 to-slate-500";
    }
  };

  const filteredTransactions =
    filter === "all" ? transactions : transactions.filter((t) => t.type === filter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-8">
        <h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-2">
          <LinkIcon className="w-10 h-10" />
          Blockchain Transactions
        </h1>
        <p className="text-indigo-100">
          View all on-chain activity. Complete transparency and immutability.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Transactions", value: "1,247" },
            { label: "Total Volume", value: "$2.5M" },
            { label: "Confirmed", value: "1,245" },
            { label: "Pending", value: "2" },
          ].map((stat, i) => (
            <Card key={i} className="p-4 bg-slate-800 border-slate-700">
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Filter Tabs */}
        <Tabs value={filter} onValueChange={setFilter} className="w-full mb-6">
          <TabsList className="grid w-full grid-cols-6 bg-slate-800 border border-slate-700">
            {["all", "boost", "purchase", "jackpot", "vote", "transfer"].map((f) => (
              <TabsTrigger key={f} value={f} className="text-white capitalize">
                {f === "all" ? "All" : f}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Transactions Table */}
        <Card className="p-6 bg-slate-800 border-slate-700 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Type</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Action</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Amount</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Status</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Time</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Hash</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                  <td className="py-4 px-4">
                    <div
                      className={`w-3 h-3 rounded-full bg-gradient-to-r ${getTypeColor(
                        tx.type
                      )}`}
                    />
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-white font-semibold">{tx.action}</p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-white font-semibold">${tx.amount}</p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(tx.status)}
                      <span className="text-white capitalize text-sm">{tx.status}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-gray-400 text-sm">{tx.timestamp}</p>
                  </td>
                  <td className="py-4 px-4">
                    <a
                      href={`https://polygonscan.com/tx/${tx.hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-400 font-mono text-sm"
                    >
                      {tx.hash}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Transaction Details */}
        <Card className="p-6 bg-slate-800 border-slate-700 mt-6">
          <h3 className="text-lg font-bold text-white mb-4">Transaction Details Example</h3>

          <div className="space-y-4">
            {[
              { label: "Transaction Hash", value: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p" },
              { label: "From Address", value: "0x742d35Cc6634C0532925a3b844Bc9e7595f42bE" },
              { label: "To Address", value: "0x8ba1f109551bD432803012645Ac136ddd64DBA72" },
              { label: "Value", value: "50 USDC" },
              { label: "Gas Used", value: "125,000 units" },
              { label: "Block Number", value: "#12,345,678" },
              { label: "Timestamp", value: "2026-02-26 11:45:23 UTC" },
              { label: "Status", value: "✓ Confirmed" },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-slate-700 rounded">
                <span className="text-gray-400">{item.label}</span>
                <span className="text-white font-mono text-sm">{item.value}</span>
              </div>
            ))}
          </div>

          <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white">
            View on Polygonscan
          </Button>
        </Card>
      </div>
    </div>
  );
}
