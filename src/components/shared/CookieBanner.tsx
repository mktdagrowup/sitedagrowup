import { useEffect, useState } from 'react';
import { ESPERA_AVISO_MS, EVENTO_ABRIR_AVISO, aceitarCookies, lerEscolha, recusarCookies } from '@/lib/cookies';

/** Aviso discreto de cookies: aparece 5 segundos depois da entrada, até a pessoa escolher. */
export function CookieBanner() {
  const [visivel, setVisivel] = useState(false);
  const [preenchendo, setPreenchendo] = useState(false);
  // Páginas de anúncio: faixa baixa no rodapé, que sai da frente enquanto a pessoa preenche o formulário.
  const paginaDeAnuncio = window.location.pathname.startsWith('/visita/');

  useEffect(() => {
    const abrir = () => setVisivel(true);
    window.addEventListener(EVENTO_ABRIR_AVISO, abrir);
    const timer = lerEscolha() ? undefined : window.setTimeout(abrir, ESPERA_AVISO_MS);
    return () => {
      window.removeEventListener(EVENTO_ABRIR_AVISO, abrir);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const conferir = () => setPreenchendo(Boolean(document.activeElement?.closest('form')));
    const conferirDepois = () => window.setTimeout(conferir);
    document.addEventListener('focusin', conferir);
    document.addEventListener('focusout', conferirDepois);
    return () => {
      document.removeEventListener('focusin', conferir);
      document.removeEventListener('focusout', conferirDepois);
    };
  }, []);

  if (!visivel || (paginaDeAnuncio && preenchendo)) return null;

  const escolher = (acao: () => void) => () => {
    setVisivel(false);
    acao();
  };

  return (
    <section
      aria-label="Aviso de cookies"
      className={
        paginaDeAnuncio
          ? 'fixed inset-x-0 bottom-0 z-40 animate-fade-in border-t bg-card px-4 py-3 shadow-lg md:inset-x-auto md:bottom-6 md:left-6 md:max-w-sm md:rounded-2xl md:border'
          : 'fixed inset-x-3 bottom-[5.75rem] z-40 animate-fade-in rounded-2xl border bg-card p-4 shadow-lg md:inset-x-auto md:bottom-6 md:left-6 md:max-w-sm'
      }
    >
      <p className="text-sm leading-relaxed text-muted-foreground">
        Usamos cookies para medir as visitas e os anúncios. Você escolhe se aceita.{' '}
        <a href="/politica-de-privacidade" className="underline hover:text-primary">
          Saiba mais
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={escolher(recusarCookies)}
          className="min-h-[40px] flex-1 rounded-full border border-primary px-4 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={escolher(aceitarCookies)}
          className="min-h-[40px] flex-1 rounded-full border border-primary px-4 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
        >
          Aceitar
        </button>
      </div>
    </section>
  );
}
