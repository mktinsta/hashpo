import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, Star, Zap, AlertCircle, Play } from 'lucide-react';

interface VideoCardProps {
  // Video metadata
  videoTitle: string;
  creatorName: string;
  duration: string;
  views: number;
  
  // Market data
  ticker: string;
  currentPrice: number;
  priceChange24h: number;
  fairValuation: number;
  revenue: number;
  totalShares: number;
  volume24h: number;
  sevenDayChange: number;
  sparklineData: number[];
  
  // Visual
  thumbnailUrl: string;
  status?: 'featured' | 'new-ipo' | 'top-gainer' | 'low-volume';
}

export default function VideoCard({
  videoTitle,
  creatorName,
  duration,
  views,
  ticker,
  currentPrice,
  priceChange24h,
  fairValuation,
  revenue,
  totalShares,
  volume24h,
  sevenDayChange,
  sparklineData,
  thumbnailUrl,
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

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  return (
    <div className="card-container h-[360px] w-[280px] rounded-lg overflow-hidden">
      <div className="card-inner h-full w-full">
        
        {/* ===== FRONT: VIDEO EXPERIENCE ===== */}
        <div
          className="card-front relative"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(15, 15, 30, 0.6), rgba(15, 15, 30, 0.6)), url(${thumbnailUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Status Badge - small corner */}
          <div className="absolute top-2 left-2 z-10">
            {getStatusBadge()}
          </div>

          {/* Play Icon - centered with subtle glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-white rounded-full opacity-0 group-hover:opacity-20 transition-opacity blur-lg" style={{ width: '80px', height: '80px' }}></div>
              <Play 
                size={80} 
                className="text-white drop-shadow-lg"
                fill="white"
                style={{
                  filter: '0 0 20px rgba(255, 255, 255, 0.5)',
                }}
              />
            </div>
          </div>

          {/* Video Info - bottom section */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4 space-y-2">
            {/* Video Title */}
            <div className="text-white font-bold text-base leading-tight line-clamp-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              {videoTitle}
            </div>

            {/* Creator, Duration, Views */}
            <div className="text-xs text-gray-300 space-y-1" style={{ fontFamily: "'Inter', sans-serif" }}>
              <div className="flex items-center gap-2">
                <span className="font-medium">{creatorName}</span>
                <span className="text-gray-500">•</span>
                <span>{duration}</span>
              </div>
              <div className="text-gray-400">
                {formatViews(views)} views
              </div>
            </div>
          </div>

          {/* Ticker small/hidden on front */}
          <div className="absolute top-12 right-2 text-xs font-mono text-gray-500 opacity-50">
            {ticker}
          </div>
        </div>

        {/* ===== BACK: MARKET / TRADING INFORMATION ===== */}
        <div className="card-back border-2" style={{ borderColor: '#FFD700', backgroundColor: '#1A1A2E' }}>
          <div className="p-4 h-full flex flex-col overflow-y-auto">
            
            {/* Large Ticker Symbol - PROMINENT on back */}
            <div className="mb-4 pb-3 border-b border-yellow-600/50">
              <div className="ticker-symbol text-center" style={{ fontSize: '48px', marginBottom: '4px' }}>
                {ticker}
              </div>
              <div className="text-center text-sm font-inter text-gray-400">
                Trading Asset
              </div>
            </div>

            {/* Financial Grid */}
            <div className="grid grid-cols-2 gap-2 mb-4 text-xs font-inter">
              <div className="bg-gray-900/50 p-2 rounded">
                <div className="text-gray-500 text-xs">Price</div>
                <div className="text-white font-mono font-bold text-sm">${currentPrice.toFixed(2)}</div>
              </div>
              <div className="bg-gray-900/50 p-2 rounded">
                <div className="text-gray-500 text-xs">24h Change</div>
                <div className={`font-mono font-bold text-sm ${isPriceUp ? 'price-up' : 'price-down'}`}>
                  {isPriceUp ? '+' : ''}{priceChange24h.toFixed(2)}%
                </div>
              </div>
              <div className="bg-gray-900/50 p-2 rounded">
                <div className="text-gray-500 text-xs">Fair Val.</div>
                <div className="text-white font-mono font-bold text-sm">${fairValuation.toFixed(2)}</div>
              </div>
              <div className="bg-gray-900/50 p-2 rounded">
                <div className="text-gray-500 text-xs">Revenue</div>
                <div className="text-white font-mono font-bold text-sm">${(revenue / 1000).toFixed(0)}K</div>
              </div>
              <div className="bg-gray-900/50 p-2 rounded">
                <div className="text-gray-500 text-xs">Shares</div>
                <div className="text-white font-mono font-bold text-sm">{(totalShares / 1000000).toFixed(1)}M</div>
              </div>
              <div className="bg-gray-900/50 p-2 rounded">
                <div className="text-gray-500 text-xs">Vol. 24h</div>
                <div className="text-white font-mono font-bold text-sm">${(volume24h / 1000).toFixed(0)}K</div>
              </div>
              <div className="bg-gray-900/50 p-2 rounded col-span-2">
                <div className="text-gray-500 text-xs">7d Change</div>
                <div className={`font-mono font-bold text-sm ${sevenDayChange >= 0 ? 'price-up' : 'price-down'}`}>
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
              <button className="card-button w-full py-2 px-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-xs rounded transition-all">
                View Video
              </button>
              <button className="card-button w-full py-2 px-3 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xs rounded transition-all">
                Buy Share
              </button>
              <button className="card-button w-full py-2 px-3 bg-green-600 hover:bg-green-500 text-black font-bold text-xs rounded transition-all">
                Boost $1
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
