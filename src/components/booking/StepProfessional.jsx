import React from "react";
import { User } from "lucide-react";
import GlassCard from "../ui/GlassCard";

export default function StepProfessional({ professionals, selected, onSelect }) {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Escolha o Profissional</h2>
      <p className="text-muted-foreground text-sm mb-6">Quem vai cuidar de você?</p>

      <div className="grid gap-3">
        {professionals.map((prof) => (
          <GlassCard
            key={prof.id}
            onClick={() => onSelect(prof)}
            className={`p-4 transition-all ${
              selected?.id === prof.id ? "ring-2 ring-primary bg-primary/10" : ""
            }`}
          >
            <div className="flex items-center gap-4">
              {prof.photo_url ? (
                <img src={prof.photo_url} alt={prof.name} className="w-14 h-14 rounded-full object-cover" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
              )}
              <div>
                <h4 className="font-medium">{prof.name}</h4>
                <p className="text-sm text-muted-foreground">{prof.specialty}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
