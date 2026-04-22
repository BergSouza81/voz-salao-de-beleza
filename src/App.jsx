import React, { useState } from "react";
import AppLayout from "./components/layout/AppLayout";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HeroSection from "./components/home/HeroSection";
import ServicesPreview from "./components/home/ServicesPreview";
import GalleryGrid from "./components/home/GalleryGrid";
import VisitSection from "./components/home/VisitSection";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Servicos from "./pages/Servicos";
import Privacidade from "./pages/Privacidade";
import CookieConsent from "@/components/ui/CookieConsent";
import { ShieldCheck } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

const queryClient = new QueryClient();

// Criando Páginas
function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <GalleryGrid />
      <VisitSection />
    </>
  );
}

function Agendar() {
  return (
    <div className="p-8 text-center min-h-[50vh] flex items-center justify-center">
      <h2 className="text-3xl font-heading text-primary">Sistema de Agendamento em Construção</h2>
    </div>
  );
}

function MeusAgendamentos() {
  return (
    <div className="p-8 text-center min-h-[50vh] flex items-center justify-center">
      <h2 className="text-3xl font-bold mb-4">LGPD Consentimento Necessário</h2>
      <Link to="/privacidade" className="text-primary hover:underline mb-6 block">Leia nossa política</Link>
      <p className="text-muted-foreground mb-8">Aceite cookies essenciais para continuar.</p>
    </div>
  );
}

function App() {
  const [consent, setConsent] = useState(null);

  const handleConsent = (preferences) => {
    setConsent(preferences);
    // Bloqueia localStorage/analytics sem consent
    if (!preferences.necessary) {
      localStorage.clear();
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            consent ? <AppLayout /> : (
              <div className="min-h-screen flex items-center justify-center p-8">
                <GlassCard className="p-12 rounded-3xl text-center max-w-md mx-4">
                  <ShieldCheck className="w-20 h-20 text-primary mx-auto mb-8" />
                  <h2 className="text-3xl font-bold mb-4">LGPD Consentimento Necessário</h2>
                  <Link to="/privacidade" className="text-primary hover:underline mb-6 block">Leia nossa política</Link>
                  <p className="text-muted-foreground mb-8">Aceite cookies essenciais para continuar.</p>
                </GlassCard>
              </div>
            )
          }>
            <Route index element={<Home />} />
            <Route path="servicos" element={<Servicos />} />
            <Route path="agendar" element={<Agendar />} />
            <Route path="meus-agendamentos" element={<MeusAgendamentos />} />
          </Route>
          <Route path="privacidade" element={<Privacidade />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
      <CookieConsent onConsent={handleConsent} />
    </QueryClientProvider>
  );
}

export default App;

