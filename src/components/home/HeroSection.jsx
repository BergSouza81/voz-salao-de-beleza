import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import CrystalButton from "../ui/CrystalButton";

const LOGO_BG = "https://media.base44.com/images/public/69d5b540decd18ae2cf7c021/c4a7c0fcd_WhatsAppImage2026-04-07at214459.jpeg";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* === FUNDO === */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-rose-50" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${LOGO_BG})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            backgroundSize: "contain",
            opacity: 0.10,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rose-50/30 via-transparent to-rose-50/60" />
      </div>

      {/* === CONTEÚDO === */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 flex flex-col items-center text-center">

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-16 mb-10"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-body font-semibold tracking-widest uppercase backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            O Padrão Ouro da Estética em Fortaleza
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-[1.1] mb-6"
        >
          Sinta a essência da <br />
          <span className="font-script text-primary text-6xl md:text-8xl mt-2 inline-block">Beleza</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground font-light mb-10 max-w-lg"
        >
          Nossa missão é realçar o que há de mais belo em você. Agende seu horário e tenha uma experiência inesquecível.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-4"
        >
          <Link to="/agendar">
            <CrystalButton size="lg" variant="primary">
              <CalendarDays className="w-5 h-5" />
              Agendar Agora
            </CrystalButton>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
