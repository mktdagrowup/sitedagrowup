import { useState } from 'react';
import { ArrowLeft, Briefcase, GraduationCap, MessageCircle, School } from 'lucide-react';
import { useWhatsAppMenu } from '@/contexts/WhatsAppMenuContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { fraseDaPagina } from '@/lib/origem';
import { IDADE_MINIMA, WHATSAPP_SECRETARIA, etapaCurta, etapaPorIdade, idadeOptions, openWhatsApp, trackWhatsApp } from '@/lib/whatsapp';

type Step = 'menu' | 'matricula';

const mensagens = {
  secretaria: 'Olá! Vim pelo site e preciso falar com a secretaria da Grow Up - Bilingual School.',
  curriculos: 'Olá! Vim pelo site e gostaria de enviar meu currículo para a Grow Up - Bilingual School.',
};

export function WhatsAppMenu() {
  const { isOpen, closeMenu } = useWhatsAppMenu();
  const [step, setStep] = useState<Step>('menu');
  const [responsavel, setResponsavel] = useState('');
  const [crianca, setCrianca] = useState('');
  const [idade, setIdade] = useState('');
  const [errors, setErrors] = useState<{ responsavel?: string; idade?: string }>({});

  const handleClose = () => {
    closeMenu();
    setTimeout(() => {
      setStep('menu');
      setErrors({});
    }, 200);
  };

  const handleSimples = (assunto: 'secretaria' | 'curriculos') => {
    trackWhatsApp(assunto);
    openWhatsApp(mensagens[assunto], WHATSAPP_SECRETARIA);
    handleClose();
  };

  const handleMatricula = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (responsavel.trim().length < 2) nextErrors.responsavel = 'Digite seu nome';
    if (!idade) nextErrors.idade = 'Selecione a idade da criança';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const opcao = idadeOptions.find((o) => o.value === idade)!;
    const etapa = etapaPorIdade(opcao.anos);
    const nomeCrianca = crianca.trim();
    const sobreCrianca = nomeCrianca ? `para ${nomeCrianca}, ${opcao.texto}` : `para meu filho(a) ${opcao.texto}`;

    if (opcao.abaixoDaIdade) {
      // Ainda não há turma para essa idade: abre a conversa, mas não conta como conversão de matrícula.
      trackWhatsApp('matricula', { etapa: 'abaixo_da_idade', idade_crianca: 0 });
      openWhatsApp(
        `Olá! Sou ${responsavel.trim()} e quero informações sobre o Baby 2 (a partir de ${IDADE_MINIMA}) ${sobreCrianca}. ${fraseDaPagina()}`
      );
    } else {
      trackWhatsApp('matricula', { etapa, idade_crianca: opcao.anos });
      openWhatsApp(
        `Olá! Sou ${responsavel.trim()} e quero informações sobre matrícula ${sobreCrianca} (${etapaCurta[etapa]}). ${fraseDaPagina()}`
      );
    }
    setResponsavel('');
    setCrianca('');
    setIdade('');
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="w-[calc(100%-1.25rem)] max-h-[90dvh] overflow-y-auto p-0 gap-0 sm:w-full sm:max-w-[400px]">
        <DialogHeader className="p-6 pb-4 bg-gradient-to-br from-[#25D366]/5 to-[#25D366]/15 text-left">
          <div className="flex items-center gap-3">
            {step === 'matricula' ? (
              <button
                type="button"
                onClick={() => setStep('menu')}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15"
                aria-label="Voltar"
              >
                <ArrowLeft className="h-5 w-5 text-[#128C4A]" />
              </button>
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15">
                <MessageCircle className="h-5 w-5 text-[#128C4A]" />
              </div>
            )}
            <div>
              <DialogTitle className="text-lg">
                {step === 'menu' ? 'Como podemos ajudar?' : 'Matrículas 2027'}
              </DialogTitle>
              <DialogDescription>
                {step === 'menu' ? 'Escolha o assunto para falar no WhatsApp' : 'Conte um pouco antes de abrir a conversa'}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {step === 'menu' ? (
          <div className="p-4 space-y-2">
            <OptionButton icon={GraduationCap} label="Matrículas" hint="Vagas, valores e visitas" onClick={() => setStep('matricula')} />
            <OptionButton icon={School} label="Secretaria" hint="Para quem já é aluno" onClick={() => handleSimples('secretaria')} />
            <OptionButton icon={Briefcase} label="Currículos" hint="Trabalhe na Grow Up" onClick={() => handleSimples('curriculos')} />
          </div>
        ) : (
          <form onSubmit={handleMatricula} className="p-6 pt-4 space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="wa-responsavel">Seu nome *</Label>
              <Input
                id="wa-responsavel"
                value={responsavel}
                onChange={(e) => {
                  setResponsavel(e.target.value);
                  if (errors.responsavel) setErrors({ ...errors, responsavel: undefined });
                }}
                placeholder="Nome do responsável"
                maxLength={80}
                autoComplete="name"
                className={errors.responsavel ? 'border-destructive' : ''}
              />
              {errors.responsavel && <p className="text-sm text-destructive">{errors.responsavel}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="wa-crianca">Nome da criança (opcional)</Label>
              <Input
                id="wa-crianca"
                value={crianca}
                onChange={(e) => setCrianca(e.target.value)}
                placeholder="Primeiro nome"
                maxLength={40}
              />
            </div>

            <div className="space-y-2">
              <Label>Idade da criança *</Label>
              <Select
                value={idade}
                onValueChange={(value) => {
                  setIdade(value);
                  if (errors.idade) setErrors({ ...errors, idade: undefined });
                }}
              >
                <SelectTrigger className={errors.idade ? 'border-destructive' : ''} aria-label="Idade da criança">
                  <SelectValue placeholder="Selecione a idade" />
                </SelectTrigger>
                <SelectContent>
                  {idadeOptions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.idade && <p className="text-sm text-destructive">{errors.idade}</p>}
              {idadeOptions.find((o) => o.value === idade)?.abaixoDaIdade && (
                <p className="rounded-md bg-[#FFF4CC] px-3 py-2 text-sm text-[#6B4E00]">
                  Nossa turma mais nova é o <strong>Baby 2</strong>, a partir de {IDADE_MINIMA}. Você pode
                  falar com a gente mesmo assim para planejar a vaga.
                </p>
              )}
            </div>

            <Button type="submit" className="w-full h-12 mt-2 bg-[#25D366] hover:bg-[#20bd5a] text-white">
              <MessageCircle className="h-5 w-5" />
              Abrir conversa no WhatsApp
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Seus dados vão na mensagem do WhatsApp. Se você aceitar os cookies, medimos só a etapa e a idade, sem o nome.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function OptionButton({
  icon: Icon,
  label,
  hint,
  onClick,
}: {
  icon: typeof MessageCircle;
  label: string;
  hint: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-secondary"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/10">
        <Icon className="h-5 w-5 text-[#25D366]" />
      </div>
      <div>
        <span className="block text-sm font-medium text-foreground">{label}</span>
        <span className="block text-xs text-muted-foreground">{hint}</span>
      </div>
    </button>
  );
}
