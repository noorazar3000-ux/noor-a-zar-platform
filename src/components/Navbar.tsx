import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Simulated Auth State
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Draws', path: '/draws' },
    { name: 'Winners', path: '/winners' },
    { name: 'Impact', path: '/impact' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Status', path: '/status' },
  ];

  // 🔒 Log In / Log Out Toggle (Preserved Logic)
  const handleAuthAction = () => {
    setIsLoggedIn(!isLoggedIn);
    setIsOpen(false);
  };

  return (
    <>
      {/* 🖥️ Desktop Navigation (Elite Institutional Header) */}
      <nav className="fixed top-0 left-0 w-full z-[200] hidden md:flex items-center justify-between px-16 py-10 backdrop-blur-3xl bg-[#060709]/80 border-b border-white/[0.03]">
        <Link to="/" className="group flex items-center gap-4">
          <div className="relative h-12 w-12 flex items-center justify-center">
            <div className="absolute inset-0 bg-yellow-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            <img src="/assets/logo.png" alt="Noor-E-Zar" className="h-full w-full object-contain relative z-10 transition-transform duration-700 group-hover:scale-110" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black tracking-[0.2em] uppercase italic text-2xl leading-none">
              NOOR<span className="text-yellow-500 italic">-E-</span>ZAR
            </span>
            <span className="text-yellow-500/40 text-[7px] font-black uppercase tracking-[0.5em] mt-1">National Asset Ledger</span>
          </div>
        </Link>

        {/* 📡 Navigation Uplinks */}
        <div className="flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path}
              className={`relative text-[10px] font-black uppercase tracking-[0.5em] transition-all duration-500 italic ${
                location.pathname === link.path ? 'text-yellow-500' : 'text-zinc-500 hover:text-white hover:tracking-[0.7em]'
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div 
                  layoutId="navUnderline"
                  className="absolute -bottom-4 left-0 w-full h-[2px] bg-yellow-500 shadow-[0_0_15px_#eab308]"
                />
              )}
            </Link>
          ))}
        </div>

        {/* 🔐 Authentication Terminal */}
        <div className="flex items-center gap-6">
          <button 
            onClick={handleAuthAction}
            className={`px-10 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.6em] italic transition-all duration-700 border shadow-2xl ${
              isLoggedIn 
              ? 'bg-transparent border-red-500/20 text-red-500 hover:bg-red-500 hover:text-black hover:shadow-red-500/20' 
              : 'bg-yellow-500 border-transparent text-black hover:bg-white hover:scale-105 active:scale-95'
            }`}
          >
            {isLoggedIn ? 'Terminate Session' : 'Access Node'}
          </button>
        </div>
      </nav>

      {/* 📱 Mobile Floating Command Hub */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] md:hidden w-[92%]">
        <div className="bg-[#0a0c10]/90 backdrop-blur-5xl border border-white/[0.08] rounded-[2.5rem] px-8 py-5 flex items-center justify-between shadow-6xl">
          <Link to="/" className="flex items-center gap-3">
             <img src="/assets/logo.png" className="w-8 h-8 object-contain" alt="Logo" />
             <span className="text-xl font-black italic tracking-tighter text-white uppercase">N-E-Z</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <div className="h-4 w-[1px] bg-white/10" />
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="relative w-14 h-14 flex flex-col items-center justify-center gap-1.5 bg-yellow-500/5 border border-yellow-500/20 rounded-full active:scale-90 transition-all duration-500"
            >
              <motion.span 
                animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 4 : 0, backgroundColor: isOpen ? '#FFF' : '#eab308' }}
                className="w-6 h-[2px] rounded-full"
              />
              <motion.span 
                animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -4 : 0, backgroundColor: isOpen ? '#FFF' : '#eab308' }}
                className="w-6 h-[2px] rounded-full"
              />
            </button>
          </div>
        </div>

        {/* Mobile Full-Screen Neural Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 50 }}
              className="absolute bottom-24 left-0 w-full bg-[#060709] border border-white/[0.08] rounded-[3.5rem] p-8 shadow-7xl overflow-hidden backdrop-blur-5xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/[0.05] blur-[80px] -z-10" />
              
              <div className="space-y-2">
                <p className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.8em] ml-4 mb-4 italic">Protocol Directory</p>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block text-5xl font-black italic uppercase tracking-tighter p-4 rounded-3xl transition-all ${
                        location.pathname === link.path 
                        ? 'text-yellow-500 bg-yellow-500/5' 
                        : 'text-zinc-800 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="h-[1px] bg-white/[0.03] my-8" />
                
                <button 
                  onClick={handleAuthAction}
                  className={`w-full py-9 rounded-[2.5rem] text-[12px] font-black uppercase tracking-[0.6em] italic transition-all active:scale-95 ${
                    isLoggedIn 
                    ? 'bg-red-500/5 text-red-500 border border-red-500/20' 
                    : 'bg-yellow-500 text-black shadow-4xl'
                  }`}
                >
                  {isLoggedIn ? 'TERMINATE SESSION' : 'INITIATE LOG IN'}
                </button>
                <p className="text-center text-[8px] text-zinc-700 font-black uppercase tracking-[1em] mt-8 opacity-40 italic">Institutional Security v2.6.4</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Navbar;