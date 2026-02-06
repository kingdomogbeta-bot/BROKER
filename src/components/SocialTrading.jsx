import React, { useState } from 'react';
import { Users, TrendingUp, Copy, Star } from 'lucide-react';
export default function SocialTrading() {
  const traders = [
    { name: 'Alex Chen', avatar: '👨‍💼', roi: 156.8, followers: 2847, winRate: 87, trades: 342, risk: 'Medium' },
    { name: 'Sarah Miller', avatar: '👩‍💼', roi: 142.3, followers: 1923, winRate: 82, trades: 289, risk: 'Low' },
    { name: 'Mike Johnson', avatar: '👨‍💻', roi: 198.5, followers: 3521, winRate: 91, trades: 456, risk: 'High' },
    { name: 'Emma Davis', avatar: '👩‍🔬', roi: 134.7, followers: 1654, winRate: 79, trades: 267, risk: 'Low' },
  ];
  const [copied, setCopied] = useState(null);
  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Users className="text-cyan-400" size={24} />
        <h2 className="text-xl font-bold text-white">Top Traders</h2>
        <span className="ml-auto text-xs text-slate-400">Copy their trades</span>
      </div>
      <div className="space-y-4">
        {traders.map((trader, idx) => (
          <div key={idx} className="p-4 bg-gradient-to-r from-slate-900/50 to-slate-800/30 rounded-xl border border-slate-700/50 hover:border-cyan-500/30 transition">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{trader.avatar}</div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold">{trader.name}</span>
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  </div>
                  <span className="text-xs text-slate-400">{trader.followers.toLocaleString()} followers</span>
                </div>
              </div>
              <button
                onClick={() => { setCopied(idx); setTimeout(() => setCopied(null), 2000); }}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
                  copied === idx 
                    ? 'bg-green-500 text-white' 
                    : 'bg-cyan-500 hover:bg-cyan-600 text-white'
                }`}
              >
                {copied === idx ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div>
                <p className="text-xs text-slate-400">ROI</p>
                <p className="text-green-400 font-bold">+{trader.roi}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Win Rate</p>
                <p className="text-cyan-400 font-bold">{trader.winRate}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Trades</p>
                <p className="text-white font-bold">{trader.trades}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Risk</p>
                <p className={`font-bold ${trader.risk === 'Low' ? 'text-green-400' : trader.risk === 'Medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                  {trader.risk}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
