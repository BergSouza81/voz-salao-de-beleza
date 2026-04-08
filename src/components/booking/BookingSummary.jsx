import React from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarDays, Clock, User, Scissors } from "lucide-react";
import GlassCard from "../ui/GlassCard";

export default function BookingSummary({ service, professional, date, time }) {
  if (!service) return null;

  return (
    <GlassCard className="p-5 mb-6" hoverable={false}>
      <h3 className="text-xs font-body tracking-widest uppercase text-accent font-medium mb-3">Resumo</h3>
      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-3">
          <Scissors className="w-4 h-4 text-primary flex-shrink-0" />
          <div>
            <p className="font-medium">{service.name}</p>
            <p className="text-muted-foreground">R$ {service.price?.toFixed(2)}</p>
          </div>
        </div>
        {professional && (
          <div className="flex items-center gap-3">
            <User className="w-4 h-4 text-primary flex-shrink-0" />
            <p className="font-medium">{professional.name}</p>
          </div>
        )}
        {date && (
          <div className="flex items-center gap-3">
            <CalendarDays className="w-4 h-4 text-primary flex-shrink-0" />
            <p className="font-medium">{format(date, "EEEE, dd 'de' MMMM", { locale: ptBR })}</p>
          </div>
        )}
        {time && (
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-primary flex-shrink-0" />
            <p className="font-medium">{time}</p>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
