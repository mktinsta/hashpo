import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, Star, Zap, AlertCircle } from 'lucide-react';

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
  const priceChangeColor = isPriceUp ? '#16C784' : '#E5533D';
  
  // Determine card border color based on performance
  let cardBorderClass = 'card-flat';
  if (isPriceUp && priceChange24h > 5) cardBorderClass = 'card-up';
  if (!isPriceUp && priceChange24h < -5) cardBorderClass = 'card-down';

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
    <div className={`card-container h-[360px] w-[280px] rounded-2xl overflow-hidden ${cardBorderClass}`}>
      <div className="card-inner h-full w-full">
        
        {/* ===== FRONT: VIDEO EXPERIENCE ===== */}
        <div className="card-front relative bg-white flex flex-col">
          {/* Status Badge - top corner */}
          <div className="absolute top-3 left-3 z-10">
            {getStatusBadge()}
          </div>

          {/* Video Thumbnail with Play Icon */}
          <div
            className="video-thumb"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(10, 30, 63, 0.3), rgba(10, 30, 63, 0.3)), url(${thumbnailUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          {/* Video Info - bottom section */}
          <div className="flex-1 flex flex-col justify-between p-3">
            {/* Video Title */}
            <div className="video-title line-clamp-2">
              {videoTitle}
            </div>

            {/* Creator, Duration, Views */}
            <div className="space-y-1">
              <div className="text-muted flex items-center gap-2">
                <span className="font-bold">{creatorName}</span>
                <span>•</span>
                <span>{duration}</span>
              </div>
              <div className="text-muted">
                {formatViews(views)} views
              </div>
            </div>
          </div>

          {/* Ticker small on front */}
          <div className="absolute top-12 right-2 text-xs font-bold opacity-40" style={{ color: '#0A1E3F' }}>
            {ticker}
          </div>
        </div>

        {/* ===== BACK: MARKET / TRADING INFORMATION ===== */}
        <div className="card-back relative bg-white flex flex-col p-4" style={{ borderColor: 'inherit' }}>
          
          {/* Large Ticker Symbol - PROMINENT on back */}
          <div className="text-center mb-4 pb-3 border-b border-blue-line">
            <div className="price-big" style={{ fontSize: '42px', color: '#1677FF' }}>
              {ticker}
            </div>
            <div className="text-muted text-xs">Trading Asset</div>
          </div>

          {/* Financial Grid */}
          <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
            <div className="bg-pearl p-2 rounded-md">
              <div className="text-muted text-xs">Price</div>
              <div className="price-small">${currentPrice.toFixed(2)}</div>
            </div>
            <div className="bg-pearl p-2 rounded-md">
              <div className="text-muted text-xs">24h Change</div>
              <div className={isPriceUp ? 'price-up' : 'price-down'}>
                {isPriceUp ? '+' : ''}{priceChange24h.toFixed(2)}%
              </div>
            </div>
            <div className="bg-pearl p-2 rounded-md">
              <div className="text-muted text-xs">Fair Val.</div>
              <div className="price-small">${fairValuation.toFixed(2)}</div>
            </div>
            <div className="bg-pearl p-2 rounded-md">
              <div className="text-muted text-xs">Revenue</div>
              <div className="price-small">${(revenue / 1000).toFixed(0)}K</div>
            </div>
            <div className="bg-pearl p-2 rounded-md">
              <div className="text-muted text-xs">Shares</div>
              <div className="price-small">{(totalShares / 1000000).toFixed(1)}M</div>
            </div>
            <div className="bg-pearl p-2 rounded-md">
              <div className="text-muted text-xs">Vol. 24h</div>
              <div className="price-small">${(volume24h / 1000).toFixed(0)}K</div>
            </div>
            <div className="bg-pearl p-2 rounded-md col-span-2">
              <div className="text-muted text-xs">7d Change</div>
              <div className={sevenDayChange >= 0 ? 'price-up' : 'price-down'}>
                {sevenDayChange >= 0 ? '+' : ''}{sevenDayChange.toFixed(2)}%
              </div>
            </div>
          </div>

          {/* Sparkline Chart */}
          <div className="mb-4">
            <div className="text-muted text-xs mb-2">7 Days Price History</div>
            <svg viewBox="0 0 100 40" className="w-full h-10 sparkline-chart">
              <polyline
                points={sparklinePoints}
                fill="none"
                stroke={priceChangeColor}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
              <polyline
                points={sparklinePoints}
                fill={`${priceChangeColor}33`}
                stroke="none"
                opacity="0.2"
              />
            </svg>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 mt-auto">
            <button className="btn btn-blue w-full">
              View Video
            </button>
            <button className="btn btn-green w-full">
              Buy Share
            </button>
            <button className="btn btn-boost w-full justify-center">
              Boost
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
