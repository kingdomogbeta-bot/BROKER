import React from 'react';
import PortfolioOverview from '../components/PortfolioOverview';
import TradingViewWidget from '../components/TradingViewWidget';
import PriceAlert from '../components/PriceAlert';
import ActivityFeed from '../components/ActivityFeed';
import MarketTicker from '../components/MarketTicker';
export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text mb-4">
            Component Showcase
          </h1>
          <p className="text-slate-400 text-lg">
            Explore all the modern components in your trading platform
          </p>
        </div>
        {}
        <section className="mb-16">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Market Ticker</h2>
            <p className="text-slate-400">Real-time scrolling market data</p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-700">
            <MarketTicker />
          </div>
        </section>
        {}
        <section className="mb-16">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Portfolio Overview</h2>
            <p className="text-slate-400">Comprehensive portfolio dashboard with real-time updates</p>
          </div>
          <PortfolioOverview />
        </section>
        {}
        <section className="mb-16">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Trading Chart Widget</h2>
            <p className="text-slate-400">Professional charting with multiple timeframes</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TradingViewWidget symbol="BTCUSD" />
            <TradingViewWidget symbol="ETHUSD" />
          </div>
        </section>
        {}
        <section className="mb-16">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Dashboard Widgets</h2>
            <p className="text-slate-400">Price alerts and activity monitoring</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PriceAlert />
            <ActivityFeed />
          </div>
        </section>
        {}
        <section className="mb-16">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Key Features</h2>
            <p className="text-slate-400">What makes these components special</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Real-time Updates</h3>
              <p className="text-slate-400">
                All components update in real-time with smooth animations and transitions.
              </p>
            </div>
            {}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-400 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Fully Responsive</h3>
              <p className="text-slate-400">
                Perfect display on all devices from mobile to desktop with adaptive layouts.
              </p>
            </div>
            {}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-400 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Modern Design</h3>
              <p className="text-slate-400">
                Beautiful gradients, smooth animations, and professional UI patterns.
              </p>
            </div>
            {}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-400 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⌨️</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Keyboard Shortcuts</h3>
              <p className="text-slate-400">
                Power user features with ⌘K search and ESC to close modals.
              </p>
            </div>
            {}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-400 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔔</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Smart Alerts</h3>
              <p className="text-slate-400">
                Set custom price alerts and get notified when targets are reached.
              </p>
            </div>
            {}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-400 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Advanced Charts</h3>
              <p className="text-slate-400">
                Professional charting tools with multiple timeframes and indicators.
              </p>
            </div>
          </div>
        </section>
        {}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-8">Platform Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <p className="text-5xl font-bold text-white mb-2">7</p>
                <p className="text-blue-100">New Components</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-white mb-2">10+</p>
                <p className="text-blue-100">Animations</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-white mb-2">100%</p>
                <p className="text-blue-100">Responsive</p>
              </div>
              <div>
                <p className="text-5xl font-bold text-white mb-2">∞</p>
                <p className="text-blue-100">Possibilities</p>
              </div>
            </div>
          </div>
        </section>
        {}
        <section className="text-center">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-12 border border-slate-700">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Start Trading?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              Experience the power of modern trading with our professional-grade platform.
              Join thousands of successful traders today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg">
                Get Started Free →
              </button>
              <button className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 rounded-lg font-semibold transition-all">
                View Documentation
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
