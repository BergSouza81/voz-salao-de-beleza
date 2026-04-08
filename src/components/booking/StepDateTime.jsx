import React, { useMemo } from "react";
import { format, addDays, isSameDay, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import GlassCard from "../ui/GlassCard";

export default function StepDateTime({ professional, existingAppointments, selectedDate, selectedTime, onSelectDate, onSelectTime, serviceDuration }) {
  // Generate next 14 days
  const dates = useMemo(() => {
    const days = [];
    const today = startOfDay(new Date());
    for (let i = 0; i < 14; i++) {
      const d = addDays(today, i);
      const dayOfWeek = d.getDay();
      const workingDays = professional?.working_days || [1, 2, 3, 4, 5, 6];
      if (workingDays.includes(dayOfWeek)) {
        days.push(d);
      }
    }
    return days;
  }, [professional]);

  // Generate time slots
  const timeSlots = useMemo(() => {
    if (!selectedDate) return [];
    const startHour = professional?.start_hour || 9;
    const endHour = professional?.end_hour || 18;
    const slots = [];
    const duration = serviceDuration || 60;

    for (let h = startHour; h < endHour; h++) {
      for (let m = 0; m < 60; m += 30) {
        const endMinutes = h * 60 + m + duration;
        if (endMinutes <= endHour * 60) {
          const timeStr = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
          // Check if slot is taken
          const taken = existingAppointments?.some((apt) => {
            if (!isSameDay(new Date(apt.date), selectedDate)) return false;
            const aptStart = parseInt(apt.time?.split(":")[0]) * 60 + parseInt(apt.time?.split(":")[1]);
            const aptEnd = aptStart + (apt.duration_minutes || 60);
            const slotStart = h * 60 + m;
            const slotEnd = slotStart + duration;
            // Overlap check
            return Math.max(aptStart, slotStart) < Math.min(aptEnd, slotEnd);
          });

          if (!taken) {
            slots.push(timeStr);
          }
        }
      }
    }
    return slots;
  }, [professional, selectedDate, existingAppointments, serviceDuration]);

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Data e Hora</h2>
      <p className="text-muted-foreground text-sm mb-6">Quando você gostaria de vir?</p>

      <div className="mb-6">
        <h3 className="text-xs font-body tracking-widest uppercase text-accent font-medium mb-3">Dias Disponíveis</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {dates.map((date, i) => (
            <GlassCard
              key={i}
              onClick={() => {
                onSelectDate(date);
                onSelectTime(null);
              }}
              hoverable={true}
              className={`min-w-[80px] p-3 text-center flex-shrink-0 transition-all ${
                selectedDate && isSameDay(date, selectedDate)
                  ? "ring-2 ring-primary bg-primary/10"
                  : ""
              }`}
            >
              <p className="text-xs text-muted-foreground uppercase">{format(date, "EEE", { locale: ptBR })}</p>
              <p className="font-heading text-2xl font-bold">{format(date, "dd")}</p>
              <p className="text-xs text-muted-foreground">{format(date, "MMM", { locale: ptBR })}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {selectedDate && (
        <div>
          <h3 className="text-xs font-body tracking-widest uppercase text-accent font-medium mb-3">Horários</h3>
          {timeSlots.length > 0 ? (
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map((time, i) => (
                <GlassCard
                  key={i}
                  onClick={() => onSelectTime(time)}
                  hoverable={true}
                  className={`p-3 text-center transition-all ${
                    selectedTime === time
                      ? "ring-2 ring-primary bg-primary/10"
                      : ""
                  }`}
                >
                  <span className="font-medium">{time}</span>
                </GlassCard>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              Nenhum horário disponível para esta data.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
