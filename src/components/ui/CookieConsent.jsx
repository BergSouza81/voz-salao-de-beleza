import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Info, X } from 'lucide-react';

const CookieConsent = ({ onConsent }) => {
  const [visible, setVisible] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    try {
      const consent = localStorage.getItem('lgpd-consent');
      if (consent) {
        const parsed = JSON.parse(consent);
        setPreferences(parsed);
        onConsent(parsed);
        return;
      }
    } catch (e) {
      localStorage.removeItem('lgpd-consent');
    }
    setVisible(true);
  }, []); // Remove dependency para evitar loop ESLint

  const handleAcceptAll = () => {
    const fullConsent = { necessary: true, analytics: true, marketing: true };
    localStorage.setItem('lgpd-consent', JSON.stringify(fullConsent));
    setPreferences(fullConsent);
    onConsent(fullConsent);
    setVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('lgpd-consent', JSON.stringify(preferences));
    onConsent(preferences);
    setVisible(false);
  };

  const togglePreference = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-gradient-to-r from-primary/95 to-secondary/95 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6 z-50 animate-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-start gap-3 mb-4">
        <Shield className="w-6 h-6 mt-0.5 text-primary-foreground flex-shrink-0" />
        <div>
          <h3 className="font-heading text-lg font-bold text-foreground mb-1">Política de Cookies e LGPD</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Usamos cookies essenciais para o funcionamento. Aceite para funcionalidades completas.
          </p>
        </div>
        <Button variant="ghost" size="sm" className="ml-auto h-8 w-8 p-0 hover:bg-white/20" onClick={() => setVisible(false)}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
          <div className="w-2 h-2 bg-primary rounded-full" />
          <label className="text-xs font-medium text-foreground cursor-default">Essenciais (Sempre ativo)</label>
        </div>
        <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-400 rounded-full" />
            <label className="text-xs font-medium text-foreground">Analytics</label>
          </div>
          <input
            type="checkbox"
            checked={preferences.analytics}
            onChange={() => togglePreference('analytics')}
            className="w-5 h-5 rounded accent-primary"
          />
        </div>
        <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <label className="text-xs font-medium text-foreground">Marketing</label>
          </div>
          <input
            type="checkbox"
            checked={preferences.marketing}
            onChange={() => togglePreference('marketing')}
            className="w-5 h-5 rounded accent-primary"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-white/10">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 border-white/30 bg-white/10 hover:bg-white/20"
          onClick={handleSavePreferences}
        >
          <Info className="w-4 h-4 mr-2" />
          Preferências
        </Button>
        <Button 
          size="sm" 
          className="flex-1 font-medium"
          onClick={handleAcceptAll}
        >
          Aceitar Tudo
        </Button>
      </div>

      <p className="text-xs text-muted-foreground mt-3 text-center">
        <a href="/privacidade" className="underline hover:no-underline">Saiba mais na Política de Privacidade</a>
      </p>
    </div>
  );
};

export default CookieConsent;

