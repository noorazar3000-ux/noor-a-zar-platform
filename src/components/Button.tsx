import React from "react";

interface ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "glass";
  disabled?: boolean;
  isLoading?: boolean; // 🔒 Logic Locked: Real-time status preservation
  type?: "button" | "submit" | "reset";
  className?: string; 
}

export default function Button({ 
  onClick, 
  children, 
  variant = "primary", 
  disabled = false, 
  isLoading = false,
  type = "button",
  className = "" 
}: ButtonProps) {

  // ✨ Elite 2026: Institutional Grade Materials
  const primaryStyles = `
    bg-gradient-to-br from-[#FFD700] via-[#D4AF37] to-[#B8860B] 
    text-black shadow-[0_20px_40px_rgba(184,134,11,0.2)] 
    hover:shadow-[0_30px_60px_rgba(218,165,32,0.4)]
    hover:-translate-y-1.5 active:translate-y-0.5
    border-t border-white/60
  `;

  const secondaryStyles = `
    bg-[#0d0f13]/80 text-zinc-400 border border-white/10 backdrop-blur-2xl
    hover:bg-zinc-900 hover:text-white hover:border-yellow-500/40
    hover:-translate-y-1.5 active:translate-y-0.5
    shadow-[0_20px_50px_rgba(0,0,0,0.5)]
  `;

  const glassStyles = `
    bg-white/[0.03] text-white border border-white/10 backdrop-blur-3xl
    hover:bg-white/[0.08] hover:border-white/20
    hover:-translate-y-1.5 active:translate-y-0.5
  `;

  const dangerStyles = `
    bg-red-950/20 text-red-500 border border-red-500/30
    hover:bg-red-600 hover:text-white hover:shadow-[0_20px_40px_rgba(220,38,38,0.3)]
    hover:-translate-y-1.5 active:translate-y-0.5
  `;

  const disabledStyles = `
    bg-zinc-900/50 text-zinc-700 cursor-not-allowed opacity-40 
    grayscale shadow-none transform-none border-white/5
  `;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        relative overflow-hidden w-full py-8 px-12 rounded-[2rem] 
        font-black text-[11px] md:text-[13px] uppercase tracking-[0.8em] 
        transition-all duration-700 ease-[0.16, 1, 0.3, 1] group
        flex items-center justify-center gap-4
        ${disabled || isLoading ? disabledStyles : (
          variant === "primary" ? primaryStyles : 
          variant === "danger" ? dangerStyles : 
          variant === "glass" ? glassStyles : secondaryStyles
        )}
        ${className}
      `}
    >
      {/* 🌀 Loading Spinner - Logic Preserved Exactly */}
      {isLoading ? (
        <div className="flex items-center gap-4">
          <svg className="animate-spin h-5 w-5 text-current" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="opacity-80 font-black italic tracking-[0.4em] animate-pulse uppercase">Synchronizing</span>
        </div>
      ) : (
        <>
          {/* Micro-Lift Text Layer */}
          <span className="relative z-10 transition-all duration-700 group-hover:tracking-[1.1em] group-hover:scale-105 italic">
            {children}
          </span>
          
          {/* 💎 Blade Shimmer Effect */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
          
          {/* Radial Center Highlight (Primary Only) */}
          {variant === "primary" && !disabled && (
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4)_0%,transparent_70%)]" />
          )}

          {/* Deep Glow Layer */}
          <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-all duration-700 rounded-[2rem]" />
        </>
      )}

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-150%) skewX(-20deg); }
          100% { transform: translateX(150%) skewX(-20deg); }
        }
      `}</style>
    </button>
  );
}