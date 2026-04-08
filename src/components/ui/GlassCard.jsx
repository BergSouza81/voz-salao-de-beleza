import React from "react";
import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", onClick, hoverable = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverable ? { y: -4, scale: 1.01 } : {}}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl
        bg-white/40 backdrop-blur-xl
        border border-white/50
        shadow-lg shadow-primary/5
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-primary/5 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
