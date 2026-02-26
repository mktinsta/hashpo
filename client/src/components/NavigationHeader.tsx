import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, X, Search, Wallet, Bell } from "lucide-react";

interface NavigationHeaderProps {
  onWalletClick?: () => void;
  walletConnected?: boolean;
  walletAddress?: string;
}

export default function NavigationHeader({
  onWalletClick,
  walletConnected = false,
  walletAddress,
}: NavigationHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/trading", label: "Trading" },
    { href: "/rankings", label: "Rankings" },
    { href: "/awards", label: "Awards" },
    { href: "/moderation", label: "Moderation" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl text-white hover:text-green-400 transition">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">H</span>
              </div>
              HASHPO
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className="text-gray-300 hover:text-white transition text-sm font-medium">
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center bg-slate-700 rounded-lg px-3 py-2 gap-2 flex-1 max-w-xs">
            <Search className="w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 text-white placeholder-gray-400 text-sm focus:outline-none"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <button className="p-2 hover:bg-slate-700 rounded-lg transition relative">
              <Bell className="w-5 h-5 text-gray-400 hover:text-white" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Wallet Button */}
            <Button
              onClick={onWalletClick}
              className={`hidden sm:flex items-center gap-2 ${
                walletConnected
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                  : "bg-orange-500 hover:bg-orange-600"
              } text-white font-bold`}
            >
              <Wallet className="w-4 h-4" />
              {walletConnected ? (
                <span className="text-sm">
                  {walletAddress
                    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
                    : "Connected"}
                </span>
              ) : (
                "Connect Wallet"
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-700 rounded-lg transition"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-slate-700 space-y-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className="block text-gray-300 hover:text-white transition text-sm font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}

            {/* Mobile Search */}
            <div className="flex items-center bg-slate-700 rounded-lg px-3 py-2 gap-2 mt-3">
              <Search className="w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-0 text-white placeholder-gray-400 text-sm focus:outline-none"
              />
            </div>

            {/* Mobile Wallet Button */}
            <Button
              onClick={() => {
                onWalletClick?.();
                setIsMenuOpen(false);
              }}
              className="w-full mt-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold"
            >
              <Wallet className="w-4 h-4 mr-2" />
              {walletConnected ? "Wallet Connected" : "Connect Wallet"}
            </Button>
          </nav>
        )}
      </div>

      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 text-center">
        <p className="text-white text-sm font-medium">
          🚀 <strong>Top Boost This Week:</strong> Bitcoin Video reached #5 with $500 boost!
        </p>
      </div>
    </header>
  );
}
