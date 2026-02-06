import React, { useState } from 'react';
import { Zap, TrendingUp, DollarSign, BarChart3, Wallet, ArrowUpRight } from 'lucide-react';
export default function QuickActions({ onNavigate }) {
  const [hoveredAction, setHoveredAction] = useState(null);
  const actions = [
    { id: 'trade', icon: TrendingUp, label: 'Quick Trade', color: 'from-blue-500 to-cyan-400', page: 'dashboard' },
    { id: 'deposit', icon: Wallet, label: 'Deposit', color: 'from-green-500 to-emerald-400', page: 'dashboard' },
    { id: 'markets', icon: BarChart3, label: 'Markets', color: 'from-purple-500 to-pink-400', page: 'markets' },
    { id: 'signals', icon: Zap, label: 'AI Signals', color: 'from-orange-500 to-red-400', page: 'dashboard' },
  ];
  return (
    <div className="fixed bottom-40 right-8 z-40 flex flex-col gap-3">
      {actions.map((action, idx) => (
        <button
          key={action.id}
          onClick={() => onNavigate(action.page)}
          onMouseEnter={() => setHoveredAction(action.id)}
          onMouseLeave={() => setHoveredAction(null)}
          className={`group relative w-14 h-14 bg-gradient-to-r ${action.color} rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300`}
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          <action.icon size={24} className="text-white" />
          {}
          <div className={`absolute right-16 bg-slate-900 text-white px-3 py-2 rounded-lg whitespace-nowrap text-sm font-medium shadow-xl border border-slate-700 transition-all duration-200 ${hoveredAction === action.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'}`}>
            {action.label}
            <ArrowUpRight size={14} className="inline ml-1" />
          </div>
          {}
          <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 group-hover:animate-ping" />
        </button>
      ))}
    </div>
  );
}
