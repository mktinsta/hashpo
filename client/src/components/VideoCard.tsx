import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, Star, Zap, AlertCircle, Activity } from 'lucide-react';

interface VideoCardProps {
  ticker: string;
  thumbnailUrl: string;
  currentPrice: number;
  priceChange24h: number;
  creatorName: string;
  category: string;
  fairValuation: number;
  revenue: number;
  totalShares: number;
  volume24h: number;
  sevenDayChange: number;
  sparklineData: number[];
  status?: 'featured' | 'new-ipo' | 'top-gainer' | 'low-volume';
}

export default function VideoCard({
  ticker,
  thumbnailUrl,
  currentPrice,
  priceChange24h,
  creatorName,
  category,
  fairValuation,
  revenue,
  totalShares,
  volume24h,
  sevenDayChange,
  sparklineData,
  status,
}: VideoCardProps) {
  const isPriceUp = priceChange24h >= 0;
  const priceChangeColor = isPriceUp ? '#00FF88' : '#FF4444';

  // Generate SVG sparkline
  const sparklinePoints = useMemo(() => {
    if (!sparklineData || sparklineData.length === 0) return '';
    
    const min = Math.min(...sparklineData);
    const max = Math.max(...sparklineData);
    const range = max - min || 1;
    
    const points = sparklineData.map((value, index) => {
      const x = (index / (sparklineData.length - 1)) * 100;
      const y = 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    }).join(' ');
    
    return points;
  }, [sparklineData]);

  const getStatusBadge = () => {
    if (!status) return null;
    
    const badgeConfig = {
      'featured': { icon: Star, label: 'FEATURED', className: 'badge-featured' },
      'new-ipo': { icon: Zap, label: 'NEW IPO', className: 'badge-new-ipo' },
      'top-gainer': { icon: TrendingUp, label: 'TOP GAINER', className: 'badge-top-gainer' },
      'low-volume': { icon: AlertCircle, label: 'LOW VOLUME', className: 'badge-low-volume' },
    };
    
    const config = badgeConfig[status];
    const IconComponent = config.icon;
    
    return (
      <div className={`status-badge ${config.className}`}>
        <IconComponent size={14} />
        <span>{config.label}</span>
      </div>
    );
  };

  return (
    <div className="card-container h-[360px] w-[280px] rounded-lg overflow-hidden">
      <div className="card-inner h-full w-full">
        {/* FRONT */}
        <div
          className="card-front relative"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(15, 15, 30, 0.85), rgba(15, 15, 30, 0.85)), url(${thumbnailUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Status Badge */}
          <div className="absolute top-3 left-3 z-10">
            {getStatusBadge()}
          </div>

          {/* Ticker Symbol */}
          <div className="flex-1 flex items-center justify-center px-4">
            <div className="ticker-symbol text-center">{ticker}</div>
          </div>

          {/* Price Info */}
          <div className="px-4 pb-4 space-y-2">
            <div className="text-sm font-inter text-gray-300">Current Price</div>
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-bold text-white font-courier">
                ${currentPrice.toFixed(2)}
              </div>
              <div className={`text-lg font-bold flex items-center gap-1 ${isPriceUp ? 'price-up' : 'price-down'}`}>
                {isPriceUp ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                {Math.abs(priceChange24h).toFixed(2)}%
              </div>
            </div>
            <div className="text-xs text-gray-400">24h Change</div>
          </div>
        </div>

        {/* BACK */}
        <div className="card-back border-2" style={{ borderColor: '#FFD700', backgroundColor: '#1A1A2E' }}>
          <div className="p-4 h-full flex flex-col overflow-y-auto">
            {/* Creator Info */}
            <div className="mb-4 pb-4 border-b border-yellow-600">
              <div className="text-sm text-gray-400 font-inter">Creator</div>
              <div className="text-base font-bold text-white font-roboto">{creatorName}</div>
              <div className="inline-block mt-2 px-2 py-1 bg-cyan-600 text-cyan-100 text-xs rounded font-inter">
                {category}
              </div>
            </div>

            {/* Data Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4 text-xs font-inter">
              <div>
                <div className="text-gray-500">Price</div>
                <div className="text-white font-courier font-bold">${currentPrice.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-gray-500">Fair Val.</div>
                <div className="text-white font-courier font-bold">${fairValuation.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-gray-500">Revenue</div>
                <div className="text-white font-courier font-bold">${revenue.toFixed(0)}</div>
              </div>
              <div>
                <div className="text-gray-500">Shares</div>
                <div className="text-white font-courier font-bold">{totalShares.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-gray-500">Vol. 24h</div>
                <div className="text-white font-courier font-bold">${volume24h.toFixed(0)}</div>
              </div>
              <div>
                <div className="text-gray-500">7d Change</div>
                <div className={`font-courier font-bold ${sevenDayChange >= 0 ? 'price-up' : 'price-down'}`}>
                  {sevenDayChange >= 0 ? '+' : ''}{sevenDayChange.toFixed(2)}%
                </div>
              </div>
            </div>

            {/* Sparkline Chart */}
            <div className="mb-4">
              <div className="text-xs text-gray-400 mb-2 font-inter">7 Days Price History</div>
              <svg viewBox="0 0 100 40" className="w-full h-12 sparkline-chart">
                <polyline
                  points={sparklinePoints}
                  fill="none"
                  stroke={priceChangeColor}
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="1000"
                  strokeDashoffset="1000"
                />
                <polyline
                  points={sparklinePoints}
                  fill={`${priceChangeColor}33`}
                  stroke="none"
                  opacity="0.3"
                />
              </svg>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 mt-auto">
              <button className="card-button w-full py-2 px-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-sm rounded transition-all">
                View Video
              </button>
              <button className="card-button w-full py-2 px-3 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-sm rounded transition-all">
                Buy Share
              </button>
              <button className="card-button w-full py-2 px-3 bg-green-600 hover:bg-green-500 text-black font-bold text-sm rounded transition-all">
                Boost $1
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
