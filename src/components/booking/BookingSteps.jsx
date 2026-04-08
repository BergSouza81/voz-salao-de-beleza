import React from "react";
import { Check } from "lucide-react";

const STEPS = ["Serviço", "Profissional", "Data & Hora", "Seus Dados"];

export default function BookingSteps({ currentStep }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEPS.map((label, i) => {
        const step = i + 1;
        const done = currentStep > step;
        const active = currentStep === step;
        return (
          <React.Fragment key={i}>
            {i > 0 && (
              <div className={`hidden sm:block h-px w-8 transition-colors ${done ? "bg-primary" : "bg-border"}`} />
            )}
            <div className="flex items-center gap-2">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all
                  ${done ? "bg-primary text-primary-foreground" : ""}
                  ${active ? "bg-primary/20 text-primary border-2 border-primary" : ""}
                  ${!done && !active ? "bg-secondary text-muted-foreground" : ""}
                `}
              >
                {done ? <Check className="w-4 h-4" /> : step}
              </div>
              <span className={`hidden sm:inline text-xs font-medium ${active ? "text-foreground" : "text-muted-foreground"}`}>
                {label}
              </span>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}
