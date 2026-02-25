import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <div className="min-h-screen bg-[#060709] text-white selection:bg-yellow-500 selection:text-black pb-40 md:pb-80 overflow-x-hidden font-sans">
      
      {/* 🎭 Cinematic Backdrop & Depth */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-yellow-500/[0.03] blur-[200px] pointer-events-none"></div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 py-32 md:py-80 relative z-10">
        
        {/* 🏛️ Institutional Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-40 md:mb-80 space-y-16 md:space-y-24 text-center"
        >
          <div className="inline-flex items-center gap-6 md:gap-10 px-10 md:px-16 py-5 md:py-6 rounded-full border border-white/[0.05] bg-white/[0.02] backdrop-blur-5xl shadow-4xl">
              <span className="w-3 h-3 bg-yellow-500 rounded-full animate-ping shadow-[0_0_20px_#eab308]"></span>
              <p className="text-[11px] md:text-[13px] font-black text-zinc-500 uppercase tracking-[0.6em] md:tracking-[1.2em] italic leading-none">NZ-SHIELD • Governance Protocol 2026</p>
          </div>
          
          <div className="space-y-8 md:space-y-12">
            <h1 className="text-7xl md:text-[16rem] font-black text-white uppercase italic tracking-tighter leading-[0.8] select-none">
              LEGAL <span className="text-transparent stroke-text italic">MANDATE</span>
            </h1>
            <p className="text-zinc-700 text-[12px] md:text-[16px] font-black uppercase tracking-[0.8em] md:tracking-[1.5em] opacity-60 italic">
              Constitutional Framework • Sovereign Compliance
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          
          {/* 01. Participation Ethics */}
          <motion.section 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-[#0a0c10]/80 backdrop-blur-5xl border border-white/[0.03] p-12 md:p-32 rounded-[4rem] md:rounded-[6rem] hover:border-yellow-500/20 transition-all duration-1000 shadow-5xl overflow-hidden"
          >
            <div className="absolute top-16 md:top-24 right-16 md:right-24 text-6xl md:text-9xl font-black text-white/[0.01] group-hover:text-yellow-500/10 transition-all duration-1000 uppercase italic font-mono">01</div>
            <div className="space-y-10 md:space-y-16 relative z-10">
              <h2 className="text-yellow-500 font-black italic text-5xl md:text-7xl tracking-tighter uppercase leading-none">Welfare <br/>Ethics</h2>
              <p className="text-zinc-500 text-[13px] md:text-[15px] font-bold uppercase tracking-[0.2em] md:tracking-[0.25em] leading-[2.4] md:leading-[2.8] text-justify italic opacity-80 group-hover:opacity-100 transition-opacity">
                Noor-A-Zar is a <span className="text-white font-black underline underline-offset-8 decoration-yellow-500/40">Sovereign Welfare Initiative</span>. 100% of non-operational overhead is deployed into core infrastructure: The House of Prince, Decentralized AI, and Water Purification Nodes. All participation fees are final and non-refundable. 
              </p>
            </div>
          </motion.section>

          {/* 02. Anti-Fraud Shield */}
          <motion.section 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative bg-[#0a0c10]/80 backdrop-blur-5xl border border-white/[0.03] p-12 md:p-32 rounded-[4rem] md:rounded-[6rem] hover:border-red-500/20 transition-all duration-1000 shadow-5xl overflow-hidden"
          >
            <div className="absolute top-16 md:top-24 right-16 md:right-24 text-6xl md:text-9xl font-black text-white/[0.01] group-hover:text-red-500/10 transition-all duration-1000 uppercase italic font-mono">02</div>
            <div className="space-y-10 md:space-y-16 relative z-10">
              <h2 className="text-red-500 font-black italic text-5xl md:text-7xl tracking-tighter uppercase leading-none">Security <br/>Shield</h2>
              <p className="text-zinc-500 text-[13px] md:text-[15px] font-bold uppercase tracking-[0.2em] md:tracking-[0.25em] leading-[2.4] md:leading-[2.8] text-justify italic opacity-80 group-hover:opacity-100 transition-opacity">
                All <span className="text-white font-black">Ledger IDs</span> are audited via NZ-Shield Gateways. Any manipulation of digital proof or reuse of sequences triggers an <span className="text-red-600 font-black underline underline-offset-8 decoration-red-600/40">Institutional Blacklist</span>. Zero-tolerance protocol is active to maintain ecosystem integrity.
              </p>
            </div>
          </motion.section>

          {/* 03. Cyber Security */}
          <motion.section 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative bg-[#0a0c10]/80 backdrop-blur-5xl border border-white/[0.03] p-12 md:p-32 rounded-[4rem] md:rounded-[6rem] hover:border-blue-500/20 transition-all duration-1000 shadow-5xl overflow-hidden"
          >
            <div className="absolute top-16 md:top-24 right-16 md:right-24 text-6xl md:text-9xl font-black text-white/[0.01] group-hover:text-blue-500/10 transition-all duration-1000 uppercase italic font-mono">03</div>
            <div className="space-y-10 md:space-y-16 relative z-10">
              <h2 className="text-blue-400 font-black italic text-5xl md:text-7xl tracking-tighter uppercase leading-none">Neural <br/>Privacy</h2>
              <p className="text-zinc-500 text-[13px] md:text-[15px] font-bold uppercase tracking-[0.2em] md:tracking-[0.25em] leading-[2.4] md:leading-[2.8] text-justify italic opacity-80 group-hover:opacity-100 transition-opacity">
                User data is encapsulated within <span className="text-white font-black">RSA-4096 Bit Encryption</span>. We utilize Anonymous Ledger protocols to ensure that personal identities remain decoupled from contribution sequences. Institutional privacy is our foundational law.
              </p>
            </div>
          </motion.section>

          {/* 04. Selection Transparency */}
          <motion.section 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative bg-[#0a0c10]/80 backdrop-blur-5xl border border-white/[0.03] p-12 md:p-32 rounded-[4rem] md:rounded-[6rem] hover:border-yellow-500/20 transition-all duration-1000 shadow-5xl overflow-hidden"
          >
            <div className="absolute top-16 md:top-24 right-16 md:right-24 text-6xl md:text-9xl font-black text-white/[0.01] group-hover:text-yellow-500/10 transition-all duration-1000 uppercase italic font-mono">04</div>
            <div className="space-y-10 md:space-y-16 relative z-10">
              <h2 className="text-yellow-500 font-black italic text-5xl md:text-7xl tracking-tighter uppercase leading-none">Random <br/>Audit</h2>
              <p className="text-zinc-500 text-[13px] md:text-[15px] font-bold uppercase tracking-[0.2em] md:tracking-[0.25em] leading-[2.4] md:leading-[2.8] text-justify italic opacity-80 group-hover:opacity-100 transition-opacity">
                Selection is governed by an <span className="text-white font-black">Immutable VRNG Algorithm</span>. All outcomes are audited and broadcast in real-time. Final disbursement of assets requires biometric or physical identity verification. Administrative override is final.
              </p>
            </div>
          </motion.section>

        </div>

        {/* 🛡️ Institutional Signature Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-64 md:mt-[30rem] py-24 md:py-48 border-t border-white/[0.03] flex flex-col items-center gap-16 md:gap-24"
        >
          <div className="flex items-center gap-10 md:gap-14 px-12 md:px-20 py-6 md:py-8 bg-white/[0.01] rounded-full border border-white/[0.06] backdrop-blur-5xl shadow-inner group cursor-crosshair transition-all hover:bg-white/[0.03]">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-sm border border-yellow-500 flex items-center justify-center transition-all duration-700 group-hover:rotate-[135deg]">
                <div className="w-3 h-3 md:w-4 md:h-4 bg-yellow-500 shadow-[0_0_20px_#eab308]"></div>
              </div>
              <p className="text-[10px] md:text-[12px] text-zinc-400 font-black uppercase tracking-[0.5em] md:tracking-[1em] italic leading-none">
                Protocol Acceptance Active • Locked 2026
              </p>
          </div>
          
          <div className="text-center space-y-8 md:space-y-12 opacity-15 group hover:opacity-100 transition-opacity duration-1000">
            <p className="text-[11px] md:text-[14px] text-zinc-500 font-black uppercase tracking-[1em] md:tracking-[2em] leading-none italic">
              NOOR-A-ZAR WELFARE FOUNDATION • CENTRAL LEDGER
            </p>
            <div className="flex justify-center items-center gap-6">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
            </div>
            <p className="text-[9px] md:text-[10px] text-zinc-700 font-bold uppercase tracking-[1em] md:tracking-[1.5em]">
              Verified by NZ-Shield Protocol v2.6.4_LGR
            </p>
          </div>
        </motion.div>

      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 5px rgba(255,255,255,0.08);
          color: transparent;
        }
        @media (max-width: 768px) {
          .stroke-text { -webkit-text-stroke: 1.5px rgba(255,255,255,0.08); }
        }
      `}</style>
    </div>
  );
};

export default Terms;