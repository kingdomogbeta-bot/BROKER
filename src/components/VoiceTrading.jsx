import React, { useState } from 'react';
import { Mic, MicOff, Zap } from 'lucide-react';
export default function VoiceTrading() {
  const [listening, setListening] = useState(false);
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState([
    { cmd: 'Buy 10 shares of AAPL', status: 'executed', time: '2m ago' },
    { cmd: 'Set stop loss at $180', status: 'executed', time: '5m ago' },
  ]);
  const toggleListening = () => {
    setListening(!listening);
    if (!listening) {
      setCommand('Listening...');
      setTimeout(() => {
        const commands = [
          'Buy 5 shares of Tesla',
          'Sell all Bitcoin',
          'Set alert for EUR/USD at 1.10',
          'Show my portfolio'
        ];
        setCommand(commands[Math.floor(Math.random() * commands.length)]);
      }, 1500);
    } else {
      setCommand('');
    }
  };
  return (
    <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Zap className="text-purple-400" size={24} />
        <h2 className="text-xl font-bold text-white">Voice Trading</h2>
        <span className="ml-auto text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-full">BETA</span>
      </div>
      <div className="text-center mb-6">
        <button
          onClick={toggleListening}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all transform ${
            listening 
              ? 'bg-red-500 hover:bg-red-600 scale-110 animate-pulse' 
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
          }`}
        >
          {listening ? <MicOff size={40} className="text-white" /> : <Mic size={40} className="text-white" />}
        </button>
        <p className="text-slate-300 mt-4 text-sm">
          {listening ? 'Listening...' : 'Click to start voice command'}
        </p>
      </div>
      {command && (
        <div className="p-4 bg-slate-900/50 border border-purple-500/30 rounded-lg mb-4">
          <p className="text-purple-300 text-sm font-mono">{command}</p>
        </div>
      )}
      <div className="space-y-2">
        <p className="text-xs text-slate-400 mb-2">Recent Commands:</p>
        {history.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg">
            <div>
              <p className="text-white text-sm">{item.cmd}</p>
              <p className="text-slate-500 text-xs">{item.time}</p>
            </div>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">✓ {item.status}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
        <p className="text-xs text-purple-300">
          💡 Try: "Buy 10 shares of Apple" or "Set stop loss at $150"
        </p>
      </div>
    </div>
  );
}
