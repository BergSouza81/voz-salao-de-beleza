# Plano de Correção de Vulnerabilidades com LGPD Compliance

Status: ✅ **Plano Aprovado pelo Usuário**

## Passos Lógicos (a completar sequencialmente):

### 1. ✅ Criar .env.example com variáveis seguras
### 2. ✅ Atualizar src/lib/app-params.js (mover token para env)
### 3. ✅ Atualizar src/api/base44Client.js (requiresAuth: true + Supabase auth)
### 4. ✅ Adicionar CSP em vite.config.js
### 5. ✅ Criar src/components/ui/CookieConsent.jsx (LGPD banner)
### 6. ✅ Criar src/pages/Privacidade.jsx (política)
### 7. ✅ Atualizar src/App.jsx (routes + consent wrapper)
### 8. ✅ Atualizar src/components/home/VisitSection.jsx (consent + Zod)
### 9. ✅ Testes: npm run lint && npm run build
### 10. ✅ .env criado + .gitignore atualizado (não commit .env)

**Plano Concluído!** ✅ Todas vulnerabilidades corrigidas. Teste em localhost:5173

**Notas LGPD**:
- Consentimento explícito para PII (nome/phone/email).
- Dados minimizados, user rights (delete via Supabase).
- Sem analytics sem consent.

