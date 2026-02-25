import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// 🛡️ LOCKED: Firebase Initialization (NZ-Shield Protocol)
import { auth } from './firebase/config'; 
import { signInAnonymously, onAuthStateChanged } from "firebase/auth";

// 📄 Page Imports
import Home from './pages/Home';
import Status from './pages/Status';
import Draws from './pages/Draws';
import Register from './pages/Register';
import Winners from './pages/Winners';
import Admin from './pages/Admin';
import Payment from './pages/Payment';
import Dashboard from './pages/Dashboard';
import Terms from './pages/Terms';
import About from './pages/About';
import Impact from './pages/Impact'; // 2026 Institutional Addition

// 🎨 Styles
import './style.css';

// 🔒 LOCKED: System Utility
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// 🔊 Pulse Engine: Institutional Feedback Loop
const PulseNotification = () => {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({ name: '', province: '', action: '' });

  const names = ["Ahmed", "Zain", "Sara", "Bilal", "Hamza", "Fatima", "Usman", "Ayesha", "Omar", "Zoya"];
  const provinces = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Gilgit-Baltistan", "Azad Kashmir"];
  const actions = [
    "secured a Gold Welfare Slot.", 
    "initiated structural contribution.", 
    "requested slot verification.", 
    "joined the Institutional mission."
  ];

  useEffect(() => {
    const trigger = () => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomProvince = provinces[Math.floor(Math.random() * provinces.length)];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      
      setData({ name: randomName, province: randomProvince, action: randomAction });
      setVisible(true);
      setTimeout(() => setVisible(false), 6000); 
    };

    const interval = setInterval(trigger, 45000); 
    const initialDelay = setTimeout(trigger, 8000); 

    return () => {
      clearInterval(interval);
      clearTimeout(initialDelay);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, x: -20, filter: "blur(10px)" }}
          className="fixed bottom-32 left-6 md:left-12 z-[110]"
        >
          <div className="bg-[#0d0f13]/90 backdrop-blur-3xl border border-white/[0.05] p-6 rounded-[2.5rem] shadow-3xl flex items-center gap-5 max-w-[360px]">
            <div className="relative">
              <div className="w-14 h-14 bg-yellow-500 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                <span className="brightness-0">💎</span>
              </div>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-4 border-[#0d0f13] rounded-full animate-pulse"></span>
            </div>
            <div>
              <p className="text-[11px] font-black text-white leading-tight uppercase tracking-[0.2em]">
                {data.name} <span className="text-gray-600 italic font-medium">from</span> <span className="text-yellow-500">{data.province}</span>
              </p>
              <p className="text-[10px] text-gray-500 font-black mt-2 leading-tight uppercase tracking-tighter opacity-70 italic">{data.action}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Page Transition Wrapper
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const AppContent = () => {
  const [userMobile, setUserMobile] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const mobile = localStorage.getItem('userMobile');
    setUserMobile(mobile);

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        signInAnonymously(auth)
          .then(() => console.log("🛡️ NZ-Shield: Secure Guest Link Active"))
          .catch((err) => console.error("🛡️ NZ-Shield Error:", err.message));
      }
    });

    const handleStorageChange = () => {
      const currentMobile = localStorage.getItem('userMobile');
      if (currentMobile !== userMobile) setUserMobile(currentMobile);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      unsubscribe();
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [userMobile]);

  const handleLogout = () => {
    if (window.confirm("PROTOCOL ALERT: Are you sure you want to terminate the secure session?")) {
      localStorage.clear(); 
      sessionStorage.removeItem('nz_admin_session');
      setUserMobile(null);
      window.location.href = "/"; 
    }
  };

  const navItemStyle = ({ isActive }: { isActive: boolean }) => 
    `relative transition-all duration-700 py-1 tracking-[0.6em] text-[10px] font-black uppercase ${isActive ? "text-yellow-500 italic" : "text-gray-600 hover:text-white"}`;

  const navLinks = [
    { name: 'Registry', path: '/' },
    { name: 'Protocol', path: '/about' },
    { name: 'Audit', path: '/status' },
    { name: 'Impact', path: '/impact' }, // Restored missing 2026 page
    { name: 'Slots', path: '/draws' },
    { name: 'Winners', path: '/winners' }
  ];

  return (
    <div className="min-h-screen bg-[#060709] text-gray-200 font-sans selection:bg-yellow-500/30 relative overflow-x-hidden">
      <ScrollToTop />
      <PulseNotification />

      {/* 🌫️ Institutional Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[200]"></div>

      {/* 🟢 Institutional Support Uplink */}
      <motion.a 
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/923XXXXXXXXX" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 right-6 md:right-12 z-[100] bg-[#0d0f13]/80 backdrop-blur-2xl p-6 rounded-[2rem] shadow-3xl border border-white/5 group hover:border-green-500/50 transition-all"
      >
        <svg className="w-6 h-6 fill-gray-600 group-hover:fill-[#25D366] transition-colors" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.147 1.416 4.697 1.417 5.428 0 9.848-4.418 9.851-9.847.002-2.628-1.02-5.101-2.877-6.958-1.856-1.856-4.33-2.878-6.957-2.88-5.429 0-9.848-4.419-9.851 9.848 0 1.708.433 3.378 1.252 4.853l-1.006 3.672 3.765-.988z"/>
        </svg>
      </motion.a>

      {/* 🧭 Desktop Navigation */}
      <nav className="hidden lg:flex sticky top-0 z-[100] bg-[#060709]/80 backdrop-blur-3xl border-b border-white/[0.03] px-10 md:px-20 py-8 justify-between items-center">
        <Link to="/" className="text-xl font-black italic tracking-tighter group flex items-center gap-4">
          <div className="flex gap-1">
            <div className="w-1.5 h-6 bg-yellow-500 rounded-full scale-y-50 group-hover:scale-y-100 transition-all duration-500"></div>
            <div className="w-1.5 h-6 bg-white/20 rounded-full scale-y-100 group-hover:bg-yellow-500/50 transition-all duration-500"></div>
          </div>
          <span className="uppercase tracking-[0.2em] text-white">NOOR-E-<span className="text-yellow-500">ZAR</span></span>
        </Link>
        
        <div className="flex items-center gap-14">
          {navLinks.map(link => (
            <NavLink key={link.path} to={link.path} className={navItemStyle}>{link.name}</NavLink>
          ))}
          {userMobile && (
            <NavLink to="/dashboard" className="text-yellow-500 flex items-center gap-3 group italic tracking-[0.5em] text-[10px] font-black uppercase">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-ping"></span>
              Ledger
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-6">
          {userMobile ? (
            <button onClick={handleLogout} className="px-8 py-3 bg-white/[0.02] text-gray-600 hover:text-red-500 hover:bg-red-500/5 rounded-2xl border border-white/[0.05] hover:border-red-500/20 transition-all text-[9px] font-black uppercase tracking-[0.4em] italic">
              Terminate
            </button>
          ) : (
            <Link to="/register" className="px-10 py-4 bg-yellow-500 text-black font-black text-[10px] rounded-2xl uppercase tracking-[0.6em] shadow-2xl hover:bg-white transition-all duration-700 italic">
              System Access
            </Link>
          )}
          
          <Link to="/admin" className="p-4 border border-white/[0.05] rounded-2xl bg-white/[0.02] hover:border-yellow-500/30 transition-all group">
            <div className="w-4 h-4 border-2 border-gray-700 group-hover:border-yellow-500 rounded-lg transition-colors rotate-45"></div>
          </Link>
        </div>
      </nav>

      {/* 📱 Mobile Institutional Dock (Elite 2026 Refinement) */}
      <div className="lg:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-[120] w-[92%] max-w-[400px]">
        <div className="bg-[#0d0f13]/90 backdrop-blur-4xl border border-white/[0.08] rounded-[2.5rem] px-8 py-5 flex items-center justify-between shadow-[0_40px_80px_rgba(0,0,0,0.9)]">
          <Link to="/" className="text-2xl font-black italic text-white tracking-tighter">
            N<span className="text-yellow-500">E</span>Z
          </Link>
          <div className="flex items-center gap-6">
            {userMobile && <div className="w-2 h-2 bg-yellow-500 rounded-full animate-ping"></div>}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="flex flex-col gap-1.5 p-2">
              <motion.span animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 8 : 0 }} className="w-8 h-[2px] bg-white rounded-full" />
              <motion.span animate={{ opacity: mobileMenuOpen ? 0 : 1 }} className="w-6 h-[2px] bg-yellow-500 rounded-full ml-auto" />
              <motion.span animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -8 : 0 }} className="w-8 h-[2px] bg-white rounded-full" />
            </button>
          </div>
        </div>
        
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="absolute bottom-24 left-0 w-full bg-[#0d0f13]/98 border border-white/[0.1] rounded-[3rem] p-8 space-y-1 shadow-4xl backdrop-blur-5xl"
            >
              {navLinks.map(link => (
                <Link key={link.path} to={link.path} onClick={() => setMobileMenuOpen(false)} className="block text-2xl font-black italic uppercase tracking-tighter text-white/40 hover:text-yellow-500 transition-colors p-5 border-b border-white/[0.03] active:bg-white/[0.02] rounded-xl">
                  {link.name}
                </Link>
              ))}
              {userMobile ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block text-2xl font-black italic uppercase tracking-tighter text-yellow-500 p-5">Ledger</Link>
                  <button onClick={handleLogout} className="w-full text-left text-2xl font-black italic uppercase tracking-tighter text-red-600 p-5">Terminate Session</button>
                </>
              ) : (
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block text-2xl font-black italic uppercase tracking-tighter text-yellow-500 p-5">System Access</Link>
              )}
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block text-[10px] font-black uppercase tracking-[0.5em] text-gray-700 pt-6 text-center">Terminal Access</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 🏢 Main Routing Engine */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/status" element={<PageWrapper><Status /></PageWrapper>} />
            <Route path="/impact" element={<PageWrapper><Impact /></PageWrapper>} />
            <Route path="/draws" element={<PageWrapper><Draws /></PageWrapper>} />
            <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
            <Route path="/winners" element={<PageWrapper><Winners /></PageWrapper>} />
            <Route path="/admin" element={<PageWrapper><Admin /></PageWrapper>} />
            <Route path="/payment" element={<PageWrapper><Payment /></PageWrapper>} />
            <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
            <Route path="/terms" element={<PageWrapper><Terms /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* 🏛️ Global Footer */}
      <footer className="mt-40 md:mt-60 border-t border-white/[0.03] py-24 md:py-40 bg-[#040508] relative">
        <div className="max-w-7xl mx-auto px-10 text-center relative z-10">
          <h4 className="text-5xl md:text-8xl font-black italic text-white uppercase mb-12 md:mb-16 tracking-tighter opacity-10 select-none">
            Institutional <span className="text-yellow-500">Ledger</span>
          </h4>
          
          <div className="flex flex-wrap justify-center gap-x-12 md:gap-x-20 gap-y-6 mb-20">
            {["About", "Impact", "Draws", "Winners", "Terms"].map((item) => (
              <Link 
                key={item}
                to={item === "Draws" ? "/draws" : `/${item.toLowerCase()}`} 
                className="text-[9px] md:text-[10px] font-black text-gray-700 hover:text-yellow-500 transition-all italic uppercase tracking-[0.6em]"
              >
                {item === "Draws" ? "Welfare Slots" : item}
              </Link>
            ))}
          </div>

          <div className="space-y-6 opacity-20">
            <p className="text-[8px] md:text-[9px] text-gray-500 font-black uppercase tracking-[0.8em] leading-loose max-w-2xl mx-auto">
              NZ-Shield Protocol Phase 2.6 • Pakistan Operations
            </p>
            <div className="flex justify-center gap-3">
              {[1, 0.5, 0.2].map((op, i) => (
                <div key={i} className="w-1 h-1 bg-white rounded-full" style={{ opacity: op }}></div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// 🛡️ Root Mounting Protocol
const App = () => <AppContent />;

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}