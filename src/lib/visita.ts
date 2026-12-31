import { supabase } from '@/integrations/supabase/client';
import { descreverOrigem } from '@/lib/origem';
import { etapaNome, etapaPorValor, idadeOptions } from '@/lib/whatsapp';

export interface PedidoVisita {
  nome: string;
  whatsapp: string;
  idade: string;
  periodo: string;
  email: string;
}

export type ErrosVisita = Partial<Record<keyof PedidoVisita, string>>;

export const pedidoVazio: PedidoVisita = { nome: '', whatsapp: '', idade: '', periodo: '', email: '' };

export const periodoOptions = [
  { value: 'manha', label: 'Manhã' },
  { value: 'tarde', label: 'Tarde' },
  { value: 'tanto-faz', label: 'Tanto faz' },
];

const EMAIL_ESCOLA = 'contato@growupescola.com.br';

export function validarVisita(p: PedidoVisita): ErrosVisita {
  const erros: ErrosVisita = {};
  if (p.nome.trim().length < 2) erros.nome = 'Digite seu nome';
  if (!/^\d{10,11}$/.test(p.whatsapp.replace(/\D/g, ''))) erros.whatsapp = 'Confira seu WhatsApp (DDD + número)';
  if (!p.idade) erros.idade = 'Selecione a idade da criança';
  if (p.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())) erros.email = 'Confira o e-mail';
  return erros;
}

export function descreverIdade(valor: string): string {
  const etapa = etapaPorValor(valor);
  const idade = idadeOptions.find((o) => o.value === valor)?.label ?? valor;
  return etapa ? `${idade} - ${etapaNome[etapa]}` : idade;
}

export async function enviarPedidoVisita(p: PedidoVisita): Promise<void> {
  const email = p.email.trim().toLowerCase();
  const body = {
    name: p.nome.trim(),
    phone: p.whatsapp.replace(/\D/g, ''),
    email,
    childAge: descreverIdade(p.idade),
    preferredPeriod: `${periodoOptions.find((o) => o.value === p.periodo)?.label ?? 'Não informado'} (visita)`,
    origin: descreverOrigem(etapaPorValor(p.idade)),
  };

  let { error } = await supabase.functions.invoke('send-lead-emails', { body });

  // Enquanto a versão nova da função não estiver no Supabase, ela responde 400 a pedidos sem e-mail
  // (e não envia nada). Nesse caso, repete com o e-mail da escola para o pedido não se perder.
  if (error && !email && (error as { context?: { status?: number } }).context?.status === 400) {
    ({ error } = await supabase.functions.invoke('send-lead-emails', { body: { ...body, email: EMAIL_ESCOLA } }));
  }
  if (error) throw error;
}
