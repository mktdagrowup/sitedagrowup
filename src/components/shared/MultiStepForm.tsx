import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, ArrowLeft, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { trackVisita } from '@/lib/whatsapp';

interface FormData {
  name: string;
  email: string;
  whatsapp: string;
  childAge: string;
  preferredTime: string;
}

interface MultiStepFormProps {
  onSubmit?: (data: FormData) => void;
}

const getChildAgeLabel = (value: string): string => {
  const options: Record<string, string> = {
    'bercario': 'Berçário · Baby 2 (1 ano e 3 meses a 2 anos)',
    'infantil-1': 'Infantil 1 (2-3 anos)',
    'infantil-2': 'Infantil 2 (3-4 anos)',
    'infantil-3': 'Infantil 3 (4-5 anos)',
    'infantil-4': 'Infantil 4 (5-6 anos)',
    '1-ano': '1º Ano (6-7 anos)',
    '2-ano': '2º Ano (7-8 anos)',
    '3-ano': '3º Ano (8-9 anos)',
    '4-ano': '4º Ano (9-10 anos)',
    '5-ano': '5º Ano (10-11 anos)',
  };
  return options[value] || value;
};

const getPreferredTimeLabel = (value: string): string => {
  const options: Record<string, string> = {
    'manha': 'Manhã (7h às 12h30)',
    'tarde': 'Tarde (13h às 18h)',
    'semi-integral': 'Semi-integral (7h às 15h30)',
    'integral': 'Integral (7h às 19h)',
  };
  return options[value] || value;
};

export function MultiStepForm({ onSubmit }: MultiStepFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    whatsapp: '',
    childAge: '',
    preferredTime: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateStep1 = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp é obrigatório';
    } else if (!/^\d{10,11}$/.test(formData.whatsapp.replace(/\D/g, ''))) {
      newErrors.whatsapp = 'Confira seu WhatsApp (DDD + número)';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.childAge) {
      newErrors.childAge = 'Selecione a idade/série';
    }
    if (!formData.preferredTime) {
      newErrors.preferredTime = 'Selecione um horário';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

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

        trackVisita(formData.childAge);
        setIsSuccess(true);
        onSubmit?.(formData);
      } catch (error) {
        console.error('Erro ao enviar:', error);
        toast({
          title: 'Erro ao enviar',
          description: 'Ocorreu um problema ao enviar sua solicitação. Tente novamente.',
          variant: 'destructive',
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const whatsappUrl = `https://wa.me/5511978663957?text=${encodeURIComponent('Olá! Acabei de solicitar uma visita pelo site. Gostaria de confirmar o agendamento!')}`;

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border bg-card p-6 md:p-8 text-center shadow-card"
      >
        <div className="mx-auto flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-success/10">
          <Check className="h-7 w-7 md:h-8 md:w-8 text-success" />
        </div>
        <h3 className="mt-5 md:mt-6 font-display text-xl md:text-2xl font-bold">
          Solicitação Enviada!
        </h3>
        <p className="mt-2 text-sm md:text-base text-muted-foreground">
          Recebemos seu contato. Vamos falar com você em breve pelo WhatsApp.
        </p>
        {/* WhatsApp CTA after success */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 mt-6 w-full px-6 py-3 text-base font-semibold rounded-full border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all active:scale-98"
        >
          💬 Falar no WhatsApp agora
        </a>
      </motion.div>
    );
  }

  return (
    <div className="rounded-3xl border bg-card p-5 md:p-8 shadow-card">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">Etapa {step} de 2</span>
          <span className="text-sm font-medium text-primary">{step === 1 ? 'Seus dados' : 'Sobre a criança'}</span>
        </div>
        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-support-sky rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: step === 1 ? '50%' : '100%' }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div>
              <Label htmlFor="name" className="text-foreground font-medium">Seu nome completo</Label>
              <Input
                id="name"
                placeholder="Como podemos te chamar?"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`mt-2 rounded-xl h-14 text-base ${errors.name ? 'border-destructive' : ''}`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email" className="text-foreground font-medium">Seu e-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`mt-2 rounded-xl h-14 text-base ${errors.email ? 'border-destructive' : ''}`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div>
              <Label htmlFor="whatsapp" className="text-foreground font-medium">WhatsApp</Label>
              <Input
                id="whatsapp"
                placeholder="(11) 99999-9999"
                value={formData.whatsapp}
                onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                className={`mt-2 rounded-xl h-14 text-base ${errors.whatsapp ? 'border-destructive' : ''}`}
              />
              {errors.whatsapp && (
                <p className="mt-1 text-sm text-destructive">{errors.whatsapp}</p>
              )}
            </div>

            <Button onClick={handleNext} className="btn-cta-primary w-full h-14 text-base">
              Continuar
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <Label htmlFor="childAge" className="text-foreground font-medium">Idade/Série da criança</Label>
              <select
                id="childAge"
                value={formData.childAge}
                onChange={(e) => handleInputChange('childAge', e.target.value)}
                className={`mt-2 flex h-14 w-full rounded-xl border bg-background px-4 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  errors.childAge ? 'border-destructive' : 'border-input'
                }`}
              >
                <option value="">Selecione...</option>
                <option value="bercario">Berçário · Baby 2 (1 ano e 3 meses a 2 anos)</option>
                <option value="infantil-1">Infantil 1 (2-3 anos)</option>
                <option value="infantil-2">Infantil 2 (3-4 anos)</option>
                <option value="infantil-3">Infantil 3 (4-5 anos)</option>
                <option value="infantil-4">Infantil 4 (5-6 anos)</option>
                <option value="1-ano">1º Ano (6-7 anos)</option>
                <option value="2-ano">2º Ano (7-8 anos)</option>
                <option value="3-ano">3º Ano (8-9 anos)</option>
                <option value="4-ano">4º Ano (9-10 anos)</option>
                <option value="5-ano">5º Ano (10-11 anos)</option>
              </select>
              {errors.childAge && (
                <p className="mt-1 text-sm text-destructive">{errors.childAge}</p>
              )}
            </div>

            <div>
              <Label htmlFor="preferredTime" className="text-foreground font-medium">Melhor horário para visita</Label>
              <select
                id="preferredTime"
                value={formData.preferredTime}
                onChange={(e) => handleInputChange('preferredTime', e.target.value)}
                className={`mt-2 flex h-14 w-full rounded-xl border bg-background px-4 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  errors.preferredTime ? 'border-destructive' : 'border-input'
                }`}
              >
                <option value="">Selecione...</option>
                <option value="manha">Manhã (7h às 12h30)</option>
                <option value="tarde">Tarde (13h às 18h)</option>
                <option value="semi-integral">Semi-integral (7h às 15h30)</option>
                <option value="integral">Integral (7h às 19h)</option>
              </select>
              {errors.preferredTime && (
                <p className="mt-1 text-sm text-destructive">{errors.preferredTime}</p>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1 rounded-full h-14"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-cta-primary flex-1 h-14"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    Agendar Visita
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
