import React, { useState, useEffect } from 'react';
import { User, Mail, MapPin, DollarSign, Calendar, Edit2, Save, X } from 'lucide-react';
export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setFormData(userData);
    }
  }, []);
  const handleSave = () => {
    localStorage.setItem('currentUser', JSON.stringify(formData));
    setUser(formData);
    setIsEditing(false);
  };
  if (!user) return null;
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">My Profile</h1>
        {}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                <User size={40} className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                <p className="text-slate-400">@{user.username || user.email.split('@')[0]}</p>
              </div>
            </div>
            <button
              onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition flex items-center gap-2"
            >
              {isEditing ? <X size={18} /> : <Edit2 size={18} />}
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-slate-400 block mb-2">Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
                />
              ) : (
                <p className="text-white font-semibold">{user.name}</p>
              )}
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-2">Email Address</label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
                />
              ) : (
                <p className="text-white font-semibold">{user.email}</p>
              )}
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-2">Country</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.country || ''}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
                />
              ) : (
                <p className="text-white font-semibold">{user.country || 'Not set'}</p>
              )}
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-2">Currency</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.currency || ''}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
                />
              ) : (
                <p className="text-white font-semibold">{user.currency || 'USD'}</p>
              )}
            </div>
          </div>
          {isEditing && (
            <button
              onClick={handleSave}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-lg font-semibold transition flex items-center gap-2"
            >
              <Save size={18} />
              Save Changes
            </button>
          )}
        </div>
        {}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="text-green-400" size={24} />
              <h3 className="text-slate-400 text-sm">Account Balance</h3>
            </div>
            <p className="text-2xl font-bold text-white">$125,000</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="text-cyan-400" size={24} />
              <h3 className="text-slate-400 text-sm">Member Since</h3>
            </div>
            <p className="text-2xl font-bold text-white">Jan 2024</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <User className="text-purple-400" size={24} />
              <h3 className="text-slate-400 text-sm">Account Type</h3>
            </div>
            <p className="text-2xl font-bold text-white">Pro Trader</p>
          </div>
        </div>
      </div>
    </div>
  );
}
