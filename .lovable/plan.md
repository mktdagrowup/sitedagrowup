
# Plano: Corrigir Sistema de Envio de Emails

## Problemas Identificados

| Problema | Arquivo | Impacto |
|----------|---------|---------|
| Remetente usando domínio de teste | `send-lead-emails/index.ts` | Emails podem ir para spam ou serem rejeitados |
| MultiStepForm não envia emails | `MultiStepForm.tsx` | Leads do formulário da página de Contato não chegam |
| MultiStepForm não coleta email | `MultiStepForm.tsx` | Impossível enviar confirmação ao lead |

---

## Alterações Necessárias

### 1. Atualizar Edge Function - Remetente Verificado

**Arquivo:** `supabase/functions/send-lead-emails/index.ts`

Trocar o remetente de `onboarding@resend.dev` para o domínio verificado:

**Linha 54 (email para lead):**
```typescript
// Antes
from: "Grow Up Escola <onboarding@resend.dev>",

// Depois  
from: "Grow Up Escola <naoresponda@growupescola.com.br>",
```

**Linha 112 (email para equipe comercial):**
```typescript
// Antes
from: "Site Grow Up <onboarding@resend.dev>",

// Depois
from: "Site Grow Up <site@growupescola.com.br>",
```

---

### 2. Adicionar Campo de Email ao MultiStepForm

**Arquivo:** `src/components/shared/MultiStepForm.tsx`

Adicionar campo `email` à interface e ao formulário:

```typescript
interface FormData {
  name: string;
  email: string;      // NOVO
  whatsapp: string;
  childAge: string;
  preferredTime: string;
}
```

Adicionar validação de email no `validateStep1`:
```typescript
if (!formData.email.trim()) {
  newErrors.email = 'E-mail é obrigatório';
} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  newErrors.email = 'E-mail inválido';
}
```

Adicionar input de email após o campo de nome.

---

### 3. Integrar MultiStepForm com Edge Function

**Arquivo:** `src/components/shared/MultiStepForm.tsx`

Substituir o `setTimeout` fake pelo envio real:

```typescript
import { supabase } from '@/integrations/supabase/client';

const handleSubmit = async () => {
  if (validateStep2()) {
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke('send-lead-emails', {
        body: {
          name: formData.name.trim(),
          phone: formData.whatsapp.replace(/\D/g, ''),
          email: formData.email.trim().toLowerCase(),
          childAge: getChildAgeLabel(formData.childAge),
          preferredPeriod: getPreferredTimeLabel(formData.preferredTime),
        },
      });

      if (error) throw error;
      
      setIsSuccess(true);
      onSubmit?.(formData);
    } catch (error) {
      console.error('Erro ao enviar:', error);
      // Mostrar toast de erro
    } finally {
      setIsSubmitting(false);
    }
  }
};
```

Adicionar funções helper para converter valores para labels legíveis:
```typescript
const getChildAgeLabel = (value: string) => {
  const options: Record<string, string> = {
    'bercario': 'Berçário (0-2 anos)',
    'infantil-1': 'Infantil 1 (2-3 anos)',
    // ... etc
  };
  return options[value] || value;
};
```

---

## Resumo das Alterações

| Arquivo | Alteração |
|---------|-----------|
| `supabase/functions/send-lead-emails/index.ts` | Atualizar remetente para domínio verificado |
| `src/components/shared/MultiStepForm.tsx` | Adicionar campo email + integrar com edge function |

---

## Resultado Esperado

Após as alterações:

1. **Formulário Modal (ScheduleVisitModal)** - Continuará funcionando, mas agora com remetente do domínio verificado
2. **Formulário da Página de Contato (MultiStepForm)** - Passará a enviar emails reais para:
   - Lead (confirmação com resumo da solicitação)
   - Equipe comercial em `contato@growupescola.com.br` (notificação de novo lead)

3. Ambos os emails terão remetente `@growupescola.com.br`, melhorando a entregabilidade e profissionalismo
