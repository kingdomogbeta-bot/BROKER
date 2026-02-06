import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, PieChart, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
export default function PortfolioOverview() {
  const [portfolioValue, setPortfolioValue] = useState(125430.50);
  const [dailyChange, setDailyChange] = useState(2340.25);
  const [dailyChangePercent, setDailyChangePercent] = useState(1.9);
  const assets = [
    { name: 'Bitcoin', symbol: 'BTC', amount: 2.5, value: 105875, change: 3.2, color: 'from-orange-500 to-yellow-500' },
    { name: 'Ethereum', symbol: 'ETH', amount: 15, value: 33679, change: -1.5, color: 'from-purple-500 to-pink-500' },
    { name: 'Stocks', symbol: 'AAPL', amount: 50, value: 9311, change: 2.1, color: 'from-blue-500 to-cyan-500' },
    { name: 'Forex', symbol: 'EUR/USD', amount: 10000, value: 10842, change: 0.8, color: 'from-green-500 to-emerald-500' },
  ];
  const stats = [
    { label: 'Total Profit', value: '$24,340', change: '+18.5%', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Win Rate', value: '68.5%', change: '+5.2%', icon: Activity, color: 'text-blue-400' },
    { label: 'Total Trades', value: '1,247', change: '+124', icon: PieChart, color: 'text-purple-400' },
    { label: 'Avg. Return', value: '12.3%', change: '+2.1%', icon: DollarSign, color: 'text-cyan-400' },
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      const change = (Math.random() - 0.5) * 100;
      setPortfolioValue(prev => prev + change);
      setDailyChange(prev => prev + change);
      setDailyChangePercent((change / portfolioValue) * 100);
    }, 5000);
    return () => clearInterval(interval);
  }, [portfolioValue]);
  return (
    <div className="space-y-6">
      {}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent" />
        <div className="relative">
          <p className="text-blue-100 text-sm font-medium mb-2">Total Portfolio Value</p>
          <h2 className="text-white text-5xl font-bold mb-4">
            ${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${dailyChange >= 0 ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
              {dailyChange >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              <span className="font-semibold">
                ${Math.abs(dailyChange).toFixed(2)} ({dailyChangePercent >= 0 ? '+' : ''}{dailyChangePercent.toFixed(2)}%)
              </span>
            </div>
            <span className="text-blue-200 text-sm">Today</span>
          </div>
        </div>
      </div>
      {}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 border border-slate-700 hover:border-slate-600 transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-3">
              <stat.icon size={24} className={stat.color} />
              <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
            </div>
            <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
            <p className="text-white text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
      {}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700">
        <h3 className="text-white font-bold text-xl mb-6">Asset Allocation</h3>
        <div className="space-y-4">
          {assets.map((asset, idx) => {
            const percentage = (asset.value / portfolioValue) * 100;
            return (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-r ${asset.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                      {asset.symbol.slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{asset.name}</p>
                      <p className="text-slate-400 text-sm">{asset.amount} {asset.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${asset.value.toLocaleString()}</p>
                    <p className={`text-sm font-semibold ${asset.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {asset.change >= 0 ? '+' : ''}{asset.change}%
                    </p>
                  </div>
                </div>
                <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${asset.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
