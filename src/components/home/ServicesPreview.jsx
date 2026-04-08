import React from "react";
import { Link } from "react-router-dom";
import { Scissors, Droplets, Palette, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";
import CrystalButton from "../ui/CrystalButton";

const PREVIEW_SERVICES = [
  { icon: Scissors, title: "Corte & Styling", desc: "Cortes modernos que realçam sua personalidade" },
  { icon: Palette, title: "Coloração", desc: "Mechas, luzes e coloração com técnicas exclusivas" },
  { icon: Droplets, title: "Tratamentos", desc: "Hidratação profunda e reconstrução capilar" },
  { icon: Sparkles, title: "Especiais", desc: "Penteados, maquiagem e pacotes para eventos" },
];

export default function ServicesPreview() {
  return (
    <section className="px-6 py-16 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
      <div className="text-center mb-12">
        <span className="text-sm font-body tracking-widest uppercase text-accent font-medium">O que fazemos</span>
        <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-2">
          Nossos <span className="font-script text-primary">Serviços</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {PREVIEW_SERVICES.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="p-6 h-full text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground font-light">{service.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/servicos">
          <CrystalButton variant="outline" size="md">
            Ver Todos os Serviços
            <ArrowRight className="w-4 h-4 ml-2" />
          </CrystalButton>
        </Link>
      </div>
    </section>
  );
}
