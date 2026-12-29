import bebeTapete from '@/assets/escola/bercario-bebe-tapete.jpg';
import brincadeiraChao from '@/assets/escola/bercario-brincadeira-chao.jpg';
import motor from '@/assets/escola/bercario-motor.jpg';
import pinturaAzul from '@/assets/escola/bercario-pintura-azul.jpg';
import criancaBrinquedo from '@/assets/escola/crianca-brinquedo.jpg';
import leituraMeninas from '@/assets/escola/fundamental-leitura-meninas.jpg';
import leituraMeninos from '@/assets/escola/fundamental-leitura-meninos.jpg';
import lego from '@/assets/escola/infantil-lego.jpg';
import adaptacao from '@/assets/blog/adaptacao-escolar.jpg';

/** Ponto da foto que precisa aparecer quando ela é recortada, para não cortar cabeças. */
const foco: Record<string, string> = {
  [bebeTapete]: '50% 22%',
  [brincadeiraChao]: '0% 50%',
  [motor]: '50% 8%',
  [pinturaAzul]: '50% 0%',
  [criancaBrinquedo]: '50% 15%',
  [leituraMeninas]: '50% 12%',
  [leituraMeninos]: '50% 6%',
  [lego]: '50% 0%',
  [adaptacao]: '50% 25%',
};

/** Estilo de enquadramento da foto; o padrão é o centro. */
export function focoDaFoto(src: string): { objectPosition: string } {
  return { objectPosition: foco[src] ?? '50% 50%' };
}
