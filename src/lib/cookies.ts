/**
 * Consentimento de cookies. As tags do Google (Tag Manager e Ads) só carregam depois do "Aceitar".
 * Antes disso, os eventos ficam só na memória da página e nada é enviado.
 */
export type EscolhaCookies = 'aceito' | 'recusado';

const CHAVE = 'growup-cookies';
const GTM_ID = 'GTM-KFXG92WC';
const ADS_ID = 'AW-18125157953';

/** Tempo na página até o aviso aparecer. */
export const ESPERA_AVISO_MS = 5000;
export const EVENTO_ABRIR_AVISO = 'growup:abrir-cookies';

type TagsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

let tagsCarregadas = false;
/** Conversões feitas antes da escolha: ficam só na memória da página, sem nenhum dado da família. */
let conversoesPendentes: string[] = [];

export function lerEscolha(): EscolhaCookies | null {
  try {
    const valor = localStorage.getItem(CHAVE);
    return valor === 'aceito' || valor === 'recusado' ? valor : null;
  } catch {
    return null;
  }
}

function salvarEscolha(escolha: EscolhaCookies) {
  try {
    localStorage.setItem(CHAVE, escolha);
  } catch {
    // Navegador sem armazenamento: a escolha vale só para esta visita.
  }
}

function adicionarScript(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function carregarTags() {
  if (tagsCarregadas) return;
  tagsCarregadas = true;
  const w = window as TagsWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  // O Google exige o objeto `arguments`, não um array comum.
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', ADS_ID);
  conversoesPendentes.forEach(enviarConversao);
  conversoesPendentes = [];
  adicionarScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  adicionarScript(`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`);
}

function enviarConversao(destino: string) {
  (window as TagsWindow).gtag?.('event', 'conversion', { send_to: destino, value: 1.0, currency: 'BRL' });
}

/** Conta a conversão no Google Ads. Se a pessoa ainda não escolheu, espera; se recusou, descarta. */
export function registrarConversao(destino: string) {
  if (typeof (window as TagsWindow).gtag === 'function') enviarConversao(destino);
  else if (lerEscolha() !== 'recusado') conversoesPendentes.push(destino);
}

function apagarCookiesDeMedicao() {
  const partes = window.location.hostname.split('.');
  const dominios = ['', ...partes.map((_, i) => `; domain=.${partes.slice(i).join('.')}`)];
  document.cookie.split(';').forEach((item) => {
    const nome = item.split('=')[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl)/.test(nome)) return;
    dominios.forEach((dominio) => {
      document.cookie = `${nome}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${dominio}`;
    });
  });
}

export function aceitarCookies() {
  salvarEscolha('aceito');
  carregarTags();
}

export function recusarCookies() {
  salvarEscolha('recusado');
  conversoesPendentes = [];
  if (tagsCarregadas) {
    // Mudou de ideia: apaga os cookies de medição e recarrega sem as tags.
    apagarCookiesDeMedicao();
    window.location.reload();
  }
}

export function abrirPreferenciasCookies() {
  window.dispatchEvent(new Event(EVENTO_ABRIR_AVISO));
}
