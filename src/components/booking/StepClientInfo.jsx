import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import GlassCard from "../ui/GlassCard";

export default function StepClientInfo({ clientData, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...clientData, [field]: value });
  };

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Seus Dados</h2>
      <p className="text-muted-foreground text-sm mb-6">Precisamos de algumas informações</p>

      <GlassCard className="p-6" hoverable={false}>
        <div className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-sm font-medium">Nome Completo *</Label>
            <Input
              id="name"
              value={clientData.client_name || ""}
              onChange={(e) => handleChange("client_name", e.target.value)}
              placeholder="Seu nome"
              className="mt-1 bg-white/50 border-white/40 focus:border-primary"
            />
          </div>
          <div>
            <Label htmlFor="phone" className="text-sm font-medium">WhatsApp *</Label>
            <Input
              id="phone"
              value={clientData.client_phone || ""}
              onChange={(e) => handleChange("client_phone", e.target.value)}
              placeholder="(00) 00000-0000"
              className="mt-1 bg-white/50 border-white/40 focus:border-primary"
            />
          </div>
          <div>
            <Label htmlFor="email" className="text-sm font-medium">E-mail</Label>
            <Input
              id="email"
              type="email"
              value={clientData.client_email || ""}
              onChange={(e) => handleChange("client_email", e.target.value)}
              placeholder="seu@email.com"
              className="mt-1 bg-white/50 border-white/40 focus:border-primary"
            />
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
