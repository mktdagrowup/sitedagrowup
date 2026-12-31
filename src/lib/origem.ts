import { Etapa, etapaCurta, etapaPorCaminho } from '@/lib/whatsapp';

/*
 * De onde a família veio, lido só do endereço da página. Fica na memória da visita:
 * nada é gravado no navegador nem enviado ao Google.
 */
const paginas: Record<string, string> = {
  '/': 'pela página inicial',
  '/contato': 'pela página de contato',
  '/metodologia': 'pela página de metodologia',
  '/estrutura': 'pela página da estrutura',
  '/sobre': 'pela página sobre a escola',
  '/links': 'pela página de links',
};

const limpar = (texto: string) => texto.replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 30);

/** Nome do canal a partir dos parâmetros do link. Sem parâmetros, `Site`. */
export function lerCanal(busca: string): string {
  const p = new URLSearchParams(busca);
  const fonte = (p.get('utm_source') ?? '').toLowerCase();
  const pago = /cpc|ppc|paid|ads|pago/.test((p.get('utm_medium') ?? '').toLowerCase());

  if (p.has('gclid') || p.has('gbraid') || p.has('wbraid') || (fonte === 'google' && pago)) return 'Google Ads';
  if (/^(facebook|instagram|meta|fb|ig)$/.test(fonte)) return pago ? 'Anúncio no Instagram ou Facebook' : 'Instagram ou Facebook';
  if (p.has('fbclid')) return 'Instagram ou Facebook';
  return limpar(p.get('utm_source') ?? '') || 'Site';
}

// O link do anúncio só tem os parâmetros na chegada; ao navegar pelo site, eles somem.
let canalDaVisita = 'Site';

/** Chamar uma vez, quando o site abre. */
export function guardarCanal(busca: string = window.location.search) {
  canalDaVisita = lerCanal(busca);
}

/** Linha do e-mail da escola. Ex.: "Google Ads · Kids · /visita/kids". */
export function descreverOrigem(etapa: Etapa | null, caminho: string = window.location.pathname): string {
  return [canalDaVisita, etapa && etapaCurta[etapa], caminho.slice(0, 60)].filter(Boolean).join(' · ');
}

/** Final da mensagem de WhatsApp. Diz a página, sem citar campanha. */
export function fraseDaPagina(caminho: string = window.location.pathname): string {
  const etapa = etapaPorCaminho(caminho);
  if (etapa) return `Vim pela página do ${etapaCurta[etapa]}.`;
  const limpo = caminho.replace(/\/$/, '') || '/';
  if (limpo.startsWith('/blog')) return 'Vim pelo blog.';
  return `Vim ${paginas[limpo] ?? 'pelo site'}.`;
}
