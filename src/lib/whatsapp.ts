import { registrarConversao } from '@/lib/cookies';

/** Matrículas (mesmo número do restante do site) */
export const WHATSAPP_NUMBER = '5511978663957';
/** Secretaria e Currículos */
export const WHATSAPP_SECRETARIA = '551149961437';

export type Etapa = 'baby' | 'kids' | 'grade';
export type WhatsAppAssunto = 'matricula' | 'secretaria' | 'curriculos';

export const idadeOptions: { value: string; label: string; texto: string; anos: number; abaixoDaIdade?: boolean }[] = [
  { value: 'menor', label: 'Menos de 1 ano e 3 meses', texto: 'com menos de 1 ano e 3 meses', anos: 0, abaixoDaIdade: true },
  { value: '1', label: 'De 1 ano e 3 meses a 2 anos', texto: 'entre 1 ano e 3 meses e 2 anos', anos: 1 },
  { value: '2', label: '2 anos', texto: 'de 2 anos', anos: 2 },
  { value: '3', label: '3 anos', texto: 'de 3 anos', anos: 3 },
  { value: '4', label: '4 anos', texto: 'de 4 anos', anos: 4 },
  { value: '5', label: '5 anos', texto: 'de 5 anos', anos: 5 },
  { value: '6', label: '6 anos', texto: 'de 6 anos', anos: 6 },
  { value: '7', label: '7 anos', texto: 'de 7 anos', anos: 7 },
  { value: '8', label: '8 anos', texto: 'de 8 anos', anos: 8 },
  { value: '9', label: '9 anos', texto: 'de 9 anos', anos: 9 },
  { value: '10', label: '10 anos ou mais', texto: 'de 10 anos ou mais', anos: 10 },
];

/** A turma mais nova é o Baby 2 (berçário), a partir de 1 ano e 3 meses. Não há turma Baby 1. */
export const IDADE_MINIMA = '1 ano e 3 meses';

/** Berçário (Baby 2): 1 ano e 3 meses a 2 anos · Kids (Educação Infantil): 2 a 5 anos · Grade (Fundamental 1): 6 anos ou mais */
export function etapaPorIdade(anos: number): Etapa {
  if (anos < 2) return 'baby';
  if (anos <= 5) return 'kids';
  return 'grade';
}

export const etapaNome: Record<Etapa, string> = {
  baby: 'Baby (Berçário)',
  kids: 'Kids (Educação Infantil)',
  grade: 'Grade (Fundamental 1)',
};

export const etapaCurta: Record<Etapa, string> = { baby: 'Baby', kids: 'Kids', grade: 'Grade' };

export function whatsappUrl(message: string, number: string = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string, number: string = WHATSAPP_NUMBER) {
  const url = whatsappUrl(message, number);
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = url;
}

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

/** Ações de conversão "WhatsApp Matrícula - Baby/Kids/Grade" no Google Ads (criadas em 22/12/2026) */
export const conversaoMatricula: Record<Etapa, string> = {
  baby: 'AW-18125157953/trYMCLuAt9IdEMHs38JD',
  kids: 'AW-18125157953/YUwxCL6At9IdEMHs38JD',
  grade: 'AW-18125157953/nNkLCMGAt9IdEMHs38JD',
};

/**
 * Envia o evento ao Google Tag Manager (GTM-KFXG92WC).
 * Eventos: whatsapp_matricula (com etapa e idade), whatsapp_secretaria, whatsapp_curriculos.
 * Só whatsapp_matricula deve virar conversão principal no Google Ads.
 */
export function trackWhatsApp(assunto: WhatsAppAssunto, extra: Record<string, unknown> = {}) {
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: `whatsapp_${assunto}`, whatsapp_assunto: assunto, ...extra });

  const etapa = extra.etapa as Etapa | undefined;
  if (assunto === 'matricula' && etapa && etapa in conversaoMatricula) registrarConversao(conversaoMatricula[etapa]);
}

/** Ações de conversão "Agendamento de Visita - Baby/Kids/Grade" no Google Ads (criadas em 22/12/2026) */
export const conversaoVisita: Record<Etapa, string> = {
  baby: 'AW-18125157953/9k6ECKmcs9IdEMHs38JD',
  kids: 'AW-18125157953/MMmoCKycs9IdEMHs38JD',
  grade: 'AW-18125157953/hXHjCK-cs9IdEMHs38JD',
};

/** Etapa da idade escolhida nos formulários; `null` se a criança ainda não tem idade para o Baby 2. */
export function etapaPorValor(valor: string): Etapa | null {
  const opcao = idadeOptions.find((o) => o.value === valor);
  if (!opcao || opcao.abaixoDaIdade) return null;
  return etapaPorIdade(opcao.anos);
}

const etapaDoCaminho: Record<string, Etapa> = {
  '/bercario': 'baby',
  '/educacao-infantil': 'kids',
  '/fundamental': 'grade',
  '/visita/baby': 'baby',
  '/visita/kids': 'kids',
  '/visita/grade': 'grade',
};

/** Etapa da página em que a pessoa está, para já deixar o formulário na etapa certa. */
export function etapaPorCaminho(caminho: string): Etapa | undefined {
  return etapaDoCaminho[caminho.replace(/\/$/, '')];
}

/** Chamar só depois que o pedido de visita foi enviado com sucesso. Abaixo da idade não conta conversão. */
export function trackVisita(idade: string) {
  const w = window as DataLayerWindow;
  const etapa = etapaPorValor(idade);
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: 'agendamento_visita', etapa: etapa ?? 'abaixo_da_idade' });
  if (etapa) registrarConversao(conversaoVisita[etapa]);
}
