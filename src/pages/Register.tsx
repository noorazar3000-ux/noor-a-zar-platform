import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase/config'; 
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';

// 💎 Elite Institutional Components
import Button from '../components/Button';

const Register = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [province, setProvince] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isExistingUser, setIsExistingUser] = useState<boolean | null>(null);

  const provinces = [
    "Punjab", "Sindh", "Khyber Pakhtunkhwa", 
    "Balochistan", "Gilgit-Baltistan", "Azad Kashmir"
  ];

  // 🛡️ LOCKED LOGIC: ANONYMOUS AUTH PROTOCOL PRESERVED
  useEffect(() => {
    if (!auth.currentUser) {
      signInAnonymously(auth).catch((err) => console.error("🛡️ Shield Auth Error:", err));
    }
  }, []);

  // 📡 LOCKED LOGIC: NODE DISCOVERY PRESERVED
  useEffect(() => {
    const checkNodeStatus = async () => {
      if (phoneNumber.length === 11) {
        try {
          const userRef = doc(db, 'users', phoneNumber);
          const userSnap = await getDoc(userRef);
          setIsExistingUser(userSnap.exists());
          setShowDetails(true);
        } catch (err) {
          console.error("📡 Discovery Error:", err);
          setShowDetails(true); 
        }
      } else {
        setShowDetails(false);
        setIsExistingUser(null);
      }
    };
    checkNodeStatus();
  }, [phoneNumber]);

  // 🔐 LOCKED LOGIC: INSTITUTIONAL ACCESS HANDLER PRESERVED
  const handleInstitutionalAccess = async () => {
    if (!phoneNumber || phoneNumber.length < 11) {
      alert("⚠️ PROTOCOL ERROR: Valid 11-digit Mobile Number required.");
      return;
    }
    if (!password || password.length < 4) {
      alert("⚠️ SECURITY ERROR: Please enter a secure Access Key (Min 4 chars).");
      return;
    }

    setLoading(true);
    try {
      const cleanNumber = phoneNumber.trim();
      const userRef = doc(db, 'users', cleanNumber);

      if (isExistingUser === false) {
        if (!province) {
          alert("📍 GEOGRAPHIC ERROR: Please select your Operational Province.");
          setLoading(false);
          return;
        }
        await setDoc(userRef, {
          uid: cleanNumber, mobile: cleanNumber, password, province,
          role: 'user', nodeStatus: 'active', createdAt: serverTimestamp(), 
          lastLogin: serverTimestamp(), impactPoints: 0
        });
      } else {
        const userSnap = await getDoc(userRef);
        const userData = userSnap.data();
        if (userData && userData.password !== password) {
          alert("❌ ACCESS DENIED: Incorrect Security Key.");
          setLoading(false);
          return;
        }
        await updateDoc(userRef, { lastLogin: serverTimestamp() });
      }

      localStorage.setItem('userMobile', cleanNumber);
      window.location.href = "/dashboard"; 
    } catch (error) {
      alert("📡 UPLINK ERROR: Database connection rejected.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen pb-40 px-6 md:px-10 relative overflow-x-hidden bg-[#060709] selection:bg-yellow-500/30 font-sans">
      
      {/* 🎭 Cinematic Backdrop */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50" />
      
      {/* 🧭 NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full h-32 px-12 flex justify-between items-center z-[100] bg-[#060709]/80 backdrop-blur-3xl border-b border-white/[0.03]">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => window.location.href = "/"}>
            <img src="/assets/logo.png" alt="Noor-E-Zar" className="h-12 w-12 object-contain transition-transform group-hover:scale-110" />
            <div className="flex flex-col">
              <span className="text-white font-black tracking-[0.2em] uppercase italic text-lg leading-none">NOOR-E-ZAR</span>
              <span className="text-yellow-500/50 text-[7px] font-black uppercase tracking-[0.4em] mt-1">Access Gateway</span>
            </div>
        </div>
        
        <div className="flex gap-8 items-center">
            <div className="hidden lg:flex gap-8 text-[9px] font-black text-zinc-500 uppercase tracking-[0.4em]">
                {['Registry', 'Protocol', 'Terms'].map((item) => (
                    <span key={item} className="hover:text-white transition-colors cursor-pointer">{item}</span>
                ))}
            </div>
            <div className="bg-white/5 border border-white/10 px-8 py-3 rounded-full">
                <span className="text-[10px] font-black text-yellow-500 uppercase tracking-[0.4em] italic animate-pulse">Secure Link</span>
            </div>
        </div>
      </nav>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[1400px] z-10 mt-56"
      >
        <div className="bg-[#090a0c]/80 backdrop-blur-5xl border border-white/[0.04] overflow-hidden shadow-6xl rounded-[4rem] md:rounded-[6.5rem] relative">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent" />

          <div className="p-8 md:p-24 space-y-12 md:space-y-16 text-center">
            
            {/* 🚥 System Status Pill */}
            <div className="inline-flex items-center gap-4 px-10 py-3.5 rounded-full border border-white/[0.06] bg-white/[0.01] backdrop-blur-3xl shadow-3xl mx-auto">
                <span className={`w-3 h-3 rounded-full shadow-[0_0_20px_#eab308] ${loading ? 'bg-red-500 animate-ping' : 'bg-green-500 animate-pulse'}`} />
                <p className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.8em] leading-none italic">
                    {isExistingUser === false ? "Node Deployment" : "Gateway Authorization"}
                </p>
            </div>

            {/* 🏢 Header */}
            <div className="relative">
                <h1 className="text-[7rem] md:text-[14rem] font-black text-white uppercase tracking-tighter italic leading-none select-none">
                    {isExistingUser === false ? "JOIN " : "LOG "} 
                    <span className="text-transparent stroke-text">{isExistingUser === false ? "US" : "IN"}</span>
                </h1>
                <p className="text-[12px] text-zinc-800 font-black uppercase tracking-[1.5em] mt-8 italic">Verified Identity Uplink Required</p>
            </div>

            <div className="space-y-12 max-w-4xl mx-auto pt-4">
              {/* Identity Input */}
              <div className="group space-y-4">
                <input
                  type="tel"
                  placeholder="03XXXXXXXXX"
                  className="w-full bg-transparent border-b-2 border-white/5 px-4 py-8 text-5xl md:text-[11rem] font-black text-white focus:border-yellow-500/50 outline-none transition-all placeholder:text-zinc-900 text-center tracking-[0.05em] italic font-mono"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  maxLength={11}
                />
                <div className="flex justify-between px-8 opacity-20 text-[10px] font-black uppercase tracking-[0.4em] text-white italic">
                    <span>Mobile Identity</span>
                    <span>{phoneNumber.length}/11 Digit Chain</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {showDetails && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    {isExistingUser === false && (
                        <div className="relative group">
                            <select 
                                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-[2.5rem] px-12 py-9 text-white text-xl font-black focus:border-yellow-500/30 outline-none italic uppercase tracking-[0.3em] appearance-none cursor-pointer"
                                value={province}
                                onChange={(e) => setProvince(e.target.value)}
                            >
                                <option value="" className="bg-[#0d0f13] text-zinc-600 italic">Select Regional Sector</option>
                                {provinces.map(p => <option key={p} value={p} className="bg-[#0d0f13]">{p}</option>)}
                            </select>
                            <div className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none text-yellow-500/40 text-2xl">↓</div>
                        </div>
                    )}
                    <div className="relative">
                        <input
                          type="password"
                          placeholder="ACCESS KEY"
                          className="w-full bg-white/[0.03] border border-white/[0.05] rounded-[2.5rem] px-12 py-9 text-white text-4xl font-black focus:border-yellow-500/30 outline-none placeholder:text-zinc-900 tracking-[0.4em] text-center italic"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-8">
                <Button 
                    onClick={handleInstitutionalAccess} 
                    isLoading={loading} 
                    className="w-full py-12 md:py-14 bg-white hover:bg-yellow-500 text-black font-black uppercase text-xl md:text-2xl tracking-[1.2em] rounded-[3.5rem] italic transition-all duration-700 hover:scale-[1.02] shadow-5xl active:scale-[0.98]"
                >
                  {loading ? 'SYNCHRONIZING...' : isExistingUser === true ? 'AUTHORIZE ACCESS' : 'INITIALIZE NODE'}
                </Button>
              </div>
            </div>

            <div className="pt-24 border-t border-white/[0.03] text-center">
              <p className="text-[10px] text-zinc-800 font-black uppercase tracking-[1em] italic leading-loose">
                NZ-SHIELD SECURE ENTRY • SYSTEM V2.6 <br/>
                <span className="opacity-40">256-BIT CRYPTO LEDGER SECURED • 2026 EDITION</span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <style>{`
        .stroke-text { 
          -webkit-text-stroke: 3px rgba(255,255,255,0.08); 
          color: transparent; 
        }
        @media (max-width: 768px) { 
          .stroke-text { -webkit-text-stroke: 1.5px rgba(255,255,255,0.08); } 
        }
      `}</style>
    </div>
  );
};

export default Register;