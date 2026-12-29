const ENDERECO = 'Grow Up Bilingual School, R. Japão, 1058 - Jd. Santo Antônio, Santo André - SP';

export const COMO_CHEGAR_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ENDERECO)}`;
const MAPA_URL = `https://www.google.com/maps?q=${encodeURIComponent(ENDERECO)}&z=17&hl=pt-BR&output=embed`;

export function SchoolMap({ className = 'h-full w-full' }: { className?: string }) {
  return (
    <iframe
      src={MAPA_URL}
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Mapa da Grow Up: R. Japão, 1058 – Jd. Santo Antônio, Santo André – SP"
      className={className}
    />
  );
}
