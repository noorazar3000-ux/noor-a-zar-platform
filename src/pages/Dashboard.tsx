import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// 💎 Elite Institutional Components
import Card from '../components/Card';

interface Ticket {
  id: string;
  drawName: string;
  prize: string;
  ticketID: string;
  status: string;
  fee: string;
  type: string;
}

const Dashboard = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const userMobile = localStorage.getItem('userMobile');
  const navigate = useNavigate();

  // 🔒 LOCKED LOGIC: REAL-TIME FIREBASE SYNC PRESERVED
  useEffect(() => {
    if (!userMobile) {
      navigate('/register');
      return;
    }

    const q = query(collection(db, 'payments'), where('mobile', '==', userMobile));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tData = snapshot.docs.map(doc => {
        const data = doc.data();
        return { 
          id: doc.id, 
          drawName: data.slotID?.replace(/_/g, ' ') || "National Asset",
          prize: data.prize || "Awaiting Draw",
          ticketID: data.ticketID || "ID_PENDING",
          status: data.status === 'verified' ? 'Verified' : 'Processing',
          fee: data.amount || "Institutional",
          type: data.slotID?.toLowerCase().includes('gold') ? 'gold' : 
                data.slotID?.toLowerCase().includes('silver') ? 'silver' : 'impact'
        } as Ticket;
      });
      setTickets(tData);
      setLoading(false);
    }, (error) => {
      console.error("🛡️ Shield Sync Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userMobile, navigate]);

  const PrizeIcon = ({ type }: { type: string }) => {
    if (type === 'gold') return (
      <div className="relative group">
        <div className="absolute inset-0 bg-yellow-500/20 blur-[60px] rounded-full group-hover:bg-yellow-500/40 transition-all duration-1000" />
        <img src="/assets/gold-bar.png" alt="Gold" className="relative w-44 h-36 object-contain drop-shadow-[0_45px_55px_rgba(0,0,0,1)] brightness-110 group-hover:scale-110 transition-transform duration-700" />
      </div>
    );
    if (type === 'silver') return (
      <div className="relative group">
        <div className="absolute inset-0 bg-zinc-400/10 blur-[60px] rounded-full group-hover:bg-zinc-400/20 transition-all duration-1000" />
        <img src="/assets/silver-bar.png" alt="Silver" className="relative w-40 h-32 object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,1)] contrast-125 group-hover:scale-110 transition-transform duration-700" />
      </div>
    );
    return (
      <div className="w-32 h-32 bg-[#0d0f13] rounded-[3rem] flex items-center justify-center border border-white/5 backdrop-blur-3xl shadow-2xl group-hover:scale-110 transition-all duration-700">
        <span className="text-6xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">❤️</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#050608]">
        <div className="w-24 h-24 border-2 border-white/[0.05] border-t-yellow-500 rounded-full animate-spin shadow-[0_0_50px_rgba(234,179,8,0.2)]" />
        <p className="mt-12 text-[11px] font-black uppercase tracking-[1.5em] text-zinc-800 animate-pulse italic">Terminal Sync...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050608] text-zinc-400 pb-64 px-8 md:px-20 selection:bg-yellow-500/30 overflow-x-hidden font-sans">
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50" />
      
      {/* 🧭 ELITE NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full h-32 px-6 md:px-12 flex justify-between items-center z-[200] bg-[#050608]/80 backdrop-blur-3xl border-b border-white/[0.03]">
        <div className="flex items-center gap-5 cursor-pointer group" onClick={() => navigate('/')}>
          <img src="/assets/logo.png" alt="Logo" className="h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="text-white font-black tracking-[0.2em] uppercase italic text-lg leading-none">NOOR-E-ZAR</span>
            <span className="text-yellow-500/50 text-[7px] font-black uppercase tracking-[0.4em] mt-1 font-mono">Terminal Protocol</span>
          </div>
        </div>
        
        <div className="flex gap-10 items-center">
            <div className="hidden lg:flex gap-10 text-[9px] font-black text-zinc-500 uppercase tracking-[0.4em]">
                <span onClick={() => navigate('/draws')} className="hover:text-white transition-colors cursor-pointer italic">Vaults</span>
                <span onClick={() => navigate('/impact')} className="hover:text-white transition-colors cursor-pointer italic">Impact</span>
                <span className="text-yellow-500 cursor-default italic">Commander</span>
            </div>
            
            <button 
              onClick={() => { localStorage.removeItem('userMobile'); window.location.href = '/'; }}
              className="bg-white/5 border border-white/10 px-8 py-3 rounded-full hover:bg-red-500/10 hover:border-red-500/20 transition-all group"
            >
                <span className="text-[10px] font-black text-zinc-500 group-hover:text-red-500 uppercase tracking-[0.4em] italic">Logout</span>
            </button>
        </div>
      </nav>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-[1700px] mx-auto space-y-32 relative z-10 mt-52"
      >
        
        {/* 🏔️ Institutional Command Header */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-12">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="xl:col-span-3 bg-[#090a0c] border border-white/[0.03] rounded-[5rem] p-16 md:p-24 flex flex-col md:flex-row items-center justify-between overflow-hidden relative group shadow-5xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,179,8,0.04),transparent_50%)]" />
            
            <div className="relative z-10 space-y-12 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-6">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_20px_#22c55e]" />
                <p className="text-[11px] text-zinc-600 font-black uppercase tracking-[1.2em] italic">Operational Node Ledger</p>
              </div>
              <h2 className="text-[10rem] md:text-[18rem] font-black italic tracking-tighter text-white leading-[0.7] select-none">
                {tickets.length.toString().padStart(2, '0')} 
                <span className="text-zinc-900 text-4xl not-italic tracking-[0.8em] font-black ml-10 uppercase">Assets</span>
              </h2>
            </div>

            <div className="absolute -right-10 -bottom-10 h-full w-2/5 opacity-[0.03] grayscale group-hover:opacity-10 group-hover:grayscale-0 transition-all duration-[3s] pointer-events-none">
              <img src="/assets/well.png" className="object-contain h-full w-full scale-150" alt="Institutional Growth" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-[5rem] p-16 flex flex-col justify-center items-center text-black text-center shadow-4xl relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-zinc-950 translate-y-full group-hover:translate-y-0 transition-transform duration-1000 ease-[0.16, 1, 0.3, 1]" />
            <div className="relative z-10 space-y-10 group-hover:text-white transition-colors duration-700">
              <p className="text-[12px] font-black uppercase tracking-[0.6em] opacity-40 italic">Account Status</p>
              <h3 className="text-7xl font-black italic uppercase tracking-tighter leading-[0.8]">ELITE<br/>HOLDER</h3>
              <div className="w-16 h-1 bg-current opacity-20 rounded-full mx-auto" />
            </div>
          </motion.div>
        </div>

        {/* 🛡️ Secure Node Identity Bar */}
        <div className="bg-[#090a0c]/60 backdrop-blur-4xl border border-white/[0.04] rounded-[4.5rem] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative group">
              <div className="w-40 h-40 bg-black border border-white/[0.05] rounded-[3.5rem] flex items-center justify-center text-7xl shadow-4xl group-hover:border-yellow-500/40 transition-all duration-700">
                <span className="grayscale group-hover:grayscale-0 transition-all">🛡️</span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#050608] rounded-full flex items-center justify-center border border-white/[0.1]">
                <div className="w-5 h-5 bg-green-500 rounded-full shadow-[0_0_20px_#22c55e] animate-pulse" />
              </div>
            </div>
            <div className="space-y-4 text-center md:text-left">
              <p className="text-[11px] text-yellow-500/40 font-black uppercase tracking-[1em] italic leading-none font-mono">Identity Verified</p>
              <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white font-mono uppercase">+{userMobile}</h2>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-3 px-10">
              <p className="text-[10px] text-zinc-700 uppercase tracking-widest font-black italic">Uplink Encryption: Active</p>
              <div className="h-px w-48 bg-gradient-to-r from-transparent via-green-500/30 to-transparent"></div>
          </div>
        </div>

        {/* 🏔️ Vault Registry Section */}
        <div className="space-y-24">
          <div className="px-10">
            <h3 className="text-8xl md:text-[10rem] font-black uppercase italic tracking-tighter text-white leading-none">VAULT <span className="text-transparent stroke-text">LEDGER</span></h3>
            <p className="text-[12px] text-zinc-800 font-black uppercase tracking-[1.5em] italic mt-6">Real-time Node Allocation Summary</p>
          </div>

          <div className="grid grid-cols-1 gap-14">
            <AnimatePresence mode="popLayout">
              {tickets.length > 0 ? (
                tickets.map((t, index) => (
                  <motion.div 
                    key={t.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-[#090a0c] border border-white/[0.03] rounded-[4.5rem] p-12 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-16 hover:border-yellow-500/20 transition-all duration-1000 group relative overflow-hidden shadow-5xl"
                  >
                    <span className="absolute -bottom-20 -right-10 text-[280px] font-black text-white/[0.01] italic pointer-events-none select-none group-hover:text-yellow-500/[0.03] transition-all duration-1000">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>

                    <div className="flex flex-col md:flex-row items-center gap-20 w-full lg:w-auto relative z-10">
                      <div className="shrink-0 scale-125 md:scale-150">
                        <PrizeIcon type={t.type || 'gold'} />
                      </div>
                      <div className="space-y-6 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-8">
                            <h4 className="font-black uppercase italic text-5xl md:text-7xl text-white tracking-tighter group-hover:text-yellow-500 transition-all duration-700 leading-none">{t.drawName}</h4>
                        </div>
                        <p className="text-[13px] text-zinc-700 font-black tracking-[0.5em] uppercase italic font-mono">Ledger Node: <span className="text-zinc-500 tracking-widest ml-4">{t.ticketID}</span></p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center lg:items-end gap-4 relative z-10">
                      <p className={`font-black text-8xl md:text-9xl italic tracking-tighter leading-none ${t.type === 'gold' ? 'text-yellow-500' : 'text-white'}`}>{t.prize}</p>
                      <p className="text-[12px] text-zinc-800 font-black uppercase tracking-[0.8em] italic">System Allocation</p>
                    </div>

                    <div className="relative z-10">
                      <div className={`px-20 py-8 rounded-[2rem] text-[12px] font-black uppercase tracking-[1em] border transition-all duration-1000 shadow-3xl italic ${
                        t.status === 'Verified' 
                        ? 'bg-green-500/5 border-green-500/20 text-green-500 group-hover:bg-green-500 group-hover:text-black' 
                        : 'bg-yellow-500/5 border-yellow-500/20 text-yellow-500 animate-pulse'
                      }`}>
                        {t.status}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-zinc-950/20 border-2 border-dashed border-white/[0.02] rounded-[6rem] py-60 text-center"
                >
                  <p className="text-zinc-900 font-black uppercase tracking-[2em] text-lg mb-20 italic">No Assets Found</p>
                  <button onClick={() => navigate('/draws')} className="bg-white text-black px-24 py-10 rounded-3xl font-black uppercase text-[12px] tracking-[1em] hover:bg-yellow-500 transition-all italic">Initialize First Entry</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* 🛠️ QUICK ACTIONS FLOAT BAR */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-xl">
          <div className="bg-[#0d0f13]/80 backdrop-blur-5xl border border-white/5 rounded-[3.5rem] p-5 flex justify-between items-center shadow-6xl">
              <button onClick={() => navigate('/draws')} className="flex-1 py-6 text-[11px] font-black uppercase tracking-[0.5em] text-zinc-500 hover:text-white transition-all italic">Market</button>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <button onClick={() => navigate('/impact')} className="flex-1 py-6 text-[11px] font-black uppercase tracking-[0.5em] text-zinc-500 hover:text-white transition-all italic">Impact</button>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex-1 py-6 text-[11px] font-black uppercase tracking-[0.5em] text-yellow-500 italic">Top ↑</button>
          </div>
      </div>

      <style>{`
        .stroke-text { -webkit-text-stroke: 4px rgba(255,255,255,0.06); color: transparent; }
        @media (max-width: 768px) { .stroke-text { -webkit-text-stroke: 2px rgba(255,255,255,0.06); } }
      `}</style>
    </div>
  );
};

export default Dashboard;