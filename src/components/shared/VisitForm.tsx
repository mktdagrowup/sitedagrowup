import { useId, useState } from 'react';
import { CheckCircle, Loader2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  IDADE_MINIMA,
  Etapa,
  etapaNome,
  etapaPorValor,
  idadeOptions,
  trackVisita,
  whatsappUrl,
} from '@/lib/whatsapp';
import {
  ErrosVisita,
  PedidoVisita,
  enviarPedidoVisita,
  pedidoVazio,
  periodoOptions,
  validarVisita,
} from '@/lib/visita';

const ordemEtapas: Etapa[] = ['baby', 'kids', 'grade'];

function formatarTelefone(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  const corte = d.length === 11 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}-${d.slice(corte)}`;
}

interface VisitFormProps {
  /** Etapa da página de onde a pessoa veio: aparece primeiro na lista de idades. */
  etapa?: Etapa;
  onFechar?: () => void;
}

export function VisitForm({ etapa, onFechar }: VisitFormProps) {
  const id = useId();
  // O Baby tem uma única faixa de idade, então ela já vem marcada.
  const [dados, setDados] = useState<PedidoVisita>({ ...pedidoVazio, idade: etapa === 'baby' ? '1' : '' });
  const [erros, setErros] = useState<ErrosVisita>({});
  const [status, setStatus] = useState<'form' | 'enviando' | 'enviado' | 'erro'>('form');

  const mudar = (campo: keyof PedidoVisita, valor: string) => {
    setDados((d) => ({ ...d, [campo]: valor }));
    setErros((e) => ({ ...e, [campo]: undefined }));
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const novos = validarVisita(dados);
    setErros(novos);
    if (Object.keys(novos).length > 0) return;
    setStatus('enviando');
    try {
      await enviarPedidoVisita(dados);
      trackVisita(dados.idade);
      setStatus('enviado');
    } catch (error) {
      console.error('Erro ao enviar o pedido de visita:', error);
      setStatus('erro');
    }
  };

  if (status === 'enviado') {
    return (
      <div className="text-center" role="status">
        <CheckCircle className="mx-auto h-14 w-14 text-success" />
        <h3 className="mt-4 font-display text-2xl font-bold">Recebemos seu pedido!</h3>
        <p className="mt-2 text-muted-foreground">
          A gente chama você no WhatsApp para combinar o dia. Se preferir, comece a conversa agora.
        </p>
        <a
          href={whatsappUrl(`Olá! Sou ${dados.nome.trim()}. Acabei de pedir uma visita pelo site e quero combinar o dia.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#128C4A] px-6 font-semibold text-white transition-colors hover:bg-[#0E6F3B]"
        >
          <MessageCircle className="h-5 w-5" />
          Conversar no WhatsApp
        </a>
        {onFechar && (
          <Button variant="outline" className="mt-3 w-full rounded-full" onClick={onFechar}>
            Fechar
          </Button>
        )}
      </div>
    );
  }

  const etapas = etapa ? [etapa, ...ordemEtapas.filter((x) => x !== etapa)] : ordemEtapas;
  const abaixoDaIdade = idadeOptions.find((o) => o.abaixoDaIdade)!;
  const campo = (nome: keyof PedidoVisita) => ({
    id: `${id}-${nome}`,
    'aria-invalid': Boolean(erros[nome]),
    'aria-describedby': `${id}-${nome}-erro`,
  });
  const mensagemErro = (nome: keyof PedidoVisita) => (
    <p id={`${id}-${nome}-erro`} aria-live="polite" className="mt-1 text-sm text-destructive empty:hidden">
      {erros[nome]}
    </p>
  );
  const classeCampo = (nome: keyof PedidoVisita) =>
    `mt-1.5 h-12 w-full rounded-xl border bg-background text-base ${erros[nome] ? 'border-destructive' : 'border-input'}`;

  return (
    <form onSubmit={enviar} noValidate className="space-y-4">
      <div>
        <Label htmlFor={`${id}-nome`}>Seu nome</Label>
        <Input
          {...campo('nome')}
          value={dados.nome}
          onChange={(e) => mudar('nome', e.target.value)}
          autoComplete="name"
          maxLength={100}
          className={classeCampo('nome')}
        />
        {mensagemErro('nome')}
      </div>

      <div>
        <Label htmlFor={`${id}-whatsapp`}>Seu WhatsApp</Label>
        <Input
          {...campo('whatsapp')}
          type="tel"
          inputMode="tel"
          placeholder="(11) 99999-9999"
          value={formatarTelefone(dados.whatsapp)}
          onChange={(e) => mudar('whatsapp', e.target.value)}
          autoComplete="tel-national"
          className={classeCampo('whatsapp')}
        />
        {mensagemErro('whatsapp')}
      </div>

      <div>
        <Label htmlFor={`${id}-idade`}>Idade do seu filho</Label>
        <select
          {...campo('idade')}
          value={dados.idade}
          onChange={(e) => mudar('idade', e.target.value)}
          className={`${classeCampo('idade')} px-3`}
        >
          <option value="">Selecione a idade</option>
          {etapas.map((x) => (
            <optgroup key={x} label={etapaNome[x]}>
              {idadeOptions
                .filter((o) => etapaPorValor(o.value) === x)
                .map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
            </optgroup>
          ))}
          <option value={abaixoDaIdade.value}>{abaixoDaIdade.label}</option>
        </select>
        {mensagemErro('idade')}
        {dados.idade === abaixoDaIdade.value ? (
          <p className="mt-2 rounded-md bg-[#FFF4CC] px-3 py-2 text-sm text-[#6B4E00]">
            Nossa turma mais nova é o <strong>Baby 2</strong>, a partir de {IDADE_MINIMA}. Você pode pedir a visita
            mesmo assim, para planejar.
          </p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">A turma depende da data de nascimento.</p>
        )}
      </div>

      <div>
        <Label htmlFor={`${id}-periodo`}>Melhor período para a visita (opcional)</Label>
        <select
          {...campo('periodo')}
          value={dados.periodo}
          onChange={(e) => mudar('periodo', e.target.value)}
          className={`${classeCampo('periodo')} px-3`}
        >
          <option value="">Selecione</option>
          {periodoOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor={`${id}-email`}>Seu e-mail (opcional)</Label>
        <Input
          {...campo('email')}
          type="email"
          value={dados.email}
          onChange={(e) => mudar('email', e.target.value)}
          autoComplete="email"
          maxLength={254}
          className={classeCampo('email')}
        />
        {mensagemErro('email')}
      </div>

      <p aria-live="polite" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive empty:hidden">
        {status === 'erro' ? 'Não conseguimos enviar agora. Tente de novo ou fale com a gente pelo WhatsApp.' : ''}
      </p>

      <Button type="submit" disabled={status === 'enviando'} className="btn-cta-primary h-12 w-full text-base">
        {status === 'enviando' ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Enviando...
          </>
        ) : (
          'Quero conhecer a escola'
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Usamos seus dados para combinar a visita. Veja a{' '}
        <a href="/politica-de-privacidade" target="_blank" className="underline hover:text-primary">
          Política de Privacidade
        </a>
        .
      </p>
    </form>
  );
}
