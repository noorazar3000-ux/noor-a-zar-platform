import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase/config';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { motion } from 'framer-motion';

// 💎 Elite Institutional Components
import Button from '../components/Button';
import Card from '../components/Card';

interface Winner {
  id: string;
  mobile: string;
  prize: string;
  ticketID: string;
}

// 🔒 LOCKED: System Countdown Utility (Preserved Logic)
const CountdownTimer = ({ days }: { days: number }) => {
  const [timeLeft, setTimeLeft] = useState({ d: days, h: 14, m: 22, s: 55 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: 59, s: 59 };
        return { ...prev, h: prev.h > 0 ? prev.h - 1 : 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 justify-center mb-12">
      {[
        { l: 'Days', v: timeLeft.d }, { l: 'Hrs', v: timeLeft.h }, 
        { l: 'Min', v: timeLeft.m }, { l: 'Sec', v: timeLeft.s }
      ].map((u, i) => (
        <div key={i} className="group relative overflow-hidden bg-zinc-950 border border-white/10 w-20 py-5 rounded-2xl text-center shadow-2xl transition-all duration-500 hover:border-yellow-500/40">
          <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <p className="text-xl font-black text-yellow-500 leading-none font-mono tracking-tighter relative z-10 italic">{u.v.toString().padStart(2, '0')}</p>
          <p className="text-[7px] text-zinc-600 font-black uppercase tracking-[0.3em] mt-2 italic relative z-10">{u.l}</p>
        </div>
      ))}
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const [latestWinners, setLatestWinners] = useState<Winner[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userMobile, setUserMobile] = useState<string | null>(null);

  const slotsRef = useRef<HTMLDivElement>(null);
  const winnersRef = useRef<HTMLDivElement>(null);

  // 🛡️ LOCKED: Auth State Observer
  useEffect(() => {
    const mobile = localStorage.getItem('userMobile');
    if (mobile) {
      setIsLoggedIn(true);
      setUserMobile(mobile);
    }
  }, []);

  // 🔒 LOCKED: Drawing Data Structure (Preserved)
  const allDraws = [
    { id: 'slot_1', title: 'Gold Welfare Slot', prize: '5 Gram Gold', fee: '300 PKR', type: 'gold', days: 12, status: 'Active' },
    { id: 'slot_2', title: 'Gold Welfare Slot', prize: '10 Gram Gold', fee: '500 PKR', type: 'gold', days: 28, status: 'Active' },
    { id: 'slot_3', title: 'Silver Welfare Slot', prize: '10 Gram Silver', fee: '200 PKR', type: 'silver', days: 7, status: 'Active' },
    { id: 'slot_4', title: 'Silver Welfare Slot', prize: '20 Gram Silver', fee: '350 PKR', type: 'silver', days: 15, status: 'Active' },
    { id: 'slot_5', title: 'Premium Mega Slot', prize: 'Plot / Umrah / Car', fee: '5000 PKR', type: 'premium', days: 0, status: 'Locked' },
    { id: 'slot_6', title: 'Humanity Donation', prize: 'Blessings & Dua', fee: 'Any Amount', type: 'donation', days: 0, status: 'Impact' },
  ];

  // 🏆 LOCKED: Winner Sync logic
  useEffect(() => {
    const q = query(collection(db, 'winners'), orderBy('drawDate', 'desc'), limit(3));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const wData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Winner));
      setLatestWinners(wData);
    });
    return () => unsubscribe();
  }, []);

  const handleNavClick = (name: string, path: string) => {
    if (name === 'Slots' && slotsRef.current) {
      slotsRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (name === 'Winners' && winnersRef.current) {
      winnersRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(path);
    }
  };

  const PrizeIcon = ({ type }: { type: string }): React.ReactElement | null => {
    if (type === 'gold') return (
      <div className="relative group-hover:scale-110 transition-transform duration-1000">
        <div className="absolute inset-0 bg-yellow-500/20 blur-[100px] rounded-full animate-pulse opacity-50" />
        <img src="/assets/gold-bar.png" alt="Gold" className="relative w-72 h-52 object-contain drop-shadow-[0_45px_60px_rgba(0,0,0,1)] z-10" />
      </div>
    );
    if (type === 'silver') return (
      <div className="relative group-hover:scale-110 transition-transform duration-1000">
        <div className="absolute inset-0 bg-zinc-400/10 blur-[90px] rounded-full" />
        <img src="/assets/silver-bar.png" alt="Silver" className="relative w-64 h-52 object-contain drop-shadow-[0_45px_60px_rgba(0,0,0,1)] brightness-110 z-10" />
      </div>
    );
    if (type === 'premium') return (
      <div className="relative flex items-center justify-center group-hover:scale-110 transition-transform duration-1000 scale-90">
        <div className="absolute inset-0 bg-yellow-500/15 blur-[120px] animate-pulse" />
        <div className="p-3 bg-zinc-900 border border-white/10 rounded-[3.5rem] shadow-3xl overflow-hidden rotate-2 group-hover:rotate-0 transition-all duration-700">
          <img src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=400" className="w-56 h-40 object-cover rounded-[2.8rem] opacity-80 group-hover:opacity-100" alt="Premium" />
        </div>
      </div>
    );
    if (type === 'donation') return (
      <div className="relative flex items-center justify-center">
        <div className="w-36 h-36 bg-zinc-950 border border-white/5 rounded-[2.5rem] flex items-center justify-center backdrop-blur-3xl shadow-2xl group-hover:scale-110 transition-all duration-700 group-hover:border-yellow-500/40">
          <span className="text-6xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] grayscale group-hover:grayscale-0">❤️</span>
        </div>
      </div>
    );
    return null;
  };

  const handleParticipate = (slotId?: string) => {
    if (!isLoggedIn) navigate('/register');
    else navigate('/payment', { state: { selectedSlot: slotId || 'General' } });
  };

  return (
    <div className="pb-48 bg-[#050608] text-zinc-300 min-h-screen selection:bg-yellow-500/30 overflow-x-hidden font-sans relative">
      
      {/* 🧭 ELITE NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full h-32 px-6 md:px-12 flex justify-between items-center z-[200] bg-[#050608]/80 backdrop-blur-3xl border-b border-white/[0.03]">
        <div className="flex items-center gap-5 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src="/assets/logo.png" alt="Logo" className="h-14 w-auto object-contain group-hover:scale-110 transition-transform duration-500" />
          <div className="flex flex-col">
            <span className="text-white font-black tracking-[0.2em] uppercase italic text-xl leading-none">NOOR-E-ZAR</span>
            <span className="text-yellow-500/50 text-[8px] font-black uppercase tracking-[0.4em] mt-1.5 font-mono">Institutional Protocol</span>
          </div>
        </div>
        
        <div className="flex gap-10 items-center">
          <div className="hidden lg:flex gap-10">
            {['Registry', 'Protocol', 'Audit', 'Slots', 'Winners'].map((item) => (
              <button 
                key={item} 
                onClick={() => handleNavClick(item, `/${item.toLowerCase()}`)}
                className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] hover:text-white cursor-pointer transition-all italic"
              >
                {item}
              </button>
            ))}
          </div>
          <button 
            onClick={() => navigate(isLoggedIn ? '/dashboard' : '/register')} 
            className="bg-white text-black px-10 py-3.5 rounded-full hover:bg-yellow-500 transition-all group"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">
              {isLoggedIn ? 'Command Center' : 'Access System'}
            </span>
          </button>
        </div>
      </nav>

      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[101]" />

      {/* 🚀 HERO SECTION */}
      <section className="relative pt-64 pb-32 overflow-hidden min-h-[100vh] flex flex-col justify-center items-center">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <img src="/assets/roof.png" className="w-full h-full object-cover scale-110" alt="Background" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050608] via-transparent to-[#050608] z-[1]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center space-y-16 px-6"
        >
          <div className="flex flex-col items-center gap-8">
            <div className="inline-flex items-center gap-5 px-10 py-4 rounded-full border border-white/[0.06] bg-zinc-900/50 backdrop-blur-3xl">
              <span className={`w-2.5 h-2.5 ${isLoggedIn ? 'bg-green-500' : 'bg-yellow-500'} rounded-full animate-pulse shadow-[0_0_15px_currentColor]`} />
              <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.8em]">
                {isLoggedIn ? `NODE ACTIVE: ${userMobile}` : "National Distribution Ledger"}
              </p>
            </div>
          </div>

          <h1 className="text-[12vw] font-black text-white tracking-tighter leading-[0.75] uppercase italic">
            NOOR-E-<span className="text-transparent stroke-text">ZAR</span>
          </h1>

          <div className="max-w-4xl mx-auto space-y-12">
            <p className="text-zinc-600 text-[12px] md:text-[14px] font-black leading-loose tracking-[0.6em] uppercase">
              Authorized Provincial Asset Distribution <br/>
              via <span className="text-white">NZ-SHIELD</span> Verified Protocols
            </p>
            
            <div className="flex justify-center pt-8">
              <Button 
                onClick={() => navigate(isLoggedIn ? '/dashboard' : '/register')} 
                className="w-96 py-8 rounded-[2rem] text-[12px] tracking-[1em] uppercase italic font-black"
              >
                {isLoggedIn ? 'Enter Dashboard' : 'Begin Registry'}
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 💎 VAULTS GRID */}
      <section ref={slotsRef} className="max-w-[1600px] mx-auto px-8 md:px-20 pt-40 pb-60 space-y-40 relative z-30 scroll-mt-32">
        <div className="text-center space-y-8">
          <h2 className="text-7xl md:text-[10rem] font-black text-white uppercase tracking-tighter italic leading-none">
            LIVE <span className="text-transparent stroke-text">VAULTS</span>
          </h2>
          <div className="h-[1px] w-40 bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-24">
          {allDraws.map((draw, index) => (
            <motion.div 
              key={draw.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 1.2 }}
              onClick={draw.status !== 'Locked' ? () => handleParticipate(draw.id) : undefined}
              className={`group relative rounded-[4rem] border border-white/[0.04] bg-[#090a0c] p-12 transition-all duration-1000 
                ${draw.status === 'Locked' ? 'opacity-20 grayscale cursor-not-allowed' : 'hover:border-yellow-500/20 hover:shadow-6xl cursor-pointer hover:-translate-y-4'}`}
            >
              <div className="relative h-72 flex items-center justify-center mb-12">
                <PrizeIcon type={draw.type} />
              </div>
              
              {draw.status === 'Active' && <CountdownTimer days={draw.days} />}
              
              <div className="text-center space-y-12">
                <div className="bg-white/[0.01] py-10 rounded-[2.5rem] border border-white/[0.03] group-hover:bg-white/[0.02] transition-colors duration-700">
                  <h3 className={`text-4xl md:text-5xl font-black tracking-tighter italic uppercase ${draw.type === 'gold' || draw.type === 'premium' ? 'text-yellow-500' : 'text-white'}`}>{draw.prize}</h3>
                </div>
                
                <div className="pt-10 border-t border-white/[0.05] flex flex-col gap-10">
                  <div className="flex justify-between items-center px-6">
                    <div className="text-left space-y-1">
                      <p className="text-[9px] text-zinc-600 font-black uppercase tracking-widest italic font-mono">ALLOCATION_FEE</p>
                      <span className="text-lg text-white font-black font-mono">{draw.fee}</span>
                    </div>
                    <span className={`text-[10px] font-black uppercase tracking-[0.4em] italic px-5 py-2 rounded-full border ${draw.status === 'Active' ? 'text-green-500 border-green-500/20' : 'text-zinc-600 border-white/5'}`}>
                      {draw.status === 'Active' ? 'LIVE' : 'OFFLINE'}
                    </span>
                  </div>
                  <Button variant={draw.status === 'Active' ? 'primary' : 'secondary'} className="py-7 italic tracking-[0.8em] rounded-[1.5rem] text-[11px] font-black uppercase">
                    Initialize Entry
                  </Button>
                </div>
              </div>
              <span className="absolute bottom-6 right-10 text-[10rem] font-black text-white/[0.01] italic pointer-events-none group-hover:text-yellow-500/[0.02] transition-colors duration-1000">0{index+1}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🏆 WINNERS SECTION */}
      <section ref={winnersRef} className="max-w-[1400px] mx-auto px-8 pb-60 space-y-32 relative z-30 scroll-mt-32">
        <h2 className="text-7xl font-black text-white text-center uppercase italic tracking-tighter">VERIFIED <span className="text-yellow-500">BENEFICIARIES</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {latestWinners.length > 0 ? latestWinners.map((w, index) => (
            <motion.div key={w.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
              <div className="p-14 bg-[#090a0c] rounded-[3.5rem] border border-white/[0.04] hover:border-yellow-500/20 transition-all duration-700 text-center space-y-4">
                <h3 className="text-5xl font-black text-white italic font-mono tracking-tighter">{w.mobile.replace(/(\d{4})\d{4}(\d{2})/, '$1****$2')}</h3>
                <p className="text-yellow-500/50 font-black text-[11px] uppercase tracking-[0.6em] italic leading-none">{w.prize}</p>
                <div className="pt-6 opacity-10">
                   <div className="h-px w-full bg-white" />
                </div>
              </div>
            </motion.div>
          )) : (
            <div className="col-span-3 text-center py-24 animate-pulse text-zinc-800 font-black tracking-[1.5em] text-[10px] uppercase">Registry Syncing...</div>
          )}
        </div>
      </section>

      <style>{`
        .stroke-text { -webkit-text-stroke: 1px rgba(255,255,255,0.15); color: transparent; }
        @media (min-width: 1024px) { .stroke-text { -webkit-text-stroke: 4px rgba(255,255,255,0.1); } }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default Home;