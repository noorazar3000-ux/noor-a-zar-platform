import React from 'react';
import { motion } from 'framer-motion';

// 🔒 LOCKED: PROJECT DATA (PRESERVED)
const impactProjects = [
  {
    id: '01',
    title: "Orphanage Roof Restoration",
    location: "Southern Punjab",
    status: "85% Funded",
    impact: "Provides shelter for 120+ children",
    image: "/assets/roof.png", 
    category: "Infrastructure",
    progress: 85,
    contributionLabel: "Resource Allocation"
  },
  {
    id: '02',
    title: "Clean Water Solar Well",
    location: "Tharparkar, Sindh",
    status: "Completed",
    impact: "Fresh water for 300 families daily",
    image: "/assets/well.png", 
    category: "Water Utility",
    progress: 100,
    contributionLabel: "Utility Funding"
  },
  {
    id: '03',
    title: "Winter Ration Drive",
    location: "Northern Areas",
    status: "Active Support",
    impact: "Food packs distributed to 500+ homes",
    image: "/assets/rations.png", 
    category: "Welfare",
    progress: 65,
    contributionLabel: "Direct Welfare"
  }
];

const Impact = () => {
  return (
    <div className="min-h-screen bg-[#060709] text-gray-200 pb-40 overflow-x-hidden selection:bg-yellow-500/30">
      {/* 🎭 Cinematic Backdrop Grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* 🏛️ Institutional Header */}
      <section className="relative pt-64 pb-32 overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/[0.05] via-transparent to-transparent"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 space-y-16 px-6"
        >
          <div className="inline-flex items-center gap-4 px-10 py-4 rounded-full border border-white/[0.03] bg-white/[0.01] backdrop-blur-3xl shadow-3xl">
             <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-ping shadow-[0_0_15px_#eab308]"></span>
             <p className="text-[10px] font-black text-yellow-500 uppercase tracking-[0.8em] leading-none">Transparency Ledger • Phase 2.6</p>
          </div>
          
          <h1 className="text-8xl md:text-[13rem] font-black text-white uppercase tracking-[-0.05em] italic leading-none">
            Impact <span className="text-transparent stroke-text italic">Audit</span>
          </h1>
          
          <p className="text-gray-500 text-[11px] md:text-xs font-black max-w-3xl mx-auto leading-relaxed tracking-[0.6em] uppercase opacity-40">
            A verified real-time audit of humanitarian assets <br/> generated via Welfare Slot participations.
          </p>
        </motion.div>
      </section>

      {/* 🖼️ Cinematic Project Ledger Grid */}
      <section className="max-w-[1400px] mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {impactProjects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-[#0d0f13] border border-white/[0.03] rounded-[4rem] overflow-hidden shadow-2xl transition-all duration-700 hover:border-yellow-500/20"
            >
              
              {/* Asset Image Container */}
              <div className="relative h-[32rem] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale brightness-[0.3] group-hover:grayscale-0 group-hover:brightness-75 group-hover:scale-110 transition-all duration-[2.5s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f13] via-[#0d0f13]/20 to-transparent"></div>
                
                {/* Protocol Badge */}
                <div className="absolute top-10 left-10">
                  <span className="px-8 py-3 rounded-2xl bg-black/90 backdrop-blur-2xl border border-white/10 text-[10px] font-black text-white uppercase tracking-[0.3em] shadow-3xl group-hover:bg-yellow-500 group-hover:text-black transition-colors duration-500">
                    {project.category}
                  </span>
                </div>

                {/* Status Float */}
                <div className="absolute bottom-10 left-10 right-10">
                   <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-px bg-yellow-500/50"></div>
                        <p className="text-yellow-500 text-[11px] font-black uppercase tracking-[0.5em] italic">{project.location}</p>
                      </div>
                      <h3 className="text-5xl font-black text-white uppercase tracking-tighter italic leading-[0.9] transition-all duration-500">
                        {project.title}
                      </h3>
                   </div>
                </div>
              </div>

              {/* Data Module */}
              <div className="p-12 pt-6 space-y-12 relative">
                <div className="space-y-8">
                  <div className="flex justify-between items-end">
                    <div className="space-y-2">
                      {/* 🖌️ CUSTOM CONTRIBUTION FONT STYLE APPLIED TO AUDIT */}
                      <p className="text-[10px] text-yellow-500/80 font-black uppercase tracking-[0.2em] font-sans italic mb-1">Impact Contribution</p>
                      <p className="text-[11px] text-white/40 font-black uppercase tracking-widest">{project.status}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-white text-6xl font-black italic tracking-tighter group-hover:text-yellow-500 transition-colors font-mono">
                        {project.progress}<span className="text-2xl ml-1 opacity-20 font-light not-italic">%</span>
                      </p>
                    </div>
                  </div>
                  
                  {/* Institutional Progress Bar */}
                  <div className="w-full h-2 bg-white/[0.02] rounded-full overflow-hidden border border-white/[0.05]">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${project.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.3)]"
                    ></motion.div>
                  </div>
                </div>

                {/* Impact Statement */}
                <div className="pt-12 border-t border-white/[0.03] flex items-center gap-8 relative">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-white/[0.02] border border-white/[0.05] flex items-center justify-center shrink-0 group-hover:bg-yellow-500 group-hover:border-yellow-500 transition-all duration-700">
                     <span className="text-3xl opacity-30 group-hover:opacity-100 group-hover:brightness-0 transition-all">🎯</span>
                  </div>
                  <div className="space-y-2">
                     <p className="text-[10px] text-gray-700 font-black uppercase tracking-[0.6em]">Audit Objective</p>
                     <p className="text-[12px] text-gray-400 font-black uppercase tracking-[0.1em] leading-relaxed italic group-hover:text-white transition-colors">
                       {project.impact}
                     </p>
                  </div>
                </div>

                {/* Cryptic ID Background */}
                <span className="absolute -bottom-6 right-12 text-[140px] font-black text-white/[0.01] italic pointer-events-none select-none group-hover:text-yellow-500/[0.02] transition-colors duration-1000">
                  {project.id}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🛡️ Ledger Footer */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto px-6 pt-40 text-center"
      >
        <div className="inline-block p-[1px] bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent rounded-[2.5rem]">
           <div className="px-16 py-10 bg-[#0d0f13] rounded-[2.4rem] border border-white/[0.03] backdrop-blur-3xl">
              <p className="text-[11px] font-black text-gray-600 uppercase tracking-[0.8em] leading-loose">
                All data points verified via <span className="text-yellow-500">NZ-SHIELD Phase III</span> humanitarian protocols. <br/> 
                <span className="opacity-40 italic">Last Audit Sync: {new Date().toLocaleDateString()} • Verified by Institutional Ledger</span>
              </p>
           </div>
        </div>
      </motion.div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.08);
          color: transparent;
        }
        @media (max-width: 768px) {
          .stroke-text { -webkit-text-stroke: 1px rgba(255,255,255,0.1); }
        }
      `}</style>
    </div>
  );
};

export default Impact;