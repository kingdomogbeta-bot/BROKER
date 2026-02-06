import React from 'react';
import { Activity } from 'lucide-react';
export default function MarketHeatmap() {
  const sectors = [
    { name: 'Tech', change: 2.8, size: 'large' },
    { name: 'Finance', change: -1.2, size: 'large' },
    { name: 'Energy', change: 4.5, size: 'medium' },
    { name: 'Healthcare', change: 1.3, size: 'medium' },
    { name: 'Consumer', change: -0.8, size: 'medium' },
    { name: 'Industrial', change: 0.5, size: 'small' },
    { name: 'Materials', change: -2.1, size: 'small' },
    { name: 'Utilities', change: 0.2, size: 'small' },
    { name: 'Real Estate', change: -1.5, size: 'small' },
  ];
  const getColor = (change) => {
    if (change > 3) return 'bg-green-600';
    if (change > 1) return 'bg-green-500';
    if (change > 0) return 'bg-green-400';
    if (change > -1) return 'bg-red-400';
    if (change > -3) return 'bg-red-500';
    return 'bg-red-600';
  };
  const getSize = (size) => {
    if (size === 'large') return 'col-span-2 row-span-2';
    if (size === 'medium') return 'col-span-2';
    return 'col-span-1';
  };
  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Activity className="text-cyan-400" size={24} />
        <h2 className="text-xl font-bold text-white">Market Heatmap</h2>
        <span className="ml-auto text-xs text-slate-400">Sector Performance</span>
      </div>
      <div className="grid grid-cols-4 gap-3 h-80">
        {sectors.map((sector, idx) => (
          <div
            key={idx}
            className={`${getSize(sector.size)} ${getColor(sector.change)} rounded-lg p-4 flex flex-col justify-between hover:opacity-90 transition cursor-pointer group`}
          >
            <div>
              <p className="text-white font-bold text-lg">{sector.name}</p>
              <p className="text-white/80 text-xs mt-1">Sector</p>
            </div>
            <div>
              <p className="text-white font-bold text-2xl">{sector.change > 0 ? '+' : ''}{sector.change}%</p>
              <p className="text-white/70 text-xs">24h Change</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-6 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-600 rounded" />
          <span className="text-slate-400">Strong Gain</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-400 rounded" />
          <span className="text-slate-400">Gain</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-400 rounded" />
          <span className="text-slate-400">Loss</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 rounded" />
          <span className="text-slate-400">Strong Loss</span>
        </div>
      </div>
    </div>
  );
}
