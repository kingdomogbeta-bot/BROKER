import React, { useState } from 'react';
import { Bell, Lock, Globe, Moon, Sun, Shield, Mail, Smartphone } from 'lucide-react';
export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    tradingAlerts: true,
    marketNews: true,
    twoFactorAuth: false,
    darkMode: true,
    language: 'en',
    timezone: 'UTC',
  });
  const toggleSetting = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Settings</h1>
        {}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="text-cyan-400" size={24} />
            <h2 className="text-xl font-bold text-white">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
              <div>
                <p className="text-white font-semibold">Email Notifications</p>
                <p className="text-slate-400 text-sm">Receive updates via email</p>
              </div>
              <button
                onClick={() => toggleSetting('emailNotifications')}
                className={`w-12 h-6 rounded-full transition ${settings.emailNotifications ? 'bg-cyan-500' : 'bg-slate-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition transform ${settings.emailNotifications ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
              <div>
                <p className="text-white font-semibold">Push Notifications</p>
                <p className="text-slate-400 text-sm">Get instant alerts on your device</p>
              </div>
              <button
                onClick={() => toggleSetting('pushNotifications')}
                className={`w-12 h-6 rounded-full transition ${settings.pushNotifications ? 'bg-cyan-500' : 'bg-slate-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition transform ${settings.pushNotifications ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
              <div>
                <p className="text-white font-semibold">Trading Alerts</p>
                <p className="text-slate-400 text-sm">Price alerts and trade updates</p>
              </div>
              <button
                onClick={() => toggleSetting('tradingAlerts')}
                className={`w-12 h-6 rounded-full transition ${settings.tradingAlerts ? 'bg-cyan-500' : 'bg-slate-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition transform ${settings.tradingAlerts ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
              <div>
                <p className="text-white font-semibold">Market News</p>
                <p className="text-slate-400 text-sm">Daily market updates and insights</p>
              </div>
              <button
                onClick={() => toggleSetting('marketNews')}
                className={`w-12 h-6 rounded-full transition ${settings.marketNews ? 'bg-cyan-500' : 'bg-slate-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition transform ${settings.marketNews ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </div>
        {}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="text-green-400" size={24} />
            <h2 className="text-xl font-bold text-white">Security</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
              <div>
                <p className="text-white font-semibold">Two-Factor Authentication</p>
                <p className="text-slate-400 text-sm">Add extra security to your account</p>
              </div>
              <button
                onClick={() => toggleSetting('twoFactorAuth')}
                className={`w-12 h-6 rounded-full transition ${settings.twoFactorAuth ? 'bg-green-500' : 'bg-slate-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition transform ${settings.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            <button className="w-full p-4 bg-slate-900/50 rounded-lg text-left hover:bg-slate-900 transition">
              <p className="text-white font-semibold">Change Password</p>
              <p className="text-slate-400 text-sm">Update your account password</p>
            </button>
            <button className="w-full p-4 bg-slate-900/50 rounded-lg text-left hover:bg-slate-900 transition">
              <p className="text-white font-semibold">Active Sessions</p>
              <p className="text-slate-400 text-sm">Manage your logged-in devices</p>
            </button>
          </div>
        </div>
        {}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="text-purple-400" size={24} />
            <h2 className="text-xl font-bold text-white">Preferences</h2>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-slate-900/50 rounded-lg">
              <label className="text-white font-semibold block mb-2">Language</label>
              <select
                value={settings.language}
                onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="zh">Chinese</option>
              </select>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-lg">
              <label className="text-white font-semibold block mb-2">Timezone</label>
              <select
                value={settings.timezone}
                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="UTC">UTC</option>
                <option value="EST">EST (New York)</option>
                <option value="PST">PST (Los Angeles)</option>
                <option value="GMT">GMT (London)</option>
                <option value="JST">JST (Tokyo)</option>
              </select>
            </div>
          </div>
        </div>
        {}
        <button className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-lg font-semibold transition">
          Save All Settings
        </button>
      </div>
    </div>
  );
}
