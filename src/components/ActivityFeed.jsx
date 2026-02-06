import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, TrendingDown, DollarSign, Users, Award, Clock } from 'lucide-react';
export default function ActivityFeed() {
  const [activities, setActivities] = useState([
    { id: 1, type: 'trade', user: 'John D.', action: 'bought', asset: 'BTC', amount: '0.5', value: '$21,175', time: '2m ago', profit: true },
    { id: 2, type: 'trade', user: 'Sarah M.', action: 'sold', asset: 'ETH', amount: '5', value: '$11,226', time: '5m ago', profit: true },
    { id: 3, type: 'achievement', user: 'Mike R.', action: 'earned', asset: 'Gold Trader', badge: true, time: '12m ago' },
    { id: 4, type: 'trade', user: 'Emma W.', action: 'bought', asset: 'AAPL', amount: '100', value: '$18,623', time: '18m ago', profit: false },
    { id: 5, type: 'deposit', user: 'Alex K.', action: 'deposited', amount: '$5,000', time: '25m ago' },
    { id: 6, type: 'trade', user: 'Chris P.', action: 'sold', asset: 'GOLD', amount: '10oz', value: '$20,455', time: '32m ago', profit: true },
  ]);
  useEffect(() => {
    const interval = setInterval(() => {
      const newActivity = {
        id: Date.now(),
        type: ['trade', 'deposit', 'achievement'][Math.floor(Math.random() * 3)],
        user: ['John D.', 'Sarah M.', 'Mike R.', 'Emma W.'][Math.floor(Math.random() * 4)],
        action: ['bought', 'sold'][Math.floor(Math.random() * 2)],
        asset: ['BTC', 'ETH', 'AAPL', 'GOLD'][Math.floor(Math.random() * 4)],
        amount: (Math.random() * 10).toFixed(2),
        value: `$${(Math.random() * 50000).toFixed(0)}`,
        time: 'Just now',
        profit: Math.random() > 0.5,
      };
      setActivities(prev => [newActivity, ...prev.slice(0, 9)]);
    }, 10000);
    return () => clearInterval(interval);
  }, []);
  const getIcon = (type) => {
    switch (type) {
      case 'trade': return TrendingUp;
      case 'deposit': return DollarSign;
      case 'achievement': return Award;
      default: return Activity;
    }
  };
  const getColor = (type, profit) => {
    if (type === 'achievement') return 'from-yellow-500 to-orange-500';
    if (type === 'deposit') return 'from-green-500 to-emerald-500';
    return profit ? 'from-green-500 to-emerald-500' : 'from-red-500 to-pink-500';
  };
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <Activity size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Live Activity</h3>
            <p className="text-slate-400 text-sm">Real-time trading feed</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-green-400">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm font-semibold">Live</span>
        </div>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {activities.map((activity, idx) => {
          const Icon = getIcon(activity.type);
          const colorClass = getColor(activity.type, activity.profit);
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-slate-600 transition-all hover:scale-[1.02] animate-in slide-in-from-top duration-200"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className={`w-10 h-10 bg-gradient-to-r ${colorClass} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <Icon size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-white font-semibold text-sm">
                      {activity.user}
                      {activity.type === 'achievement' && (
                        <span className="ml-2 text-yellow-400">🏆</span>
                      )}
                    </p>
                    <p className="text-slate-400 text-sm">
                      {activity.action}{' '}
                      {activity.type === 'trade' && (
                        <>
                          <span className="text-cyan-400 font-semibold">{activity.amount} {activity.asset}</span>
                          {' '}for{' '}
                          <span className="text-white font-semibold">{activity.value}</span>
                        </>
                      )}
                      {activity.type === 'deposit' && (
                        <span className="text-green-400 font-semibold">{activity.amount}</span>
                      )}
                      {activity.type === 'achievement' && (
                        <span className="text-yellow-400 font-semibold">{activity.asset}</span>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs flex-shrink-0">
                    <Clock size={12} />
                    {activity.time}
                  </div>
                </div>
                {activity.type === 'trade' && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className={`px-2 py-1 rounded text-xs font-semibold ${
                      activity.profit 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {activity.profit ? '+' : '-'}{(Math.random() * 5).toFixed(2)}%
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-400 text-sm">
          <Users size={16} />
          <span>2,847 traders online</span>
        </div>
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors">
          View All →
        </button>
      </div>
    </div>
  );
}
