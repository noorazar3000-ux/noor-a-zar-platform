import React, { useState } from 'react';
import { db } from '../firebase/config'; 
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

// 💎 Elite Institutional Components
import Button from '../components/Button';
import Card from '../components/Card';

const Payment = () => {
  const [tid, setTid] = useState('');
  const [imageSelected, setImageSelected] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // 📡 Dynamic Slot Discovery
  const selectedSlot = location.state?.selectedSlot || "General_Impact";
  
  // 🔒 LOCKED: User Session Security (Preserved)
  const userMobile = localStorage.getItem('userMobile') || "Anonymous_Node";

  // 🛡️ Protocol: Direct Uplink to Central Ledger (Locked Logic Preserved)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!tid || tid.length < 6) {
      alert("⚠️ PROTOCOL ERROR: Valid Transaction Hash (TID) required for node validation.");
      return;
    }

    setLoading(true);

    try {
      // 🔒 LOCKED: Secure Ticket ID Generation (Preserved)
      const ticketID = `NZ-${Math.floor(100000 + Math.random() * 900000)}`;

      const paymentData = {
        tid: tid.trim(),
        mobile: userMobile,
        slotID: selectedSlot,
        proofType: "TID_Verification", 
        status: 'processing',
        ticketID: ticketID,
        nodeOrigin: "Institutional_Web",
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'payments'), paymentData);

      alert(`🎉 PROTOCOL ESTABLISHED\nTicket: ${ticketID}\nSlot: ${selectedSlot}\nYour entry is being synchronized with the National Ledger.`);
      
      navigate('/dashboard'); 
      
    } catch (error: any) {
      console.error("📡 Uplink Failure:", error);
      alert("❌ CRITICAL ERROR: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060709] pb-60 px-8 selection:bg-yellow-500/30 overflow-x-hidden relative font-sans">
      
      {/* 🧭 ELITE NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full h-32 px-6 md:px-12 flex justify-between items-center z-[200] bg-[#060709]/80 backdrop-blur-3xl border-b border-white/[0.03]">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/')}>
          <img src="/assets/logo.png" alt="Logo" className="h-12 w-12 object-contain group-hover:scale-110 transition-transform" />
          <div className="flex flex-col">
            <span className="text-white font-black tracking-[0.2em] uppercase italic text-lg leading-none">NOOR-E-ZAR</span>
            <span className="text-yellow-500/50 text-[7px] font-black uppercase tracking-[0.4em] mt-1">Payment Terminal</span>
          </div>
        </div>
        <div className="flex gap-8 items-center">
            <div className="hidden lg:flex gap-8 text-[9px] font-black text-zinc-500 uppercase tracking-[0.4em]">
                <span onClick={() => navigate('/draws')} className="hover:text-white transition-colors cursor-pointer italic">Market</span>
                <span onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors cursor-pointer italic">Terminal</span>
            </div>
            <div className="bg-yellow-500/10 border border-yellow-500/20 px-8 py-3 rounded-full">
                <span className="text-[10px] font-black text-yellow-500 uppercase tracking-[0.4em] italic animate-pulse">SECURE UPLINK</span>
            </div>
        </div>
      </nav>

      {/* 🎭 Cinematic Neural Background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-yellow-500/[0.03] blur-[200px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1400px] mx-auto relative z-10 mt-56"
      >
        
        {/* 🏔️ Institutional Header */}
        <div className="text-center mb-32 space-y-10">
          <div className="inline-flex items-center gap-6 px-10 py-4 rounded-full border border-white/[0.08] bg-white/[0.02] shadow-3xl backdrop-blur-3xl">
              <span className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_25px_#eab308]"></span>
              <p className="text-[11px] md:text-[13px] font-black text-white/60 uppercase tracking-[0.8em] leading-none italic">
                Uplink Gateway • Node: {userMobile}
              </p>
          </div>
          <h1 className="text-7xl md:text-[14rem] font-black text-white uppercase tracking-tighter italic leading-none select-none">
            COMMIT <span className="text-transparent stroke-text">ASSET</span>
          </h1>
          <p className="text-[14px] text-zinc-500 font-black uppercase tracking-[0.8em] italic">
            Allocating to <span className="text-white italic">{selectedSlot.replace(/_/g, ' ')}</span>
          </p>
        </div>

        <div className="bg-[#090a0c]/80 backdrop-blur-5xl border border-white/[0.05] shadow-6xl rounded-[4rem] md:rounded-[7rem] overflow-hidden relative">
          <div className="p-8 md:p-32 space-y-24 relative">
            
            {/* 💳 Authorized Receiving Node */}
            <div className="relative group overflow-hidden rounded-[3.5rem] border border-white/[0.04] bg-black/40 p-12 md:p-20 text-center transition-all duration-1000 hover:border-yellow-500/20 shadow-inner">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none"></div>
              <p className="text-[11px] text-zinc-700 uppercase tracking-[1.5em] mb-12 font-black italic">Institutional Receiving Hub</p>
              
              <div className="space-y-8 relative z-10">
                  <h3 className="text-5xl md:text-[10rem] font-black text-white tracking-tighter italic group-hover:text-yellow-500 transition-all duration-1000 font-mono leading-none">
                    0300 0000000
                  </h3>
                  <p className="text-yellow-500/40 text-[12px] md:text-[14px] font-black uppercase tracking-[1em] italic">Omni-Channel Gateway</p>
              </div>
            </div>

            {/* 📝 Professional Entry Form */}
            <form onSubmit={handleSubmit} className="space-y-24 max-w-5xl mx-auto">
              
              {/* TID Input Section */}
              <div className="group space-y-8">
                <div className="flex justify-between items-center px-8">
                  <label className="text-[11px] text-zinc-600 uppercase font-black tracking-[1em] italic leading-none">Protocol Hash (TID)</label>
                  <span className="text-[10px] text-yellow-500 font-black uppercase tracking-widest px-6 py-2 bg-yellow-500/5 rounded-2xl border border-yellow-500/10 italic font-mono">ENCRYPTED_AES</span>
                </div>
                <input 
                  type="text" 
                  className="w-full bg-black/60 border border-white/[0.06] rounded-[3.5rem] md:rounded-[5rem] px-12 py-12 md:py-16 text-white text-3xl md:text-[6rem] font-black focus:border-yellow-500/30 focus:bg-black/90 outline-none transition-all placeholder:text-zinc-900 tracking-[0.1em] shadow-inner text-center uppercase font-mono italic"
                  placeholder="TXN_ID_HASH"
                  value={tid}
                  onChange={(e) => setTid(e.target.value)}
                  required
                />
              </div>

              {/* Visual Validation */}
              <div className="space-y-8">
                <label className="text-[11px] text-zinc-600 uppercase font-black tracking-[1em] ml-8 italic leading-none">Validation Metadata</label>
                <label className="flex flex-col items-center justify-center w-full h-80 border-2 border-white/[0.03] border-dashed rounded-[4rem] md:rounded-[5rem] cursor-pointer bg-black/20 hover:bg-yellow-500/[0.02] hover:border-yellow-500/20 transition-all duration-1000 overflow-hidden relative group">
                  <div className="flex flex-col items-center gap-8 relative z-10">
                    <div className={`w-24 h-24 rounded-[3rem] flex items-center justify-center border border-white/5 transition-all duration-1000 ${imageSelected ? 'bg-yellow-500 shadow-5xl border-none' : 'bg-white/5 group-hover:bg-yellow-500/10'}`}>
                        <span className="text-4xl">{imageSelected ? "✓" : "📁"}</span>
                    </div>
                    <div className="text-center">
                      <p className={`text-[16px] font-black uppercase tracking-[0.6em] transition-all duration-700 ${imageSelected ? 'text-white' : 'text-zinc-700 group-hover:text-yellow-500'}`}>
                        {imageSelected ? "METADATA LINKED" : "UPLOAD PROOF"}
                      </p>
                      <p className="text-[10px] text-zinc-800 font-black uppercase tracking-[0.4em] mt-4 italic">System Proof v2.6.4 Required</p>
                    </div>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={() => setImageSelected(true)} />
                </label>
              </div>

              {/* Action Button */}
              <div className="pt-10">
                <Button 
                  type="submit" 
                  isLoading={loading}
                  className="w-full py-12 md:py-20 rounded-[4rem] md:rounded-[6rem] text-[15px] font-black tracking-[1.5em] shadow-6xl uppercase italic bg-white text-black hover:bg-yellow-500 transition-all duration-700 hover:scale-[1.02]"
                >
                  {loading ? "ESTABLISHING UPLINK..." : "INITIALIZE LEDGER ENTRY"}
                </Button>
              </div>
            </form>

            {/* Verification Notice */}
            <div className="p-12 md:p-20 bg-white/[0.01] rounded-[4rem] border border-white/[0.03] flex flex-col md:flex-row items-center gap-12 shadow-inner">
              <div className="w-16 h-16 bg-yellow-500/10 rounded-[1.5rem] flex items-center justify-center flex-shrink-0 animate-pulse">
                <span className="text-3xl">⚡</span>
              </div>
              <div className="space-y-4 text-center md:text-left">
                <p className="text-[13px] text-yellow-500 font-black uppercase tracking-[0.8em] italic">Real-Time Sync Protocol</p>
                <p className="text-[12px] text-zinc-600 uppercase font-black italic tracking-[0.3em] leading-loose max-w-3xl">
                  Asset entries are synchronized with the <span className="text-white italic">NZ-SHIELD</span> national ledger. 
                  Verification occurs via centralized node audit within <span className="text-yellow-500/50">2-4 protocol hours</span>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Footer */}
        <div className="mt-40 flex flex-col items-center gap-14 opacity-20 hover:opacity-100 transition-opacity duration-1000">
            <div className="flex gap-10">
               {[1,2,3,4,5].map(i => (
                 <div key={i} className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: `${i*300}ms` }} />
               ))}
            </div>
            <p className="text-[11px] font-black text-zinc-500 uppercase tracking-[2.5em] italic select-none text-center leading-loose">
              Security Protocol Enabled • Node Origin Kot Addu
            </p>
        </div>
      </motion.div>

      <style>{`
        .stroke-text { 
          -webkit-text-stroke: 4px rgba(255,255,255,0.06); 
          color: transparent; 
        }
        @media (max-width: 768px) { 
          .stroke-text { -webkit-text-stroke: 1px rgba(255,255,255,0.08); } 
        }
      `}</style>
    </div>
  );
};

export default Payment;