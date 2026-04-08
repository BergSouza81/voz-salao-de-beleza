import React from "react";
import { Clock } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import CrystalButton from "../ui/CrystalButton";

export default function ServiceCard({ service, onBook }) {
  return (
    <GlassCard className="p-5 flex flex-col h-full">
      <div className="flex-1">
        <h3 className="font-heading text-xl font-bold mb-2">{service.name}</h3>
        <p className="text-sm text-muted-foreground font-light mb-4">{service.description}</p>
        
        <div className="flex items-center gap-4 text-sm font-medium mb-6">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            {service.duration_minutes} min
          </span>
          <span className="text-lg text-foreground">
            R$ {service.price?.toFixed(2)}
          </span>
        </div>
      </div>
      
      {onBook && (
        <CrystalButton variant="outline" className="w-full" onClick={() => onBook(service)}>
          Agendar
        </CrystalButton>
      )}
    </GlassCard>
  );
}
