import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, User, X } from 'lucide-react';

export default function Header({ isLoggedIn, onNavigate, currentPage, user }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    { id: 1, type: 'alert', title: 'Price Alert', message: 'AAPL reached $186', time: '5 mins ago' },
    { id: 2, type: 'success', title: 'Trade Filled', message: 'Your BTC order was filled', time: '15 mins ago' },
    { id: 3, type: 'info', title: 'Market Update', message: 'Fed announcement in 2 hours', time: '30 mins ago' },
  ]);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      setUserMenuOpen(false);
      setShowNotifications(false);
    };
    if (userMenuOpen || showNotifications) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [userMenuOpen, showNotifications]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {searchOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-20 px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          <div className="relative w-full max-w-2xl bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
            <form onSubmit={handleSearch} className="flex items-center gap-3 p-4 border-b border-slate-700">
              <Search className="text-slate-400" size={20} />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search markets, assets, help articles..."
                className="flex-1 bg-transparent text-white placeholder-slate-400 outline-none text-lg"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </form>
            <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
              <p className="text-slate-400 text-sm mb-3">Quick Links</p>
              {['Markets', 'Dashboard', 'Trading Guide', 'Account Settings'].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => { setSearchOpen(false); onNavigate(item.toLowerCase().replace(' ', '-')); }}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-700 text-slate-200 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="p-3 border-t border-slate-700 flex items-center justify-between text-xs text-slate-400">
              <span>Press ESC to close</span>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-slate-700 rounded">⌘</kbd>
                <kbd className="px-2 py-1 bg-slate-700 rounded">K</kbd>
                <span>to search</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700">
        <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-150 pointer-events-none" style={{ width: `${scrollProgress}%` }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div onClick={() => onNavigate('home')} className="cursor-pointer flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="g1" x1="0" x2="1">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                  <rect x="3" y="3" width="18" height="18" rx="4" fill="url(#g1)" />
                  <path d="M7 16L12 8L17 16" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text">
                Aurex Capital
              </span>
            </div>

            <nav className="hidden md:flex gap-8 items-center">
              <button onClick={() => onNavigate('home')} className={`transition-colors font-medium ${currentPage === 'home' ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`}>
                Home
              </button>
              <button onClick={() => onNavigate('markets')} className={`transition-colors font-medium ${currentPage === 'markets' ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`}>
                Markets
              </button>
              <button onClick={() => onNavigate('about')} className={`transition-colors font-medium ${currentPage === 'about' ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`}>
                About
              </button>
              <button onClick={() => onNavigate('contact')} className={`transition-colors font-medium ${currentPage === 'contact' ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`}>
                Contact
              </button>
            </nav>

            <div className="hidden md:flex gap-3 items-center">
              <button onClick={() => setSearchOpen(true)} className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors group relative" title="Search (⌘K)">
                <Search size={20} />
                <span className="absolute -bottom-8 right-0 bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  ⌘K
                </span>
              </button>

              {isLoggedIn ? (
                <>
                  <div className="relative">
                    <button onClick={(e) => { e.stopPropagation(); setShowNotifications(!showNotifications); }} className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors" title="Notifications">
                      <Bell size={20} />
                      {notificationCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                          {notificationCount}
                        </span>
                      )}
                    </button>
                    {showNotifications && (
                      <div className="absolute right-0 mt-2 w-80 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="px-4 py-3 border-b border-slate-700 flex justify-between items-center">
                          <h3 className="text-white font-bold">Notifications</h3>
                          <button onClick={(e) => { e.stopPropagation(); setNotificationCount(0); }} className="text-xs text-cyan-400 hover:text-cyan-300">
                            Mark all read
                          </button>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                          {notifications.map((notif) => (
                            <div key={notif.id} className="px-4 py-3 hover:bg-slate-700/50 transition-colors border-b border-slate-700/50 last:border-b-0 cursor-pointer">
                              <p className="text-white font-semibold text-sm">{notif.title}</p>
                              <p className="text-slate-400 text-xs mt-1">{notif.message}</p>
                              <p className="text-slate-500 text-xs mt-2">{notif.time}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <button onClick={(e) => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); }} className="flex items-center gap-2 p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center">
                        <User size={16} className="text-white" />
                      </div>
                    </button>
                    {userMenuOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-slate-800 rounded-xl shadow-2xl border border-slate-700 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="px-4 py-3 border-b border-slate-700">
                          <p className="text-white font-semibold">{user?.name || 'Guest User'}</p>
                          <p className="text-slate-400 text-sm">{user?.email || 'guest@aurex.com'}</p>
                        </div>
                        <button onClick={() => { onNavigate('dashboard'); setUserMenuOpen(false); }} className="w-full text-left px-4 py-2 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                          📊 Dashboard
                        </button>
                        <button onClick={() => { onNavigate('profile'); setUserMenuOpen(false); }} className="w-full text-left px-4 py-2 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                          👤 Profile
                        </button>
                        <button onClick={() => { onNavigate('settings'); setUserMenuOpen(false); }} className="w-full text-left px-4 py-2 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">
                          ⚙️ Settings
                        </button>
                        <div className="border-t border-slate-700 mt-2 pt-2">
                          <button onClick={() => { onNavigate('logout'); setUserMenuOpen(false); }} className="w-full text-left px-4 py-2 text-red-400 hover:bg-slate-700 transition-colors">
                            🚪 Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <button onClick={() => onNavigate('login')} className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors">
                    Login
                  </button>
                  <button onClick={() => onNavigate('register')} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-lg font-medium transition-all">
                    Sign Up
                  </button>
                </>
              )}
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-slate-300 hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-700 py-4 space-y-2 animate-in slide-in-from-top duration-200">
              <button onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded">Home</button>
              <button onClick={() => { onNavigate('markets'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded">Markets</button>
              <button onClick={() => { onNavigate('about'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded">About</button>
              <button onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded">Contact</button>
              <div className="border-t border-slate-700 pt-2 mt-2 space-y-2">
                {isLoggedIn ? (
                  <>
                    <button onClick={() => { onNavigate('dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 bg-blue-600 text-white rounded">Dashboard</button>
                    <button onClick={() => { onNavigate('logout'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-slate-300 hover:text-white">Logout</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-slate-300">Login</button>
                    <button onClick={() => { onNavigate('register'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 bg-blue-600 text-white rounded">Sign Up</button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
