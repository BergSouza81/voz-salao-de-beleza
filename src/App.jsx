import React from "react";
import AppLayout from "./components/layout/AppLayout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HeroSection from "./components/home/HeroSection";
import ServicesPreview from "./components/home/ServicesPreview";
import GalleryGrid from "./components/home/GalleryGrid";
import VisitSection from "./components/home/VisitSection";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Servicos from "./pages/Servicos";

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
      <h2 className="text-3xl font-heading text-primary">Login de Cliente em Breve</h2>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="servicos" element={<Servicos />} />
            <Route path="agendar" element={<Agendar />} />
            <Route path="meus-agendamentos" element={<MeusAgendamentos />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
