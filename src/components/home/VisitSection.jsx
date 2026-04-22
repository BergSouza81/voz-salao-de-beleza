import React, { useState } from "react";
import { MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Checkbox } from "@/components/ui/checkbox"; // Pendng: criar checkbox.jsx
import GlassCard from "../ui/GlassCard";
import CrystalButton from "../ui/CrystalButton";
import { supabase } from "@/lib/supabaseClient";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/components/ui/use-toast";
import { z } from "zod";

const MAPS_LINK = "https://maps.google.com/?q=Rua+Tocantins+N+4593+Planalto+Pici+Fortaleza+CE";

export default function VisitSection() {
  const { toast } = useToast();
  const [form, setForm] = useState({ client_name: "", client_phone: "", service_id: "", consent: false });
  const [submitting, setSubmitting] = useState(false);

  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase.from("services").select("*").eq("active", true);
      if (error) throw error;
      return data || [];
    },
  });

  const appointmentSchema = z.object({
    client_name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
    client_phone: z.string().min(10, "Telefone inválido"),
    service_id: z.string().nonempty("Selecione um serviço"),
    consent: z.boolean().refine(v => v === true, "Consentimento LGPD obrigatório")
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      appointmentSchema.parse(form);
    } catch (validationError) {
      toast({ 
        title: "Dados inválidos", 
        description: validationError.errors[0].message,
        variant: "destructive" 
      });
      return;
    }

    setSubmitting(true);
    const service = services.find((s) => s.id === form.service_id);
    try {
      const { error } = await supabase.from("appointments").insert({
        client_name: form.client_name,
        client_phone: form.client_phone,
        service_id: form.service_id,
        service_name: service?.name || "",
        professional_id: "a_definir",
        professional_name: "A definir",
        status: "pendente",
      });
      
      if (error) throw error;
      
      toast({ title: "Pré-agendamento enviado!", description: "Entraremos em contato para confirmar." });
      setForm({ client_name: "", client_phone: "", service_id: "", consent: false });
    } catch (err) {
      toast({ title: "Erro ao agendar", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      {/* Título */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground">
          Visite Nosso <span className="font-script text-primary">Espaço</span>
        </h2>
        <p className="text-muted-foreground mt-3 max-w-md font-light leading-relaxed">
          Estamos ansiosos para receber você em nosso oásis de beleza. Cada
          detalhe foi pensado para sua total satisfação e conforto.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* === LADO ESQUERDO: Infos de contato === */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-5"
        >
          {/* Endereço */}
          <GlassCard className="p-5" hoverable={false}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-1">Endereço</p>
                <p className="font-medium text-foreground">Rua Tocantins N 4593</p>
                <p className="text-sm text-muted-foreground">Planalto Pici, Fortaleza – CE</p>
              </div>
            </div>
          </GlassCard>

          {/* Contato */}
          <GlassCard className="p-5" hoverable={false}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-1">Contato</p>
                <a href="tel:+558599999-9999" className="font-medium text-foreground hover:text-primary transition-colors block">
                  (85) 99999-9999
                </a>
                <p className="text-sm text-muted-foreground">contato@vozbecuty.com.br</p>
              </div>
            </div>
          </GlassCard>

          {/* Horário */}
          <GlassCard className="p-5" hoverable={false}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-1">Horário</p>
                <p className="font-medium text-foreground">Seg – Sáb: 09:00 às 19:00</p>
                <p className="text-sm text-muted-foreground">Domingo: Fechado</p>
              </div>
            </div>
          </GlassCard>

          {/* Botão Maps */}
          <div className="pt-2">
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
              <CrystalButton variant="primary" size="md">
                <MapPin className="w-4 h-4" />
                Abrir no Google Maps
              </CrystalButton>
            </a>
          </div>
        </motion.div>

        {/* === LADO DIREITO: Formulário de pré-agendamento === */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <GlassCard className="p-8" hoverable={false}>
            <h3 className="font-script text-3xl text-primary mb-6">Agende sua Visita</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">Nome Completo</Label>
                <Input
                  value={form.client_name}
                  onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                  placeholder="Seu nome"
                  className="mt-2 bg-white/60 border-white/50 focus:border-primary rounded-xl h-12"
                />
              </div>

              <div>
                <Label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">Telefone / WhatsApp</Label>
                <Input
                  value={form.client_phone}
                  onChange={(e) => setForm({ ...form, client_phone: e.target.value })}
                  placeholder="(85) 99999-9999"
                  className="mt-2 bg-white/60 border-white/50 focus:border-primary rounded-xl h-12"
                />
              </div>

              <div>
                <Label className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">Serviço Desejado</Label>
                <Select value={form.service_id} onValueChange={(v) => setForm({ ...form, service_id: v })}>
                  <SelectTrigger className="mt-2 bg-white/60 border-white/50 focus:border-primary rounded-xl h-12">
                    <SelectValue placeholder="Selecione um serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((s) => (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-start gap-3 p-4 bg-white/10 rounded-2xl border border-white/20 mt-4">
                <input 
                  type="checkbox" 
                  id="consent"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-1 w-4 h-4 rounded accent-primary border-white/50"
                />
                <label 
                  htmlFor="consent" 
                  className="text-xs leading-relaxed cursor-pointer flex-1"
                >
                  <ShieldCheck className="w-4 h-4 inline mr-1 mb-0.5" />
                  Autorizo tratamento dos meus dados conforme <a href="/privacidade" className="text-primary hover:underline font-semibold">Política LGPD</a>
                </label>
              </div>

              <div className="pt-2">
                  <CrystalButton variant="primary" size="lg" type="submit" disabled={submitting || !form.consent} className="w-full">
                  {submitting ? "Enviando..." : "Confirmar Pré-Agendamento"}
                </CrystalButton>
              </div>

              <p className="text-center text-xs text-muted-foreground pt-1">
                🔒 Seus dados estão protegidos de acordo com a LGPD
              </p>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
