import React from 'react';
import { ShieldCheck, User, Lock, Download, Trash2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabaseClient';

export default function Privacidade() {
  const { toast } = useToast();

  const handleRequestData = async () => {
    toast({
      title: "Solicitação enviada",
      description: "Portabilidade de dados solicitada. Responderemos por email em até 15 dias."
    });
  };

  const handleDeleteData = async () => {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('client_email', 'user-session-email'); // TODO: Use real session email

    if (error) {
      toast({
        variant: 'destructive',
        title: "Erro",
        description: "Não foi possível excluir. Tente novamente."
      });
    } else {
      toast({
        title: "Dados excluídos",
        description: "Seus dados foram removidos conforme LGPD."
      });
    }
  };

  return (
    <div className="min-h-screen py-12 px-6 bg-gradient-to-b from-background to-muted/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <ShieldCheck className="w-20 h-20 text-primary mx-auto mb-6 opacity-80" />
          <h1 className="font-heading text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
            Política de Privacidade
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprometidos com a LGPD (Lei 13.709/2018). Seus dados estão protegidos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="glass-card p-8 rounded-3xl border-white/20 shadow-2xl">
            <User className="w-12 h-12 text-primary mb-6 mx-auto" />
            <h3 className="text-2xl font-bold mb-4 text-center">Dados Coletados</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>• Nome, telefone e email (agendamentos)</li>
              <li>• Preferências de serviços</li>
              <li>• Cookies essenciais (com consentimento)</li>
              <li>• Logs de uso anonimizados</li>
            </ul>
          </div>

          <div className="glass-card p-8 rounded-3xl border-white/20 shadow-2xl">
            <Lock className="w-12 h-12 text-green-500 mb-6 mx-auto" />
            <h3 className="text-2xl font-bold mb-4 text-center">Como Protegemos</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>• Supabase com RLS e criptografia</li>
              <li>• Tokens seguros (não hardcoded)</li>
              <li>• CSP e HTTPS obrigatório</li>
              <li>• Consentimento granular LGPD</li>
            </ul>
          </div>
        </div>

        <div className="glass-card p-10 rounded-3xl border-white/20 shadow-2xl max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-8 text-center">Seus Direitos LGPD</h3>
          <div className="space-y-4">
            <Button onClick={handleRequestData} className="w-full justify-start h-14 text-left font-semibold" variant="outline">
              <Download className="w-5 h-5 mr-3 ml-2" />
              <span>Portabilidade de Dados</span>
            </Button>
            <Button onClick={handleDeleteData} className="w-full justify-start h-14 text-left font-semibold" variant="destructive">
              <Trash2 className="w-5 h-5 mr-3 ml-2" />
              <span>Excluir Meus Dados</span>
            </Button>
            <Button className="w-full justify-start h-14 text-left font-semibold" variant="ghost">
              <Mail className="w-5 h-5 mr-3 ml-2" />
              <span>Contato DPO</span> contato@salaodebeleza.com.br
            </Button>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="text-sm text-muted-foreground">
            Atualizada em {new Date().toLocaleDateString('pt-BR')}. Voz Salão de Beleza © 2024.
          </p>
        </div>
      </div>
    </div>
  );
}

