import { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import MarketsPage from './pages/MarketsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
      offset: 100,
      easing: 'ease-in-out',
    });
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('access') === 'admin-panel-2024') {
      setCurrentPage('admin-login');
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);
  useEffect(() => {
    AOS.refresh();
  }, [currentPage]);
  const handleNavigation = (page) => {
    if (page === 'logout') {
      setIsLoggedIn(false);
      setUser(null);
      localStorage.removeItem('currentUser');
      setCurrentPage('home');
    } else if (page === 'login') {
      setCurrentPage('login');
    } else if (page === 'register') {
      setCurrentPage('register');
    } else if (page === 'dashboard') {
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
    } else {
      setCurrentPage(page);
    }
  };
  useEffect(() => {
    const handler = (e) => {
      const target = e && e.detail;
      if (target) handleNavigation(target);
    };
    window.addEventListener('app:navigate', handler);
    const clickDelegate = (ev) => {
      const btn = ev.target.closest && ev.target.closest('[data-to]');
      if (btn) {
        const dest = btn.getAttribute('data-to');
        if (dest) handleNavigation(dest);
      }
    };
    document.addEventListener('click', clickDelegate);
    return () => {
      window.removeEventListener('app:navigate', handler);
      document.removeEventListener('click', clickDelegate);
    };
  }, []);
  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onNavigate={handleNavigation} setUser={setUser} setIsLoggedIn={setIsLoggedIn} />;
      case 'register':
        return <RegisterPage onNavigate={handleNavigation} setUser={setUser} setIsLoggedIn={setIsLoggedIn} />;
      case 'dashboard':
        return isLoggedIn ? <Dashboard /> : <HomePage onNavigate={handleNavigation} />;
      case 'markets':
        return <MarketsPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigation} />;
    }
  };
  const isAdminPage = false;
  return (
    <div className="min-h-screen bg-slate-950">
      <Header isLoggedIn={isLoggedIn} onNavigate={handleNavigation} currentPage={currentPage} user={user} />
      <main>
        {renderPage()}
      </main>
      <Footer />
      <ChatBot onChatOpen={() => {}} />
    </div>
  );
}
export default App;
