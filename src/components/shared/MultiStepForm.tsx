import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, ArrowLeft, Check, Loader2 } from 'lucide-react';

interface FormData {
  name: string;
  whatsapp: string;
  childAge: string;
  preferredTime: string;
}

interface MultiStepFormProps {
  onSubmit?: (data: FormData) => void;
}

export function MultiStepForm({ onSubmit }: MultiStepFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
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
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp é obrigatório';
    } else if (!/^\d{10,11}$/.test(formData.whatsapp.replace(/\D/g, ''))) {
      newErrors.whatsapp = 'WhatsApp inválido';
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
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSuccess(true);
      onSubmit?.(formData);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border bg-card p-8 text-center shadow-lg"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
          <Check className="h-8 w-8 text-success" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold">
          Solicitação Enviada!
        </h3>
        <p className="mt-2 text-muted-foreground">
          Entraremos em contato em breve para agendar sua visita.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card p-8 shadow-lg">
      {/* Progress Indicator */}
      <div className="mb-8 flex items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
              step >= 1
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            1
          </div>
          <span className="text-sm font-medium">Seus dados</span>
        </div>
        <div className="h-px w-8 bg-border" />
        <div className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
              step >= 2
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            2
          </div>
          <span className="text-sm font-medium">Sobre a criança</span>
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
              <Label htmlFor="name">Seu nome completo</Label>
              <Input
                id="name"
                placeholder="Como podemos te chamar?"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            <div>
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input
                id="whatsapp"
                placeholder="(00) 00000-0000"
                value={formData.whatsapp}
                onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                className={errors.whatsapp ? 'border-destructive' : ''}
              />
              {errors.whatsapp && (
                <p className="mt-1 text-sm text-destructive">{errors.whatsapp}</p>
              )}
            </div>

            <Button onClick={handleNext} className="btn-cta-primary w-full">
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
              <Label htmlFor="childAge">Idade/Série da criança</Label>
              <select
                id="childAge"
                value={formData.childAge}
                onChange={(e) => handleInputChange('childAge', e.target.value)}
                className={`flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  errors.childAge ? 'border-destructive' : 'border-input'
                }`}
              >
                <option value="">Selecione...</option>
                <option value="bercario">Berçário (0-2 anos)</option>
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
              <Label htmlFor="preferredTime">Melhor horário para visita</Label>
              <select
                id="preferredTime"
                value={formData.preferredTime}
                onChange={(e) => handleInputChange('preferredTime', e.target.value)}
                className={`flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  errors.preferredTime ? 'border-destructive' : 'border-input'
                }`}
              >
                <option value="">Selecione...</option>
                <option value="manha">Manhã (8h - 12h)</option>
                <option value="tarde">Tarde (14h - 17h)</option>
                <option value="qualquer">Qualquer horário</option>
              </select>
              {errors.preferredTime && (
                <p className="mt-1 text-sm text-destructive">{errors.preferredTime}</p>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-cta-primary flex-1"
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
