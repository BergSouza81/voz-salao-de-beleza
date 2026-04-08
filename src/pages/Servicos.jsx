import React from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";
import ServiceCard from "@/components/services/ServiceCard";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Servicos() {
  const navigate = useNavigate();

  const { data: services, isLoading, error } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("active", true)
        .order("name");

      if (error) {
        console.error("Erro ao buscar serviços:", error);
        throw error;
      }
      return data;
    },
  });

  const handleBook = (service) => {
    // Redireciona para agendamento passando o ID do serviço
    navigate(`/agendar?service=${service.id}`);
  };

  return (
    <div className="py-12 px-6">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Tratamentos Exclusivos
        </span>
        <h2 className="font-heading text-4xl sm:text-5xl font-bold mt-2">
          Conheça nossos <span className="font-script text-primary">Serviços</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto font-light text-lg">
          Do cuidado básico à transformação completa. Encontre o serviço perfeito para você.
        </p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center min-h-[30vh] text-primary">
          <Loader2 className="w-10 h-10 animate-spin mb-4" />
          <p className="text-muted-foreground">Buscando os serviços disponíveis...</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center min-h-[30vh] text-destructive">
          <AlertCircle className="w-10 h-10 mb-4" />
          <p className="text-center font-medium">Não foi possível carregar os serviços.</p>
          <p className="text-sm opacity-80 mt-2 text-center max-w-sm">
            Verifique se a tabela 'services' foi criada no Supabase e se o RLS permite leitura (SELECT).
          </p>
        </div>
      ) : services?.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[30vh]">
          <p className="text-muted-foreground font-medium text-lg text-center">Nenhum serviço ativo encontrado.</p>
          <p className="text-sm text-muted-foreground/70 mt-2 text-center">Adicione serviços na tabela 'services' do Supabase.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.map((service) => (
            <ServiceCard key={service.id} service={service} onBook={handleBook} />
          ))}
        </div>
      )}
    </div>
  );
}
