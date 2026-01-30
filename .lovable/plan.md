
# Plano: Popup Agendar Visita + Integracao Resend

## Visao Geral

Transformar o botao "Agendar Visita" em um popup flutuante com formulario simplificado, integrado ao Resend para enviar e-mails de confirmacao para o lead e notificacao para o comercial da escola.

---

## O Que Sera Criado

### 1. Modal/Dialog de Agendamento
- Popup flutuante elegante com o formulario
- Abre ao clicar em "Agendar Visita" (Header, BottomActionBar, Drawer)
- Animacao suave de entrada/saida
- Campos simplificados (formulario unico, sem steps)

### 2. Edge Function para Envio de E-mails
- Funcao `send-lead-emails` no Supabase
- Envia 2 e-mails via Resend:
  - **Para o Lead**: Confirmacao de que recebemos a solicitacao
  - **Para o Comercial**: Notificacao com dados do lead

### 3. Contexto Global do Modal
- React Context para controlar abertura/fechamento do modal de qualquer lugar do site

---

## Campos do Formulario

| Campo | Tipo | Obrigatorio |
|-------|------|-------------|
| Nome completo | text | Sim |
| Telefone/WhatsApp | tel | Sim |
| E-mail | email | Sim |
| Idade da crianca | select | Sim |
| Periodo de interesse | select | Sim |

Opcoes de Idade:
- Bercario (0-2 anos)
- Infantil 1-4 (2-5 anos)
- Fundamental 1o-5o ano (6-10 anos)

Opcoes de Periodo:
- Manha (8h - 12h)
- Tarde (14h - 17h)
- Integral (7h - 19h)

---

## Fluxo de Funcionamento

```text
Usuario clica "Agendar Visita"
          │
          ▼
    ┌─────────────────┐
    │  Modal abre     │
    │  com formulario │
    └────────┬────────┘
             │
             ▼
    Usuario preenche dados
             │
             ▼
    Clica "Enviar Solicitacao"
             │
             ▼
    ┌─────────────────────────────┐
    │  Edge Function chamada     │
    │  (send-lead-emails)        │
    └────────────┬────────────────┘
                 │
         ┌───────┴───────┐
         ▼               ▼
    ┌─────────┐    ┌──────────────┐
    │ E-mail  │    │ E-mail para  │
    │ ao Lead │    │ Comercial    │
    └─────────┘    └──────────────┘
         │               │
         └───────┬───────┘
                 ▼
    ┌─────────────────────────────┐
    │ Modal mostra SUCESSO        │
    │ + Botao "Falar no WhatsApp" │
    └─────────────────────────────┘
```

---

## Arquivos a Criar

| Arquivo | Descricao |
|---------|-----------|
| `src/components/shared/ScheduleVisitModal.tsx` | Componente do Modal com formulario |
| `src/contexts/ScheduleModalContext.tsx` | Context para controle global do modal |
| `supabase/functions/send-lead-emails/index.ts` | Edge function para envio de e-mails |
| `supabase/config.toml` | Configuracao da edge function |

---

## Arquivos a Modificar

| Arquivo | Alteracoes |
|---------|------------|
| `src/App.tsx` | Adicionar Provider do Context + Modal global |
| `src/components/layout/Header.tsx` | Botao abre modal (nao navega para /contato) |
| `src/components/shared/BottomActionBar.tsx` | Botao abre modal |

---

## Detalhes Tecnicos

### 1. ScheduleVisitModal.tsx

```typescript
// Props e estado
interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  childAge: string;
  preferredPeriod: string;
}

// Usa Dialog do Radix UI (ja instalado)
// Validacao com estados locais
// Chamada a edge function via fetch
// Estados: formulario | enviando | sucesso | erro
```

### 2. ScheduleModalContext.tsx

```typescript
interface ScheduleModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

// Provider envolve toda a App
// Hook useScheduleModal() para usar em qualquer componente
```

### 3. Edge Function send-lead-emails

```typescript
// Recebe: { name, phone, email, childAge, preferredPeriod }
// Usa Resend SDK
// Envia 2 e-mails paralelos:

// 1. E-mail para o Lead
{
  from: "Grow Up Escola <noreply@growupescola.com.br>",
  to: [email],
  subject: "Recebemos sua solicitacao de visita!",
  html: `
    <h1>Ola, ${name}!</h1>
    <p>Recebemos seu interesse em conhecer a Grow Up.</p>
    <p>Nossa equipe entrara em contato em breve pelo WhatsApp.</p>
    ...
  `
}

// 2. E-mail para o Comercial
{
  from: "Site Grow Up <noreply@growupescola.com.br>",
  to: ["contato@growupescola.com.br"],
  subject: "🎯 Novo Lead - Agendar Visita",
  html: `
    <h1>Novo interesse em visita!</h1>
    <p><strong>Nome:</strong> ${name}</p>
    <p><strong>Telefone:</strong> ${phone}</p>
    <p><strong>E-mail:</strong> ${email}</p>
    <p><strong>Idade da crianca:</strong> ${childAge}</p>
    <p><strong>Periodo:</strong> ${preferredPeriod}</p>
    <p><a href="https://wa.me/55${phone}">Entrar em contato via WhatsApp</a></p>
  `
}
```

---

## Configuracao Necessaria

### RESEND_API_KEY

1. Voce precisara criar uma conta no Resend (https://resend.com)
2. Criar uma API Key em https://resend.com/api-keys
3. Validar o dominio growupescola.com.br em https://resend.com/domains
4. Adicionar a secret `RESEND_API_KEY` no projeto

**Importante**: Enquanto o dominio nao estiver validado, os e-mails so podem ser enviados de `onboarding@resend.dev` para enderecos de teste.

---

## Design do Modal

```text
╭─────────────────────────────────────────────╮
│                      [X]                    │
│                                             │
│     📅  Agende sua visita gratuita         │
│     Preencha os dados abaixo               │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ Nome completo                       │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ Telefone/WhatsApp                   │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ E-mail                              │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ Idade da crianca       ▼            │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │ Periodo de interesse   ▼            │   │
│  └─────────────────────────────────────┘   │
│                                             │
│  ╭─────────────────────────────────────╮   │
│  │      🔴 Enviar Solicitacao          │   │
│  ╰─────────────────────────────────────╯   │
│                                             │
╰─────────────────────────────────────────────╯
```

---

## Criterios de Aceite

- [ ] Modal abre ao clicar "Agendar Visita" em qualquer lugar do site
- [ ] Formulario com 5 campos: nome, telefone, e-mail, idade, periodo
- [ ] Validacao de campos antes de enviar
- [ ] Loading state durante envio
- [ ] Mensagem de sucesso apos envio
- [ ] Botao "Falar no WhatsApp" apos sucesso
- [ ] E-mail de confirmacao enviado ao lead
- [ ] E-mail de notificacao enviado ao comercial
- [ ] Modal fecha ao clicar fora ou no X
- [ ] Animacoes suaves de entrada/saida
