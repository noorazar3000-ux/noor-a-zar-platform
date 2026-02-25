import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

interface WinnerRecord {
  id: string;
  mobile: string;
  prize: string;
  ticketID: string;
  drawDate: any; 
  name?: string; 
}

const Winners = () => {
  const [winners, setWinners] = useState<WinnerRecord[]>([]);
  const [loading, setLoading] = useState(true);

  // 🛡️ LOCKED: Real-time Ledger Synchronization (Preserved Exactly)
  useEffect(() => {
    const wCollection = collection(db, 'winners');
    const q = query(wCollection, orderBy('drawDate', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const wData: WinnerRecord[] = [];
      snapshot.forEach((doc) => {
        wData.push({ id: doc.id, ...doc.data() } as WinnerRecord);
      });
      setWinners(wData);
      setLoading(false);
    }, (error) => {
      console.error("📡 NZ-Shield Sync Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#060709] font-sans">
        <div className="relative">
            <div className="w-32 h-32 md:w-48 md:h-48 border-[1px] border-yellow-500/10 border-t-yellow-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-yellow-500 rounded-full animate-ping"></div>
            </div>
        </div>
        <p className="mt-20 text-[10px] md:text-[13px] font-black uppercase tracking-[1.8em] text-white/20 animate-pulse italic">Decrypting Registry...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060709] text-white selection:bg-yellow-500 selection:text-black pb-40 md:pb-80 overflow-x-hidden font-sans">
      {/* 🎭 Cinematic Grain & Depth */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[1200px] bg-yellow-500/[0.04] blur-[200px] rounded-full pointer-events-none"></div>

      {/* 🏛️ Institutional Header */}
      <section className="relative pt-48 md:pt-80 pb-32 md:pb-64 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 space-y-12 md:space-y-20"
        >
          <div className="inline-flex items-center gap-6 md:gap-10 px-10 md:px-16 py-5 md:py-6 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-4xl shadow-3xl">
              <span className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_30px_#eab308]"></span>
              <p className="text-[10px] md:text-[14px] font-black text-yellow-500 uppercase tracking-[0.6em] md:tracking-[1.2em] italic leading-none">Global Disbursement Verified</p>
          </div>
          
          <h1 className="text-6xl md:text-[18rem] font-black text-white uppercase tracking-tighter italic leading-[0.8] select-none">
            HALL OF <span className="text-transparent stroke-text italic">FAME</span>
          </h1>
          
          <p className="text-gray-600 text-[11px] md:text-[16px] font-black max-w-5xl mx-auto leading-loose tracking-[0.5em] md:tracking-[1em] uppercase opacity-40 italic">
            Official Public Registry of Verified <br className="hidden md:block"/> Humanitarian Asset Deployments
          </p>
        </motion.div>
      </section>

      <div className="max-w-[1800px] mx-auto px-6 md:px-16 space-y-48 md:space-y-96 relative z-10">
        
        {winners.length > 0 ? (
          <>
            {/* 🌟 Champion Spotlight (Latest Winner) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="relative group"
            >
              <div className="absolute -inset-10 md:-inset-32 bg-yellow-500/[0.05] blur-[120px] md:blur-[250px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-1000"></div>
              
              <div className="relative bg-[#0d0f13]/80 border border-white/[0.08] rounded-[4rem] md:rounded-[8rem] p-10 md:p-56 overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-16 md:gap-40 shadow-[0_100px_200px_rgba(0,0,0,0.8)] backdrop-blur-5xl">
                
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[45vw] font-black text-white/[0.015] italic uppercase pointer-events-none select-none tracking-tighter transition-all duration-1000 group-hover:text-white/[0.025]">
                  ALPHA
                </span>

                <div className="z-10 text-center lg:text-left space-y-12 md:space-y-24">
                  <div className="space-y-8 md:space-y-12">
                    <div className="flex items-center justify-center lg:justify-start gap-6 md:gap-12">
                        <div className="w-16 md:w-32 h-[3px] bg-yellow-500/50"></div>
                        <p className="text-yellow-500 text-[11px] md:text-[16px] font-black uppercase tracking-[0.8em] md:tracking-[1.5em] italic">Current Node Highlight</p>
                    </div>
                    <h3 className="text-5xl md:text-[15rem] font-black text-white tracking-tighter italic leading-none drop-shadow-4xl selection:bg-white selection:text-black">
                      {winners[0].mobile.replace(/(\d{4})\d{4}(\d{3})/, '$1****$2')}
                    </h3>
                  </div>

                  <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
                    <div className="flex items-center gap-8 md:gap-14 bg-black/80 px-10 md:px-20 py-8 md:py-14 rounded-[2.5rem] md:rounded-[4rem] border border-white/[0.08] backdrop-blur-4xl shadow-inner group-hover:border-yellow-500/30 transition-all duration-700">
                        <span className="text-[11px] md:text-[15px] text-gray-700 uppercase font-black tracking-[0.5em] md:tracking-[0.8em] italic">Ticket ID</span>
                        <span className="text-yellow-500 font-mono text-3xl md:text-7xl tracking-[0.2em] md:tracking-[0.5em] font-black italic">
                          {winners[0].ticketID}
                        </span>
                    </div>
                    <p className="text-[10px] md:text-[14px] text-gray-800 font-black uppercase tracking-[0.5em] md:tracking-[0.7em] italic opacity-60">Verified via NZ-Shield Secure Relay</p>
                  </div>
                </div>

                <motion.div 
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  className="z-10 bg-white text-black px-16 md:px-40 py-12 md:py-32 rounded-[3rem] md:rounded-[6rem] text-center w-full lg:min-w-[650px] shadow-[0_80px_150px_rgba(255,255,255,0.08)] transition-all duration-1000 hover:bg-yellow-500 group-hover:shadow-yellow-500/20"
                >
                  <p className="text-[11px] md:text-[16px] font-black uppercase tracking-[0.5em] md:tracking-[1em] mb-6 md:mb-16 opacity-40 italic">Disbursed Asset</p>
                  <h4 className="text-4xl md:text-[10rem] font-black uppercase tracking-tighter italic leading-[0.85]">
                    {winners[0].prize}
                  </h4>
                  <div className="mt-8 md:mt-24 pt-8 md:pt-16 border-t border-black/10">
                     <span className="text-[11px] md:text-[15px] font-black uppercase tracking-[0.5em] md:tracking-[0.8em] italic">Distribution Locked</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* 📋 Historical Ledger History */}
            <div className="space-y-16 md:space-y-32">
              <div className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 gap-10">
                <div className="flex items-center gap-8 md:gap-14">
                    <div className="w-6 h-6 bg-white/10 rounded-full border border-white/20 shadow-inner animate-pulse"></div>
                    <h3 className="text-2xl md:text-6xl font-black uppercase italic tracking-[0.3em] md:tracking-[0.5em] text-gray-500">Historical Archive Ledger</h3>
                </div>
                <div className="px-12 py-5 rounded-full bg-white/[0.03] border border-white/[0.1] backdrop-blur-3xl">
                    <p className="text-[10px] md:text-[14px] font-black uppercase tracking-[0.6em] md:tracking-[1em] text-gray-700 italic">Integrity Protocol: ENFORCED</p>
                </div>
              </div>

              <div className="bg-[#08090d]/60 border border-white/[0.08] rounded-[3rem] md:rounded-[7rem] overflow-hidden backdrop-blur-5xl shadow-[0_80px_180px_rgba(0,0,0,0.6)]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[1000px]">
                    <thead>
                      <tr className="bg-white/[0.06] text-gray-600 text-[11px] md:text-[15px] font-black uppercase tracking-[1em] md:tracking-[1.5em] border-b border-white/[0.1]">
                        <th className="px-16 md:px-32 py-12 md:py-24 italic font-black">Timestamp</th>
                        <th className="px-16 md:px-32 py-12 md:py-24 italic font-black">Identity Hash</th>
                        <th className="px-16 md:px-32 py-12 md:py-24 italic font-black text-right">Resource Class</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      <AnimatePresence>
                        {winners.slice(1).map((w, index) => (
                          <motion.tr 
                            key={w.id} 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="hover:bg-white/[0.05] transition-all duration-700 group cursor-crosshair"
                          >
                            <td className="px-16 md:px-32 py-12 md:py-24 text-[12px] md:text-[16px] font-black text-gray-700 uppercase tracking-[0.5em] md:tracking-[0.8em] italic group-hover:text-yellow-500/60 transition-colors">
                              {w.drawDate?.toDate ? w.drawDate.toDate().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'MAR 2026'}
                            </td>
                            <td className="px-16 md:px-32 py-12 md:py-24">
                               <div className="flex items-center gap-8 md:gap-14">
                                  <span className="w-3 h-3 bg-white/10 rounded-full group-hover:bg-yellow-500 transition-all duration-700 shadow-[0_0_25px_transparent] group-hover:shadow-yellow-500"></span>
                                  <span className="text-3xl md:text-7xl font-black text-white/40 italic tracking-tighter group-hover:text-white transition-all duration-700 group-hover:scale-[1.02] origin-left select-all">
                                    {w.mobile.replace(/(\d{4})\d{4}(\d{3})/, '$1****$2')}
                                  </span>
                               </div>
                            </td>
                            <td className="px-16 md:px-32 py-12 md:py-24 text-right">
                              <span className="inline-block px-10 md:px-20 py-6 md:py-10 rounded-[2.5rem] bg-black/80 border border-white/[0.08] text-[11px] md:text-[15px] font-black uppercase text-gray-700 tracking-[0.4em] md:tracking-[0.6em] group-hover:border-yellow-500/40 group-hover:text-yellow-500 transition-all italic shadow-4xl group-hover:translate-x-[-10px]">
                                {w.prize}
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-48 md:py-[30rem] text-center space-y-16 md:space-y-24"
          >
            <div className="w-32 h-32 md:w-56 md:h-56 bg-white/[0.02] border border-white/[0.1] rounded-[3rem] md:rounded-[5rem] flex items-center justify-center mx-auto shadow-inner">
                <span className="text-5xl md:text-8xl opacity-10 grayscale">🔒</span>
            </div>
            <div className="space-y-8 md:space-y-12">
                <p className="text-[14px] md:text-[22px] font-black uppercase tracking-[1.5em] md:tracking-[2.5em] text-gray-800">Ledger Sealed</p>
                <p className="text-[10px] md:text-[14px] font-black uppercase tracking-[0.7em] md:tracking-[1.2em] text-gray-600 italic opacity-40">Awaiting Primary Draw Cycle Resolution</p>
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 5px rgba(255,255,255,0.2);
          color: transparent;
        }
        @media (max-width: 768px) {
          .stroke-text { -webkit-text-stroke: 1.5px rgba(255,255,255,0.15); }
        }
      `}</style>
    </div>
  );
};

export default Winners;