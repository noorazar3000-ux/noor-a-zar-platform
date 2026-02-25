import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../firebase/config';
import { doc, onSnapshot } from 'firebase/firestore';

// 💎 Elite Institutional Components
import Button from '../components/Button';

const Draws = () => {
  const navigate = useNavigate();

  // 🔒 LOCKED Data Structure preserved
  const draws = [
    { id: 'slot_1', title: 'Gold Welfare Slot', prize: '5 Gram Gold', fee: '300 PKR', type: 'gold', cycle: '15 Days', status: 'Active' },
    { id: 'slot_2', title: 'Gold Welfare Slot', prize: '10 Gram Gold', fee: '500 PKR', type: 'gold', cycle: '30 Days', status: 'Active' },
    { id: 'slot_3', title: 'Silver Welfare Slot', prize: '10 Gram Silver', fee: '200 PKR', type: 'silver', cycle: '10 Days', status: 'Active' },
    { id: 'slot_4', title: 'Silver Welfare Slot', prize: '20 Gram Silver', fee: '350 PKR', type: 'silver', cycle: '20 Days', status: 'Active' },
    { id: 'slot_5', title: 'Premium Mega Slot', prize: 'Plot / Umrah / Car', fee: '5000 PKR', type: 'premium', cycle: 'Soon', status: 'Locked' },
    { id: 'slot_6', title: 'Humanity Donation', prize: 'Blessings & Dua', fee: 'Any Amount', type: 'donation', cycle: 'Unlimited', status: 'Impact' },
  ];

  // 📡 REAL-TIME LEDGER (Locked Logic preserved)
  const [liveCounts, setLiveCounts] = useState<{ [key: string]: number }>({
    slot_1: 1420, slot_2: 890, slot_3: 2140, slot_4: 1560, slot_5: 0, slot_6: 12050
  });

  useEffect(() => {
    const metaRef = doc(db, 'system', 'draw_stats');
    const unsubscribe = onSnapshot(metaRef, (docSnap) => {
      if (docSnap.exists()) {
        setLiveCounts(docSnap.data().counts);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleParticipate = (slotId: string) => {
    const user = localStorage.getItem('userMobile');
    if (!user) { navigate('/register'); } 
    else { navigate('/payment', { state: { selectedSlot: slotId } }); }
  };

  const PrizeIcon = ({ type }: { type: string }) => {
    if (type === 'gold') return (
      <div className="relative group-hover:scale-110 transition-all duration-1000">
        <div className="absolute inset-0 bg-yellow-500/10 blur-[120px] rounded-full animate-pulse" />
        <img src="/assets/gold-bar.png" alt="Gold" className="relative w-80 h-64 object-contain drop-shadow-[0_45px_70px_rgba(0,0,0,1)] z-10 brightness-110" />
      </div>
    );
    if (type === 'silver') return (
      <div className="relative group-hover:scale-110 transition-all duration-1000">
        <div className="absolute inset-0 bg-zinc-400/10 blur-[120px] rounded-full" />
        <img src="/assets/silver-bar.png" alt="Silver" className="relative w-72 h-64 object-contain drop-shadow-[0_45px_70px_rgba(0,0,0,1)] brightness-125 z-10" />
      </div>
    );
    if (type === 'premium') return (
      <div className="relative flex items-center justify-center group-hover:scale-110 transition-all duration-1000 scale-90">
        <div className="absolute inset-0 bg-yellow-500/5 blur-[150px] animate-pulse" />
        <div className="p-4 bg-zinc-900/50 border border-white/10 rounded-[4rem] shadow-5xl overflow-hidden rotate-2 group-hover:rotate-0 transition-transform duration-700 backdrop-blur-3xl">
            <img src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=400" className="w-64 h-44 object-cover rounded-[3rem] opacity-40 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-1000" alt="Umrah" />
        </div>
      </div>
    );
    if (type === 'donation') return (
      <div className="relative flex items-center justify-center group-hover:scale-110 transition-all duration-700">
        <div className="w-48 h-48 bg-zinc-950/50 border border-white/5 rounded-full flex items-center justify-center backdrop-blur-3xl shadow-6xl group-hover:border-yellow-500/40">
          <span className="text-8xl filter drop-shadow-[0_0_25px_rgba(255,255,255,0.15)] grayscale group-hover:grayscale-0 transition-all duration-700">❤️</span>
        </div>
      </div>
    );
    return null;
  };

  return (
    <div className="min-h-screen bg-[#050608] text-zinc-400 pb-64 overflow-x-hidden selection:bg-yellow-500/30 font-sans">
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50" />

      {/* 🏛️ ELITE NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full h-32 px-12 flex justify-between items-center z-[200] bg-[#050608]/80 backdrop-blur-4xl border-b border-white/[0.03]">
        <div className="flex items-center gap-5 cursor-pointer group" onClick={() => navigate('/')}>
          <img src="/assets/logo.png" alt="Logo" className="h-12 w-12 object-contain group-hover:scale-110 transition-transform duration-500" />
          <div className="flex flex-col">
            <span className="text-white font-black tracking-[0.2em] uppercase italic text-lg leading-none">NOOR-E-ZAR</span>
            <span className="text-yellow-500/50 text-[7px] font-black uppercase tracking-[0.4em] mt-1 font-mono">Market Terminal</span>
          </div>
        </div>
        <div 
          onClick={() => navigate('/dashboard')}
          className="bg-white/5 border border-white/10 px-10 py-4 rounded-full cursor-pointer hover:bg-yellow-500 hover:text-black transition-all group"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.5em] italic">Access Command Center</span>
        </div>
      </nav>

      {/* 🏛️ Hero Section */}
      <section className="relative pt-72 pb-40 overflow-hidden text-center px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[700px] bg-yellow-500/[0.02] blur-[180px] rounded-full" />
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 space-y-16"
        >
          <div className="inline-flex items-center gap-6 px-12 py-5 rounded-full border border-white/[0.06] bg-zinc-900/50 backdrop-blur-3xl shadow-4xl">
              <span className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_20px_#eab308]" />
              <p className="text-[11px] font-black text-white tracking-[1.2em] uppercase italic">National Distribution Node</p>
          </div>
          <h1 className="text-9xl md:text-[18rem] font-black text-white uppercase tracking-tighter leading-[0.7] select-none">
            ELITE <span className="text-transparent stroke-text italic">VAULTS</span>
          </h1>
          <p className="text-zinc-600 text-[13px] font-black max-w-3xl mx-auto leading-relaxed tracking-[0.8em] uppercase italic opacity-60">
            Secure high-yield participation slots via authorized institutional protocols. 2026 Distribution Active.
          </p>
        </motion.div>
      </section>

      {/* 💎 Institutional Grid */}
      <section className="max-w-[1800px] mx-auto px-8 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14 md:gap-24">
          {draws.map((draw, index) => (
            <motion.div 
              key={draw.id} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative bg-[#090a0c] border border-white/[0.03] rounded-[5rem] overflow-hidden transition-all duration-1000 
              ${draw.status === 'Locked' ? 'opacity-30 grayscale cursor-not-allowed border-dashed' : 'hover:border-yellow-500/20 hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] cursor-pointer'}`}
              onClick={draw.status !== 'Locked' ? () => handleParticipate(draw.id) : undefined}
            >
              {/* Card Header Logic */}
              <div className="p-14 pb-0 flex justify-between items-start relative z-20">
                <div className="space-y-3">
                  <p className="text-[10px] text-zinc-800 font-black uppercase tracking-[0.5em] italic font-mono">NODE_0{index + 1}</p>
                  <p className="text-[12px] font-black text-white uppercase tracking-[0.3em] group-hover:text-yellow-500 transition-colors duration-500 italic">{draw.cycle}</p>
                </div>
                <div className="bg-black/50 px-8 py-4 rounded-[2rem] border border-white/5 flex items-center gap-5 backdrop-blur-2xl">
                  <span className={`w-2.5 h-2.5 rounded-full ${draw.status === 'Locked' ? 'bg-zinc-800' : 'bg-green-500 shadow-[0_0_15px_#22c55e]'}`} />
                  <AnimatePresence mode="wait">
                    <motion.span 
                      key={liveCounts[draw.id]}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="text-[11px] font-black tracking-[0.3em] text-zinc-500 tabular-nums uppercase italic font-mono"
                    >
                      {draw.status === 'Locked' ? 'OFFLINE' : `${liveCounts[draw.id]?.toLocaleString() || 0} IN_LEDGER`}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              {/* Asset Visualization */}
              <div className="relative h-[450px] flex items-center justify-center">
                <PrizeIcon type={draw.type} />
              </div>

              {/* Card Body & Call to Action */}
              <div className="p-16 pt-0 text-center space-y-14 relative z-20">
                <div className="space-y-8">
                  <h3 className={`text-[11px] font-black uppercase tracking-[1.2em] italic ${draw.type === 'premium' ? 'text-yellow-500' : 'text-zinc-800'}`}>
                    {draw.title}
                  </h3>
                  <div className="bg-white/[0.01] py-12 rounded-[3.5rem] border border-white/[0.03] group-hover:bg-white/[0.02] group-hover:border-white/[0.08] transition-all duration-700">
                    <h4 className="text-6xl md:text-7xl font-black tracking-tighter uppercase italic text-white leading-none">
                      {draw.prize}
                    </h4>
                  </div>
                </div>

                <div className="pt-12 border-t border-white/[0.04] flex flex-col gap-12">
                  <div className="flex justify-between items-end px-6">
                    <div className="text-left space-y-3">
                        <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.5em] italic">ALLOCATION_FEE</p>
                        <span className="text-6xl font-black tracking-tighter text-white font-mono leading-none">
                          {draw.fee.split(' ')[0]} <span className="text-sm text-zinc-500 uppercase tracking-[0.4em] ml-2">{draw.fee.split(' ')[1]}</span>
                        </span>
                    </div>
                  </div>

                  <Button 
                    disabled={draw.status === 'Locked'}
                    variant={draw.status === 'Active' ? 'primary' : 'secondary'}
                    className={`py-9 rounded-[2.5rem] text-[13px] tracking-[1em] font-black italic uppercase shadow-4xl transition-all duration-700 ${draw.status === 'Locked' ? 'opacity-50' : 'group-hover:scale-[1.02]'}`}
                  >
                    {draw.status === 'Locked' ? 'Protocol Offline' : 'Open Vault Entry'}
                  </Button>
                </div>
              </div>

              {/* Institutional Background Numbering */}
              <span className="absolute -bottom-16 -right-12 text-[22rem] font-black text-white/[0.01] italic pointer-events-none select-none group-hover:text-yellow-500/[0.03] transition-all duration-1000">
                {index + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🛡️ Institutional Footer */}
      <footer className="max-w-7xl mx-auto px-10 pt-80 text-center relative z-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-20" />
        <div className="space-y-8 opacity-30 hover:opacity-100 transition-opacity duration-1000">
          <p className="text-[12px] font-black text-zinc-500 uppercase tracking-[2.5em] italic">
            NOOR-E-ZAR ENCRYPTED NETWORK
          </p>
          <div className="flex justify-center gap-12 text-[10px] text-zinc-800 font-bold uppercase tracking-[1.5em]">
              <span>SECURED_BY_AES_256</span>
              <span>DEPLOYMENT_NODE_2026.4</span>
              <span>STATUS_OPERATIONAL</span>
          </div>
        </div>
      </footer>

      <style>{`
        .stroke-text { -webkit-text-stroke: 2px rgba(255,255,255,0.1); color: transparent; }
        @media (min-width: 1024px) { .stroke-text { -webkit-text-stroke: 5px rgba(255,255,255,0.08); } }
      `}</style>
    </div>
  );
};

export default Draws;