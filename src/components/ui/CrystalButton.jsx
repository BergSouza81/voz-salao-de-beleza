import React from "react";
import { motion } from "framer-motion";

export default function CrystalButton({ children, onClick, className = "", variant = "primary", size = "md", disabled = false, type = "button" }) {
  const base = "relative overflow-hidden backdrop-blur-md border font-body font-medium rounded-full transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const variants = {
    primary: "bg-primary/85 border-white/30 text-primary-foreground shadow-[0_4px_24px_rgba(219,39,119,0.35)] hover:shadow-[0_6px_32px_rgba(219,39,119,0.55)]",
    glass: "bg-white/30 border-white/50 text-foreground shadow-[0_4px_20px_rgba(255,255,255,0.3),inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-white/50 hover:shadow-[0_6px_28px_rgba(255,255,255,0.45),inset_0_1px_0_rgba(255,255,255,0.8)]",
    outline: "bg-white/15 border-primary/50 text-primary shadow-[0_2px_16px_rgba(219,39,119,0.15)] hover:bg-primary/10 hover:shadow-[0_4px_24px_rgba(219,39,119,0.25)]",
    gold: "bg-accent/85 border-accent/30 text-accent-foreground shadow-[0_4px_24px_rgba(202,138,4,0.35)] hover:shadow-[0_6px_32px_rgba(202,138,4,0.55)]",
  };

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.03, y: -1 }}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {/* Brilho superior (efeito cristal) */}
      <span className="absolute inset-x-0 top-0 h-[45%] rounded-t-full bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
      {/* Shimmer animado */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2.5s_ease-in-out_infinite] bg-[length:200%_100%]" />
      {/* Conteúdo */}
      <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-sm">{children}</span>
    </motion.button>
  );
}
