import React from "react";

interface CardProps {
  children: React.ReactNode;
  title?: string; // Optional: Adds a stylized heading inside the card
  variant?: "default" | "glass" | "gold"; 
  className?: string; // Allows for custom spacing
}

export default function Card({ 
  children, 
  title, 
  variant = "default", 
  className = "" 
}: CardProps) {
  
  // 🎭 Style Logic - Upgraded for 2026 Institutional Depth
  const baseStyles = "relative p-10 my-6 rounded-[3rem] overflow-hidden transition-all duration-1000 group";
  
  const variants = {
    // Deep Charcoal with subtle hover lift
    default: "bg-[#0a0c10] border border-white/[0.04] hover:border-yellow-500/20 shadow-2xl hover:shadow-[0_60px_100px_-20px_rgba(0,0,0,0.8)]",
    
    // High-end frosted glass with gold aura
    glass: "backdrop-blur-4xl bg-white/[0.01] border border-white/[0.06] shadow-[inset_0_0_40px_rgba(255,255,255,0.01)] hover:border-yellow-500/30",
    
    // The "Institutional Gold" variant
    gold: "bg-[#0d0f13] border border-yellow-600/30 shadow-[0_0_60px_-15px_rgba(184,134,11,0.1)] hover:shadow-[0_0_100px_-10px_rgba(184,134,11,0.2)]"
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`}>
      
      {/* 🌫️ Grain Texture Overlay (Subtle Institutional Feel) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* 🎇 Luxury Ambient Decor: Upgraded Glows */}
      <div className="absolute -top-48 -right-48 w-96 h-96 bg-yellow-600/[0.03] blur-[120px] rounded-full group-hover:bg-yellow-500/10 transition-all duration-1000 group-hover:scale-150"></div>
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-white/[0.02] blur-[120px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000"></div>
      
      {/* ✨ Razor-Thin Top Highlight */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

      <div className="relative z-10">
        {title && (
          <div className="mb-10 flex items-center gap-6">
            <div className="relative flex items-center justify-center">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse shadow-[0_0_15px_#eab308]"></span>
              <span className="absolute w-4 h-4 bg-yellow-500/20 rounded-full animate-ping"></span>
            </div>
            <h3 className="text-[11px] font-black uppercase tracking-[0.8em] text-yellow-500/80 italic">
              {title}
            </h3>
            <div className="flex-grow h-[1px] bg-gradient-to-r from-white/[0.05] to-transparent"></div>
          </div>
        )}
        
        {/* The Content Area */}
        <div className="transition-all duration-700 group-hover:translate-y-[-4px]">
          {children}
        </div>
      </div>

      {/* 💎 Bottom Corner Accent */}
      <div className="absolute bottom-0 right-0 w-16 h-16 border-r border-b border-yellow-500/0 group-hover:border-yellow-500/20 transition-all duration-1000 m-8 rounded-br-[2rem]" />
      
      {/* 🔐 Internal Security Scanline (Subtle) */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-500/[0.01] to-transparent h-1/2 w-full -translate-y-full group-hover:animate-[scan_4s_linear_infinite] pointer-events-none opacity-0 group-hover:opacity-100" />

      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </div>
  );
}