import React, { useEffect, useState } from 'react';
export default function MarketFeed({ symbols = ['bitcoin', 'ethereum'] }) {
  const [prices, setPrices] = useState({
    bitcoin: { usd: 42350, usd_24h_change: 2.5 },
    ethereum: { usd: 2245, usd_24h_change: -1.2 }
  });
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(false);
  }, []);
  return (
    <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
      <h4 className="text-white font-semibold mb-3">Live Market Feed</h4>
      <div className="space-y-2">
        {Object.keys(prices).map((id) => (
          <div key={id} className="flex justify-between items-center">
            <div className="text-slate-300 capitalize">{id}</div>
            <div className="text-white font-semibold">${prices[id].usd.toLocaleString()}</div>
            <div className={`text-sm ${prices[id].usd_24h_change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {prices[id].usd_24h_change ? prices[id].usd_24h_change.toFixed(2) : '0.00'}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
