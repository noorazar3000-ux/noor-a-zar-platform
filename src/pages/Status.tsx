import React, { useState } from 'react';
import { db } from '../firebase/config';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface Ticket {
  mobile: string;
  ticketID: string;
  status: string;
  tid: string;
  createdAt: any;
}

const Status = () => {
  const [mobile, setMobile] = useState('');
  const [results, setResults] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  // 🔒 LOCKED Firebase Logic (Preserved Exactly)
  const checkStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile) return;

    setLoading(true);
    setSearched(true);
    try {
      const q = query(collection(db, 'payments'), where('mobile', '==', mobile));
      const querySnapshot = await getDocs(q);
      const data: Ticket[] = [];
      querySnapshot.forEach((doc) => {
        data.push(doc.data() as Ticket);
      });
      setResults(data);
    } catch (error) {
      console.error("Error fetching status:", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#060709] text-gray-200 pb-40 overflow-x-hidden font-sans selection:bg-yellow-500/30">
      
      {/* 🎭 Cinematic Backdrop Grain & Lighting */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-yellow-500/[0.04] blur-[150px] pointer-events-none"></div>

      {/* 🧭 NAVIGATION - BRANDED TOP LEFT */}
      <nav className="fixed top-0 left-0 w-full h-32 px-6 md:px-12 flex justify-between items-center z-[200] bg-[#060709]/80 backdrop-blur-3xl border-b border-white/[0.03]">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/')}>
          <div className="relative h-12 w-12 flex items-center justify-center">
            <div className="absolute inset-0 bg-yellow-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            <img src="/assets/logo.png" alt="Noor-E-Zar" className="h-full w-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-110" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black tracking-[0.2em] uppercase italic text-lg leading-none">NOOR-E-ZAR</span>
            <span className="text-yellow-500/50 text-[7px] font-black uppercase tracking-[0.4em] mt-1">Status Auditor</span>
          </div>
        </div>
        
        <div className="flex gap-8 items-center">
            <div className="hidden lg:flex gap-8 text-[9px] font-black text-zinc-500 uppercase tracking-[0.4em]">
                <span onClick={() => navigate('/draws')} className="hover:text-white transition-colors cursor-pointer">Market</span>
                <span onClick={() => navigate('/impact')} className="hover:text-white transition-colors cursor-pointer">Impact</span>
                <span onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors cursor-pointer">Terminal</span>
            </div>
            <button 
              onClick={() => navigate('/register')}
              className="bg-yellow-500 px-8 py-3 rounded-full text-[10px] font-black text-black uppercase tracking-[0.4em] italic hover:bg-white transition-all shadow-xl"
            >
              Join Elite
            </button>
        </div>
      </nav>

      {/* 🏛️ Elite Header */}
      <section className="relative pt-48 md:pt-72 pb-24 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 space-y-12"
        >
          <div className="inline-flex items-center gap-5 px-8 py-3 rounded-full border border-white/[0.05] bg-white/[0.02] backdrop-blur-4xl shadow-4xl">
              <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_20px_#eab308]"></span>
              <p className="text-[11px] font-black text-yellow-600 uppercase tracking-[0.8em] italic leading-none">Global Ledger Audit Protocol</p>
          </div>
          
          <h1 className="text-7xl md:text-[15rem] font-black text-white uppercase tracking-tighter italic leading-[0.75] select-none">
            VERIFY <span className="text-transparent stroke-text italic">STATUS</span>
          </h1>
          
          <p className="text-zinc-600 text-[12px] md:text-[14px] font-black max-w-3xl mx-auto leading-relaxed tracking-[0.5em] md:tracking-[1em] uppercase italic opacity-80">
            Synchronize your node with the <br className="hidden md:block"/> NZ-Shield decentralized registry.
          </p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* 🔍 Search Terminal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative group max-w-5xl mx-auto mb-40 md:mb-64"
        >
          <div className="absolute -inset-10 bg-yellow-500/[0.02] rounded-[5rem] blur-3xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-[#0d0f13]/80 border border-white/[0.05] p-5 md:p-8 rounded-[4rem] md:rounded-[6rem] shadow-5xl backdrop-blur-5xl transition-all duration-700 hover:border-yellow-500/20">
            <form onSubmit={checkStatus} className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 relative">
                <input 
                  type="tel" 
                  placeholder="03XXXXXXXXX" 
                  className="w-full bg-black/60 border border-white/[0.03] rounded-[3rem] md:rounded-[4rem] px-12 md:px-16 py-8 md:py-12 text-white focus:border-yellow-500/30 outline-none transition-all placeholder:text-zinc-900 font-black tracking-[0.4em] text-3xl md:text-5xl italic shadow-inner"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  maxLength={11}
                  required
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-yellow-500 hover:bg-white text-black font-black px-16 py-8 md:py-12 rounded-[3rem] md:rounded-[4rem] transition-all uppercase text-[13px] md:text-[15px] tracking-[0.6em] disabled:opacity-50 shadow-4xl active:scale-[0.97] flex items-center justify-center min-w-[320px] italic group-hover:shadow-yellow-500/10"
              >
                {loading ? (
                  <div className="w-7 h-7 border-4 border-black/10 border-t-black rounded-full animate-spin"></div>
                ) : 'Execute Uplink'}
              </button>
            </form>
          </div>
        </motion.div>

        {/* 📋 Results Display */}
        <div className="space-y-20">
          <AnimatePresence mode="wait">
            {results.length > 0 ? (
              <motion.div 
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-12 md:gap-16"
              >
                <div className="flex items-center justify-between px-10 mb-8">
                   <div className="flex items-center gap-6">
                      <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_20px_#22c55e]"></span>
                      <p className="text-[12px] font-black text-zinc-700 uppercase tracking-[1em] italic">{results.length} Sequences Decrypted</p>
                   </div>
                   <div className="h-[1px] flex-1 mx-20 bg-gradient-to-r from-white/[0.05] to-transparent hidden lg:block"></div>
                </div>

                {results.map((ticket, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative bg-[#0a0c10]/80 border border-white/[0.03] p-16 md:p-24 rounded-[5rem] md:rounded-[7rem] flex flex-col lg:flex-row justify-between items-center gap-20 hover:border-yellow-500/20 transition-all duration-1000 overflow-hidden shadow-4xl backdrop-blur-4xl"
                  >
                    <span className="absolute -bottom-12 -left-8 text-[300px] font-black text-white/[0.01] italic pointer-events-none select-none group-hover:text-yellow-500/[0.03] transition-all duration-1000 leading-none">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>

                    <div className="flex items-center gap-12 md:gap-20 z-10 w-full lg:w-auto relative">
                      <div className="w-32 h-32 md:w-44 md:h-44 bg-zinc-950 rounded-[4rem] flex items-center justify-center border border-white/[0.05] group-hover:rotate-[15deg] transition-all duration-1000 shadow-2xl group-hover:bg-yellow-500 group-hover:border-transparent">
                        <span className="text-6xl md:text-7xl grayscale group-hover:grayscale-0 transition-all duration-700">🛡️</span>
                      </div>
                      <div className="space-y-5">
                        <p className="text-yellow-500/50 text-[11px] md:text-[13px] font-black uppercase tracking-[0.8em] italic leading-none">Record Authority</p>
                        <h4 className="text-6xl md:text-9xl font-black text-white group-hover:text-yellow-500 transition-colors uppercase tracking-tighter leading-none italic select-all">{ticket.ticketID}</h4>
                      </div>
                    </div>

                    <div className="text-center lg:text-left space-y-6 z-10 w-full lg:w-auto">
                      <p className="text-zinc-800 text-[11px] font-black uppercase tracking-[0.8em] leading-none italic">Asset Authentication Key</p>
                      <div className="bg-black px-12 py-8 rounded-[3rem] border border-white/[0.03] shadow-inner group-hover:border-yellow-500/10 transition-all duration-700">
                        <p className="text-zinc-600 font-mono text-[12px] md:text-base tracking-[0.5em] uppercase truncate max-w-[300px] md:max-w-xl italic">
                          {ticket.tid}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center lg:items-end gap-8 min-w-[320px] z-10 w-full lg:w-auto">
                      <div className={`px-16 py-7 md:py-8 rounded-[2.5rem] text-[13px] md:text-[15px] font-black uppercase tracking-[0.7em] border transition-all duration-1000 shadow-5xl italic ${
                        ticket.status === 'Approved' || ticket.status === 'verified' || ticket.status === 'Verified'
                        ? 'bg-green-500/5 text-green-500 border-green-500/20 group-hover:bg-green-500 group-hover:text-black group-hover:border-transparent' 
                        : 'bg-yellow-500/5 text-yellow-500 border-yellow-500/20 animate-pulse'
                      }`}>
                        {ticket.status}
                      </div>
                      <p className="text-zinc-800 text-[11px] font-black uppercase tracking-[0.8em] italic">Validated Ledger Entry</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : searched && !loading ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-64 md:py-80 bg-[#0d0f13]/60 border border-white/[0.04] rounded-[6rem] md:rounded-[8rem] space-y-16 backdrop-blur-5xl shadow-4xl"
              >
                <div className="w-40 h-40 bg-white/[0.01] border border-white/[0.05] rounded-full flex items-center justify-center mx-auto grayscale opacity-10">
                    <span className="text-8xl">🚫</span>
                </div>
                <div className="space-y-8 px-10">
                    <p className="text-zinc-500 font-black uppercase tracking-[1.5em] text-3xl md:text-4xl italic">Null Node Response</p>
                    <p className="text-zinc-800 font-black uppercase tracking-[0.6em] text-[12px] md:text-[14px] max-w-2xl mx-auto leading-relaxed italic">
                      Sequence not identified in the active ledger. <br/> Check input or retry after institutional synchronization.
                    </p>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="initial"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.15 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 grayscale"
              >
                {[
                  { i: '🔒', t: 'ENCRYPTED SYNC' },
                  { i: '🛰️', t: 'NETWORK AUDIT' },
                  { i: '⚖️', t: 'COMPLIANCE' }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-12 p-24 border border-white/[0.06] rounded-[5rem] bg-white/[0.01] shadow-3xl">
                    <span className="text-8xl">{item.i}</span>
                    <span className="text-[13px] font-black uppercase tracking-[1em] text-white text-center leading-relaxed italic">{item.t}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 4px rgba(255,255,255,0.08);
          color: transparent;
        }
        @media (max-width: 768px) {
          .stroke-text { -webkit-text-stroke: 1.5px rgba(255,255,255,0.08); }
        }
      `}</style>
    </div>
  );
};

export default Status;