import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';
export default function Leaderboard() {
  const leaders = [
    { rank: 1, name: 'CryptoKing', profit: 45820, roi: 228, trades: 156, badge: '👑' },
    { rank: 2, name: 'ForexMaster', profit: 38950, roi: 195, trades: 142, badge: '🥈' },
    { rank: 3, name: 'StockGuru', profit: 32100, roi: 161, trades: 128, badge: '🥉' },
    { rank: 4, name: 'TradeNinja', profit: 28400, roi: 142, trades: 119, badge: '⭐' },
    { rank: 5, name: 'BullRun', profit: 25600, roi: 128, trades: 105, badge: '⭐' },
    { rank: 6, name: 'MarketWolf', profit: 22800, roi: 114, trades: 98, badge: '⭐' },
    { rank: 7, name: 'PipHunter', profit: 19500, roi: 98, trades: 87, badge: '⭐' },
    { rank: 8, name: 'ChartPro', profit: 17200, roi: 86, trades: 76, badge: '⭐' },
  ];
  const getRankColor = (rank) => {
    if (rank === 1) return 'from-yellow-500 to-orange-500';
    if (rank === 2) return 'from-slate-400 to-slate-500';
    if (rank === 3) return 'from-orange-600 to-orange-700';
    return 'from-slate-700 to-slate-800';
  };
  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="text-yellow-400" size={24} />
        <h2 className="text-xl font-bold text-white">Leaderboard</h2>
        <span className="ml-auto text-xs text-slate-400">Top Performers</span>
      </div>
      <div className="space-y-2">
        {leaders.map((leader) => (
          <div
            key={leader.rank}
            className={`p-4 rounded-xl bg-gradient-to-r ${getRankColor(leader.rank)} hover:scale-[1.02] transition-transform cursor-pointer`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-3xl">{leader.badge}</div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold">#{leader.rank}</span>
                    <span className="text-white font-semibold">{leader.name}</span>
                  </div>
                  <div className="flex gap-4 text-xs text-white/70 mt-1">
                    <span>{leader.trades} trades</span>
                    <span>ROI: {leader.roi}%</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-bold text-lg">+${leader.profit.toLocaleString()}</p>
                <p className="text-white/70 text-xs">Total Profit</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg text-center">
        <p className="text-cyan-400 font-semibold mb-1">Your Rank: #42</p>
        <p className="text-slate-400 text-xs">Keep trading to climb the leaderboard!</p>
      </div>
    </div>
  );
}
