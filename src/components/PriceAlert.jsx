import React, { useState } from 'react';
import { Bell, Plus, Trash2, Check, X } from 'lucide-react';
export default function PriceAlert() {
  const [alerts, setAlerts] = useState([
    { id: 1, symbol: 'BTC/USD', price: 45000, condition: 'above', active: true },
    { id: 2, symbol: 'ETH/USD', price: 2000, condition: 'below', active: true },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newAlert, setNewAlert] = useState({ symbol: '', price: '', condition: 'above' });
  const handleAddAlert = () => {
    if (newAlert.symbol && newAlert.price) {
      setAlerts([...alerts, { ...newAlert, id: Date.now(), active: true }]);
      setNewAlert({ symbol: '', price: '', condition: 'above' });
      setShowForm(false);
    }
  };
  const toggleAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, active: !alert.active } : alert
    ));
  };
  const deleteAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
            <Bell size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Price Alerts</h3>
            <p className="text-slate-400 text-sm">{alerts.length} active alerts</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          {showForm ? <X size={20} /> : <Plus size={20} />}
        </button>
      </div>
      {}
      {showForm && (
        <div className="mb-6 p-4 bg-slate-900/50 rounded-xl border border-slate-700 space-y-3">
          <input
            type="text"
            placeholder="Symbol (e.g., BTC/USD)"
            value={newAlert.symbol}
            onChange={(e) => setNewAlert({ ...newAlert, symbol: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
          <div className="flex gap-3">
            <select
              value={newAlert.condition}
              onChange={(e) => setNewAlert({ ...newAlert, condition: e.target.value })}
              className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="above">Above</option>
              <option value="below">Below</option>
            </select>
            <input
              type="number"
              placeholder="Price"
              value={newAlert.price}
              onChange={(e) => setNewAlert({ ...newAlert, price: e.target.value })}
              className="flex-1 px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={handleAddAlert}
            className="w-full py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all"
          >
            Create Alert
          </button>
        </div>
      )}
      {}
      <div className="space-y-3">
        {alerts.length === 0 ? (
          <p className="text-slate-400 text-center py-8">No alerts set. Create one to get started!</p>
        ) : (
          alerts.map(alert => (
            <div
              key={alert.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                alert.active 
                  ? 'bg-slate-900/50 border-slate-700' 
                  : 'bg-slate-900/20 border-slate-800 opacity-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleAlert(alert.id)}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    alert.active 
                      ? 'bg-green-500 border-green-500' 
                      : 'border-slate-600'
                  }`}
                >
                  {alert.active && <Check size={14} className="text-white" />}
                </button>
                <div>
                  <p className="text-white font-semibold">{alert.symbol}</p>
                  <p className="text-slate-400 text-sm">
                    Alert when price goes {alert.condition} ${alert.price}
                  </p>
                </div>
              </div>
              <button
                onClick={() => deleteAlert(alert.id)}
                className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
