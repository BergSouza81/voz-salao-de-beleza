import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Home, Scissors, CalendarDays, User, Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingWhatsApp from "./FloatingWhatsApp";

const navItems = [
  { path: "/", label: "Início", icon: Home },
  { path: "/servicos", label: "Serviços", icon: Scissors },
  { path: "/agendar", label: "Agendar", icon: CalendarDays },
  { path: "/meus-agendamentos", label: "Meus Horários", icon: User },
];

export default function AppLayout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="font-script text-2xl text-primary font-bold">Voz</span>
            <span className="hidden sm:inline text-xs text-muted-foreground font-body tracking-widest uppercase">Salão de Beleza</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                    ${active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }
                  `}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-full hover:bg-secondary transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="p-4 space-y-1">
                {navItems.map((item) => {
                  const active = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                        ${active
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-secondary"
                        }
                      `}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 text-center bg-rose-50/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 px-4">
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-primary transition-colors text-muted-foreground">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-primary transition-colors text-muted-foreground">
              Facebook
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-primary transition-colors text-muted-foreground">
              X (Twitter)
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            © {new Date().getFullYear()} Voz Salão de Beleza. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* Flutuantes */}
      <FloatingWhatsApp />
    </div>
  );
}
