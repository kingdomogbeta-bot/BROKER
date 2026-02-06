import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
export default function MarketTicker() {
  const [markets, setMarkets] = useState([
    { symbol: 'BTC/USD', price: 42350.50, change: 2.5 },
    { symbol: 'ETH/USD', price: 2245.30, change: -1.2 },
    { symbol: 'EUR/USD', price: 1.0842, change: 0.8 },
    { symbol: 'GBP/USD', price: 1.2654, change: -0.5 },
    { symbol: 'GOLD', price: 2045.50, change: 1.3 },
    { symbol: 'AAPL', price: 186.23, change: 3.2 },
    { symbol: 'TSLA', price: 242.84, change: -2.1 },
    { symbol: 'NVDA', price: 495.22, change: 4.5 },
  ]);
  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets(prev => prev.map(market => ({
        ...market,
        price: market.price + (Math.random() - 0.5) * 10,
        change: market.change + (Math.random() - 0.5) * 0.5,
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="bg-slate-900/50 border-b border-slate-800 overflow-hidden">
      <div className="flex animate-scroll-left">
        {[...markets, ...markets].map((market, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 px-6 py-3 border-r border-slate-800 whitespace-nowrap"
          >
            <span className="text-slate-300 font-semibold">{market.symbol}</span>
            <span className="text-white font-bold">${market.price.toFixed(2)}</span>
            <span className={`flex items-center gap-1 text-sm font-semibold ${market.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {market.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {market.change >= 0 ? '+' : ''}{market.change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
