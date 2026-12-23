import { useState } from 'react';
import { Calendar, CheckCircle, Loader2, MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScheduleModal } from '@/contexts/ScheduleModalContext';
import { supabase } from '@/integrations/supabase/client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { trackVisita } from '@/lib/whatsapp';

interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  childAge: string;
  preferredPeriod: string;
}

const initialFormData: LeadFormData = {
  name: '',
  phone: '',
  email: '',
  childAge: '',
  preferredPeriod: '',
};

const childAgeOptions = [
  { value: 'bercario', label: 'Berçário · Baby 2 (1 ano e 3 meses a 2 anos)' },
  { value: 'infantil', label: 'Infantil 1-4 (2-5 anos)' },
  { value: 'fundamental', label: 'Fundamental 1º-5º ano (6-10 anos)' },
];

const periodOptions = [
  { value: 'manha', label: 'Manhã (7h às 12h30)' },
  { value: 'tarde', label: 'Tarde (13h às 18h)' },
  { value: 'semi-integral', label: 'Semi-integral (7h às 15h30)' },
  { value: 'integral', label: 'Integral (7h às 19h)' },
];

const whatsappNumber = '5511978663957';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ScheduleVisitModal() {
  const { isOpen, closeModal } = useScheduleModal();
  const { toast } = useToast();
  const [formData, setFormData] = useState<LeadFormData>(initialFormData);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Partial<LeadFormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<LeadFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Nome deve ter pelo menos 3 caracteres';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefone é obrigatório';
    } else if (!/^\d{10,11}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Telefone inválido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.childAge) {
      newErrors.childAge = 'Selecione a idade';
    }

    if (!formData.preferredPeriod) {
      newErrors.preferredPeriod = 'Selecione o período';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatPhoneForDisplay = (phone: string): string => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 11) return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    setFormData({ ...formData, phone: digits });
    if (errors.phone) setErrors({ ...errors, phone: undefined });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setStatus('submitting');

    try {
      const { error } = await supabase.functions.invoke('send-lead-emails', {
        body: {
          name: formData.name.trim(),
          phone: formData.phone.replace(/\D/g, ''),
          email: formData.email.trim().toLowerCase(),
          childAge: childAgeOptions.find(opt => opt.value === formData.childAge)?.label || formData.childAge,
          preferredPeriod: periodOptions.find(opt => opt.value === formData.preferredPeriod)?.label || formData.preferredPeriod,
        },
      });

      if (error) throw error;

      trackVisita(formData.childAge);
      setStatus('success');
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      toast({
        title: 'Erro ao enviar',
        description: 'Tente novamente ou entre em contato via WhatsApp.',
        variant: 'destructive',
      });
    }
  };

  const handleClose = () => {
    closeModal();
    // Reset form after animation completes
    setTimeout(() => {
      setFormData(initialFormData);
      setStatus('idle');
      setErrors({});
    }, 200);
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Olá! Meu nome é ${formData.name}. Acabei de solicitar uma visita pelo site e gostaria de mais informações.`
  )}`;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="w-[calc(100%-1.25rem)] max-h-[90dvh] overflow-y-auto p-0 gap-0 sm:w-full sm:max-w-[425px]">
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Solicitação Enviada!</h3>
              <p className="text-muted-foreground mb-6">
                Recebemos seu interesse em conhecer a Grow Up. Nossa equipe entrará em contato em breve pelo WhatsApp.
              </p>
              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full h-12 bg-[#25D366] hover:bg-[#20bd5a] text-white">
                    <MessageCircle className="h-5 w-5" />
                    Falar no WhatsApp
                  </Button>
                </a>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleClose}
                >
                  Fechar
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader className="p-6 pb-4 bg-gradient-to-br from-primary/5 to-primary/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <DialogTitle className="text-lg">Agende sua visita gratuita</DialogTitle>
                    <p className="text-sm text-muted-foreground">Preencha os dados abaixo</p>
                  </div>
                </div>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="p-6 pt-4 space-y-4">
                {/* Nome */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Digite seu nome"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    className={errors.name ? 'border-destructive' : ''}
                    maxLength={100}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name}</p>
                  )}
                </div>

                {/* Telefone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone/WhatsApp *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    value={formatPhoneForDisplay(formData.phone)}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    className={errors.phone ? 'border-destructive' : ''}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone}</p>
                  )}
                </div>

                {/* E-mail */}
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    className={errors.email ? 'border-destructive' : ''}
                    maxLength={255}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                {/* Idade da criança */}
                <div className="space-y-2">
                  <Label>Idade da criança *</Label>
                  <Select
                    value={formData.childAge}
                    onValueChange={(value) => {
                      setFormData({ ...formData, childAge: value });
                      if (errors.childAge) setErrors({ ...errors, childAge: undefined });
                    }}
                  >
                    <SelectTrigger className={errors.childAge ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Selecione a faixa etária" />
                    </SelectTrigger>
                    <SelectContent>
                      {childAgeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.childAge && (
                    <p className="text-sm text-destructive">{errors.childAge}</p>
                  )}
                </div>

                {/* Período de interesse */}
                <div className="space-y-2">
                  <Label>Período de interesse *</Label>
                  <Select
                    value={formData.preferredPeriod}
                    onValueChange={(value) => {
                      setFormData({ ...formData, preferredPeriod: value });
                      if (errors.preferredPeriod) setErrors({ ...errors, preferredPeriod: undefined });
                    }}
                  >
                    <SelectTrigger className={errors.preferredPeriod ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Selecione o período" />
                    </SelectTrigger>
                    <SelectContent>
                      {periodOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.preferredPeriod && (
                    <p className="text-sm text-destructive">{errors.preferredPeriod}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="btn-cta-primary w-full h-12 mt-6"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    'Enviar Solicitação'
                  )}
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
