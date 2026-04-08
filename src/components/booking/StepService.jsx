import React from "react";
import { Clock } from "lucide-react";
import GlassCard from "../ui/GlassCard";

const CATEGORY_LABELS = {
  cabelo: "Cabelo",
  coloracao: "Coloração",
  tratamento: "Tratamento",
  manicure: "Manicure",
  maquiagem: "Maquiagem",
  sobrancelha: "Sobrancelha",
  outro: "Outro",
};

export default function StepService({ services, selected, onSelect }) {
  const grouped = services.reduce((acc, s) => {
    const cat = s.category || "outro";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(s);
    return acc;
  }, {});

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Escolha o Serviço</h2>
      <p className="text-muted-foreground text-sm mb-6">Selecione o serviço desejado</p>

      {Object.entries(grouped).map(([cat, items]) => (
        <div key={cat} className="mb-6">
          <h3 className="text-xs font-body tracking-widest uppercase text-accent font-medium mb-3">
            {CATEGORY_LABELS[cat] || cat}
          </h3>
          <div className="grid gap-3">
            {items.map((service) => (
              <GlassCard
                key={service.id}
                onClick={() => onSelect(service)}
                className={`p-4 transition-all ${
                  selected?.id === service.id
                    ? "ring-2 ring-primary bg-primary/10"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{service.name}</h4>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {service.duration_minutes} min
                      </span>
                    </div>
                  </div>
                  <span className="font-heading text-lg font-bold text-primary">
                    R$ {service.price?.toFixed(2)}
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
