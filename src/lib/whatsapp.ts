export const WHATSAPP_NUMBER = '5511978663957';

export type Etapa = 'baby' | 'kids' | 'grade';
export type WhatsAppAssunto = 'matricula' | 'secretaria' | 'curriculos';

export const idadeOptions: { value: string; label: string; anos: number }[] = [
  { value: '0', label: 'Menos de 1 ano', anos: 0 },
  { value: '1', label: '1 ano', anos: 1 },
  { value: '2', label: '2 anos', anos: 2 },
  { value: '3', label: '3 anos', anos: 3 },
  { value: '4', label: '4 anos', anos: 4 },
  { value: '5', label: '5 anos', anos: 5 },
  { value: '6', label: '6 anos', anos: 6 },
  { value: '7', label: '7 anos', anos: 7 },
  { value: '8', label: '8 anos', anos: 8 },
  { value: '9', label: '9 anos', anos: 9 },
  { value: '10', label: '10 anos ou mais', anos: 10 },
];

/** Berçário: até 1 ano · Kids (Infantil I a IV): 2 a 5 anos · Grade (Fundamental I): 6 anos ou mais */
export function etapaPorIdade(anos: number): Etapa {
  if (anos < 2) return 'baby';
  if (anos <= 5) return 'kids';
  return 'grade';
}

export const etapaNome: Record<Etapa, string> = {
  baby: 'Berçário',
  kids: 'Educação Infantil',
  grade: 'Fundamental I',
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  const url = whatsappUrl(message);
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = url;
}

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/**
 * Envia o evento ao Google Tag Manager (GTM-KFXG92WC).
 * Eventos: whatsapp_matricula (com etapa e idade), whatsapp_secretaria, whatsapp_curriculos.
 * Só whatsapp_matricula deve virar conversão principal no Google Ads.
 */
export function trackWhatsApp(assunto: WhatsAppAssunto, extra: Record<string, unknown> = {}) {
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: `whatsapp_${assunto}`, whatsapp_assunto: assunto, ...extra });
}
