import React, { useEffect, useRef } from 'react';
import { Maximize2, Settings, Download } from 'lucide-react';
export default function TradingViewWidget({ symbol = 'BTCUSD' }) {
  const containerRef = useRef(null);
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.innerHTML = `
        <div class="flex items-center justify-center h-full text-slate-400">
          <div class="text-center">
            <div class="text-6xl mb-4">📈</div>
            <p class="text-lg font-semibold">TradingView Chart</p>
            <p class="text-sm">${symbol}</p>
          </div>
        </div>
      `;
    }
  }, [symbol]);
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
      {}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-slate-900/50">
        <div className="flex items-center gap-4">
          <h3 className="text-white font-bold text-lg">{symbol}</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded text-sm transition-colors">1H</button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">4H</button>
            <button className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded text-sm transition-colors">1D</button>
            <button className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded text-sm transition-colors">1W</button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors" title="Settings">
            <Settings size={18} />
          </button>
          <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors" title="Download">
            <Download size={18} />
          </button>
          <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors" title="Fullscreen">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
      {}
      <div ref={containerRef} className="h-96 bg-slate-900" />
      {}
      <div className="grid grid-cols-4 gap-4 px-6 py-4 border-t border-slate-700 bg-slate-900/50">
        <div>
          <p className="text-slate-400 text-xs mb-1">Open</p>
          <p className="text-white font-semibold">$42,350</p>
        </div>
        <div>
          <p className="text-slate-400 text-xs mb-1">High</p>
          <p className="text-green-400 font-semibold">$43,120</p>
        </div>
        <div>
          <p className="text-slate-400 text-xs mb-1">Low</p>
          <p className="text-red-400 font-semibold">$41,890</p>
        </div>
        <div>
          <p className="text-slate-400 text-xs mb-1">Volume</p>
          <p className="text-white font-semibold">$2.4B</p>
        </div>
      </div>
    </div>
  );
}
