import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // Added for smooth navigation

const About = () => {
  const navigate = useNavigate(); // Hook for seamless transitions
  const [activeTab, setActiveTab] = useState('sanctuary');
  const [stats, setStats] = useState({ beneficiaries: 0, graduates: 0, units: 0 });

  // 🏔️ Counter Animation Logic (Institutional Grade)
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        beneficiaries: prev.beneficiaries < 15800 ? prev.beneficiaries + 150 : 15800,
        graduates: prev.graduates < 850 ? prev.graduates + 10 : 850,
        units: prev.units < 42 ? prev.units + 1 : 42
      }));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const impactDomains = [
    { 
      id: 'sanctuary', 
      label: 'House of Prince', 
      icon: '👑', 
      title: 'The Sanctuary Protocol', 
      desc: 'Exclusive orphanage housing designed to provide a "Royal" upbringing for children, focusing on psychological well-being and premium living standards.',
      meta: '50+ Residents | 24/7 Care'
    },
    { 
      id: 'labs', 
      label: 'AI & Skill Labs', 
      icon: '🧠', 
      title: 'Neural Frontier Labs', 
      desc: 'No age limit AI & Vocational centers. Training male and female cohorts in high-income digital skills for global employment.',
      meta: '120 Workstations | Zero-Cost'
    },
    { 
      id: 'sustenance', 
      label: 'Ration & Water', 
      icon: '💧', 
      title: 'Life-Line Distribution', 
      desc: 'Digitalized Ration distribution and Clean & Green water points across South Punjab, verified via NZ-Shield ledger.',
      meta: 'Weekly Drops | Solar Powered'
    },
    { 
      id: 'education', 
      label: 'Higher Ed', 
      icon: '🎓', 
      title: 'Scholarship Mandate', 
      desc: 'Funding higher education for brilliant minds from impoverished backgrounds. We cover university fees, books, and laptops.',
      meta: 'Full Ride | Merit Based'
    }
  ];

  return (
    <div className="min-h-screen bg-[#060709] text-white selection:bg-yellow-500 selection:text-black font-sans overflow-x-hidden pb-40">
      
      {/* 🎭 Cinematic Backdrop & Global Grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-[50]"></div>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-yellow-500/[0.04] blur-[150px] pointer-events-none"></div>

      {/* 🏔️ Hero Section: The Absolute Mission */}
      <section className="relative pt-48 md:pt-72 pb-20 md:pb-40 px-6 md:px-10 overflow-hidden text-center">
        <div className="max-w-[1400px] mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-4 px-6 md:px-10 py-3 md:py-4 rounded-full border border-yellow-500/20 bg-yellow-500/5 text-yellow-500 text-[10px] md:text-[11px] font-black uppercase tracking-[0.5em] md:tracking-[0.8em] mb-12 md:mb-16 shadow-[0_0_50px_rgba(234,179,8,0.1)] backdrop-blur-xl"
          >
            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_15px_#eab308]"></span> 
            Institutional Mandate 2026
          </motion.div>
          
          <h1 className="text-5xl md:text-[14rem] font-black uppercase italic tracking-tighter leading-[0.8] mb-12 md:mb-16 select-none">
            SOCIAL <span className="text-yellow-500 italic">IMPACT</span> <br className="hidden md:block"/> 
            <span className="text-transparent stroke-text italic">ARCHITECTS</span>
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.5, duration: 2 }}
            className="text-lg md:text-3xl text-gray-500 font-medium leading-relaxed max-w-5xl mx-auto italic px-4"
          >
            "We are not a charity; we are a structural intervention. Noor-A-Zar builds the infrastructure of hope through neural technology, royal sanctuaries, and merit-based empowerment."
          </motion.p>
        </div>
      </section>

      {/* 📊 Live Intelligence Ledger */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mb-40 md:mb-64">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.05] rounded-[3rem] md:rounded-[4.5rem] overflow-hidden backdrop-blur-3xl shadow-3xl">
           <div className="bg-[#0d0f13]/80 py-16 md:py-28 px-10 md:px-16 group transition-all duration-700 hover:bg-black text-center md:text-left">
              <p className="text-[10px] md:text-[11px] font-black text-gray-600 uppercase tracking-[0.6em] mb-6 group-hover:text-yellow-500 transition-colors italic">Total Lives Impacted</p>
              <h4 className="text-6xl md:text-9xl font-black tracking-tighter italic text-white group-hover:scale-110 transition-transform duration-700 origin-left">{stats.beneficiaries.toLocaleString()}<span className="text-yellow-500">+</span></h4>
           </div>
           <div className="bg-[#0d0f13]/80 py-16 md:py-28 px-10 md:px-16 group transition-all duration-700 hover:bg-black border-y md:border-y-0 md:border-x border-white/[0.05] text-center md:text-left">
              <p className="text-[10px] md:text-[11px] font-black text-gray-600 uppercase tracking-[0.6em] mb-6 group-hover:text-yellow-500 transition-colors italic">Digital Graduates</p>
              <h4 className="text-6xl md:text-9xl font-black tracking-tighter italic text-white group-hover:scale-110 transition-transform duration-700 origin-left">{stats.graduates}<span className="text-yellow-500">_</span></h4>
           </div>
           <div className="bg-[#0d0f13]/80 py-16 md:py-28 px-10 md:px-16 group transition-all duration-700 hover:bg-black text-center md:text-left">
              <p className="text-[10px] md:text-[11px] font-black text-gray-600 uppercase tracking-[0.6em] mb-6 group-hover:text-yellow-500 transition-colors italic">Service Nodes</p>
              <h4 className="text-6xl md:text-9xl font-black tracking-tighter italic text-yellow-500 group-hover:scale-110 transition-transform duration-700 origin-left">{stats.units}</h4>
           </div>
        </div>
      </section>

      {/* 🏛️ The Impact Blueprint (Interactive Selector) */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mb-60 md:mb-80 relative">
        <div className="flex flex-col lg:flex-row gap-16 md:gap-24">
          <div className="lg:w-1/3 space-y-4 md:space-y-6">
            <h2 className="text-[11px] md:text-[12px] font-black text-yellow-500/40 uppercase tracking-[1em] mb-8 md:mb-12 italic">Core Domains</h2>
            {impactDomains.map((domain) => (
              <motion.button
                key={domain.id}
                whileHover={{ x: 10 }}
                onClick={() => setActiveTab(domain.id)}
                className={`w-full flex items-center gap-6 md:gap-8 p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] transition-all duration-700 border shadow-2xl ${activeTab === domain.id ? 'bg-white/[0.03] border-yellow-500/30 scale-[1.05] rotate-1' : 'border-transparent grayscale opacity-20 hover:opacity-100 hover:grayscale-0 hover:bg-white/[0.01]'}`}
              >
                <span className="text-4xl md:text-6xl shrink-0">{domain.icon}</span>
                <div className="text-left">
                  <h4 className="font-black uppercase tracking-[0.2em] text-xs md:text-sm text-white">{domain.label}</h4>
                  <p className="text-[9px] md:text-[10px] text-gray-600 font-bold tracking-[0.3em] mt-2 uppercase">{domain.meta}</p>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              {impactDomains.filter(d => d.id === activeTab).map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 60, filter: "blur(20px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: -60, filter: "blur(20px)" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#0d0f13]/40 backdrop-blur-3xl border border-white/[0.05] p-10 md:p-32 rounded-[3.5rem] md:rounded-[5rem] shadow-3xl relative overflow-hidden min-h-[500px] md:min-h-[700px] flex flex-col justify-center"
                >
                  <div className="absolute -top-10 -right-10 p-10 opacity-[0.02] text-[20rem] md:text-[35rem] font-black pointer-events-none select-none leading-none">{item.icon}</div>
                  
                  <div className="relative z-10 space-y-10 md:space-y-16">
                    <h3 className="text-5xl md:text-9xl font-black italic uppercase tracking-tighter mb-6 md:mb-10 leading-none">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-xl md:text-4xl leading-relaxed font-medium max-w-3xl italic">
                      {item.desc}
                    </p>
                    <div className="pt-10 md:pt-20 border-t border-white/[0.08]">
                      <div className="flex flex-wrap gap-12 md:gap-24">
                        <div className="space-y-4">
                          <p className="text-[10px] md:text-[11px] font-black text-yellow-500 uppercase tracking-[0.5em]">Primary Mission</p>
                          <p className="text-lg md:text-2xl font-black text-white italic">Sustainable Empowerment</p>
                        </div>
                        <div className="space-y-4">
                          <p className="text-[10px] md:text-[11px] font-black text-gray-600 uppercase tracking-[0.5em]">Deployment</p>
                          <p className="text-lg md:text-2xl font-black text-white italic">South Punjab Cluster</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 🏁 Bottom Call to Action */}
      <section className="py-40 md:py-80 px-6 md:px-10 text-center relative overflow-hidden">
         <div className="absolute inset-0 bg-yellow-500/[0.03] blur-[180px] pointer-events-none"></div>
         <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto relative z-10"
         >
            <h2 className="text-6xl md:text-[16rem] font-black italic uppercase tracking-tighter mb-16 md:mb-24 leading-[0.8] md:leading-[0.7] select-none">
              SUPPORT <br/> <span className="text-transparent stroke-text italic">THE</span> <br/> LEGACY.
            </h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "#eab308" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')} // Upgraded to navigate hook
                className="w-full md:w-auto px-16 md:px-24 py-8 md:py-12 bg-white text-black font-black uppercase text-[12px] md:text-[14px] tracking-[0.7em] rounded-[3.5rem] transition-all shadow-3xl italic"
              >
                Join Protocol
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')} // Upgraded to navigate hook
                className="w-full md:w-auto px-16 md:px-24 py-8 md:py-12 bg-white/[0.03] border border-white/10 text-white font-black uppercase text-[12px] md:text-[14px] tracking-[0.7em] rounded-[3.5rem] transition-all italic backdrop-blur-2xl"
              >
                Audit Impact
              </motion.button>
            </div>
         </motion.div>
      </section>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 3px rgba(255,255,255,0.15);
          color: transparent;
        }
        @media (max-width: 768px) {
          .stroke-text { -webkit-text-stroke: 1.5px rgba(255,255,255,0.12); }
        }
      `}</style>
    </div>
  );
};

export default About;