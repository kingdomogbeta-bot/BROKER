import React, { useState } from 'react';
import { Calendar, TrendingUp, AlertCircle } from 'lucide-react';
export default function EconomicCalendar() {
  const events = [
    { time: '08:30', event: 'US Non-Farm Payrolls', impact: 'high', forecast: '185K', previous: '216K', currency: 'USD' },
    { time: '10:00', event: 'Fed Interest Rate Decision', impact: 'high', forecast: '5.50%', previous: '5.50%', currency: 'USD' },
    { time: '12:30', event: 'ECB Press Conference', impact: 'high', forecast: '-', previous: '-', currency: 'EUR' },
    { time: '14:00', event: 'UK GDP Growth', impact: 'medium', forecast: '0.2%', previous: '0.3%', currency: 'GBP' },
    { time: '16:00', event: 'Oil Inventory Report', impact: 'medium', forecast: '-2.1M', previous: '-1.5M', currency: 'USD' },
  ];
  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="text-cyan-400" size={24} />
        <h2 className="text-xl font-bold text-white">Economic Calendar</h2>
        <span className="ml-auto text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">LIVE</span>
      </div>
      <div className="space-y-3">
        {events.map((event, idx) => (
          <div key={idx} className="p-4 bg-slate-900/50 rounded-lg border border-slate-700/50 hover:border-cyan-500/30 transition group">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-cyan-400 font-mono text-sm">{event.time}</span>
                <span className={`w-2 h-2 rounded-full ${event.impact === 'high' ? 'bg-red-500 animate-pulse' : 'bg-yellow-500'}`} />
                <span className="text-white font-medium text-sm">{event.event}</span>
              </div>
              <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">{event.currency}</span>
            </div>
            <div className="flex gap-6 text-xs text-slate-400 ml-20">
              <span>Forecast: <span className="text-cyan-400">{event.forecast}</span></span>
              <span>Previous: <span className="text-slate-300">{event.previous}</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
