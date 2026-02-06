import React, { useState } from 'react';
import { Calculator, AlertTriangle } from 'lucide-react';
export default function RiskCalculator() {
  const [data, setData] = useState({ balance: 10000, risk: 2, entry: 100, stop: 95 });
  const calculatePosition = () => {
    const riskAmount = (data.balance * data.risk) / 100;
    const stopDistance = Math.abs(data.entry - data.stop);
    const positionSize = stopDistance > 0 ? riskAmount / stopDistance : 0;
    const totalCost = positionSize * data.entry;
    return { riskAmount, positionSize: positionSize.toFixed(2), totalCost: totalCost.toFixed(2) };
  };
  const result = calculatePosition();
  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="text-cyan-400" size={24} />
        <h2 className="text-xl font-bold text-white">Risk Calculator</h2>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-400 block mb-2">Account Balance</label>
            <input
              type="number"
              value={data.balance}
              onChange={(e) => setData({ ...data, balance: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-sm focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-2">Risk %</label>
            <input
              type="number"
              value={data.risk}
              onChange={(e) => setData({ ...data, risk: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-sm focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-2">Entry Price</label>
            <input
              type="number"
              value={data.entry}
              onChange={(e) => setData({ ...data, entry: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-sm focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-2">Stop Loss</label>
            <input
              type="number"
              value={data.stop}
              onChange={(e) => setData({ ...data, stop: parseFloat(e.target.value) })}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-sm focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>
        <div className="p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300 text-sm">Risk Amount:</span>
              <span className="text-red-400 font-bold">${result.riskAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300 text-sm">Position Size:</span>
              <span className="text-cyan-400 font-bold">{result.positionSize} units</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300 text-sm">Total Cost:</span>
              <span className="text-white font-bold">${result.totalCost}</span>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-2 p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
          <AlertTriangle size={16} className="text-orange-400 mt-0.5" />
          <p className="text-xs text-orange-300">Never risk more than 2% per trade. Adjust position size accordingly.</p>
        </div>
      </div>
    </div>
  );
}
