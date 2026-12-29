import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check } from 'lucide-react';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { VisitForm } from '@/components/shared/VisitForm';
import { VisitSteps } from '@/components/shared/VisitSteps';
import { Etapa } from '@/lib/whatsapp';
import NotFound from './NotFound';
import logoHorizontal from '@/assets/logo-horizontal.png';
import fotoBaby from '@/assets/escola/bercario-piscina-bolinhas.jpg';
import fotoKids from '@/assets/escola/infantil-leitura-estante.jpg';
import fotoGrade from '@/assets/escola/grade-atividade-parque.jpg';

interface Conteudo {
  selo: string;
  titulo: string;
  apoio: string;
  foto: string;
  alt: string;
  provas: string[];
  faq: { question: string; answer: string }[];
}

const visita = {
  question: 'Como é a visita?',
  answer: 'A visita é gratuita, dura cerca de 40 minutos e seu filho pode vir junto. Vocês conhecem os espaços, conversam com a equipe e tiram as dúvidas com calma.',
};
const horario = {
  question: 'Quais são os horários?',
  answer: 'A escola fica aberta das 6h30 às 19h, de segunda a sexta. O período integral vai das 7h às 19h, e também há opções de meio período.',
};

const conteudos: Record<Etapa, Conteudo> = {
  baby: {
    selo: 'Baby · Berçário',
    titulo: 'Começar com confiança.',
    apoio: 'Baby 2, de 1 ano e 3 meses a 2 anos. A adaptação respeita o tempo de cada criança.',
    foto: fotoBaby,
    alt: 'Criança do Baby brincando na piscina de bolinhas',
    provas: ['Até 4 crianças por educador', 'Câmeras ao vivo para os pais', 'Alimentação com cardápio de nutricionista'],
    faq: [
      { question: 'A partir de que idade vocês recebem?', answer: 'A partir de 1 ano e 3 meses, na turma Baby 2. Não temos turma para bebês mais novos.' },
      { question: 'Os pais podem ver as câmeras?', answer: 'Sim. Na Grow Up, os pais acessam as câmeras ao vivo.' },
      { question: 'Como é a adaptação?', answer: 'Ela é gradual. Começa com períodos curtos, com a presença de um familiar, e aumenta conforme a criança demonstra segurança.' },
      visita,
    ],
  },
  kids: {
    selo: 'Kids · Educação Infantil',
    titulo: 'Descobrir fazendo.',
    apoio: 'De 2 a 5 anos. O inglês chega com a roda, o lanche e o parque.',
    foto: fotoKids,
    alt: 'Crianças do Kids lendo livros na estante circular',
    provas: ['Cerca de 80% do dia em inglês', 'Até 15 alunos por turma', 'Câmeras ao vivo para os pais'],
    faq: [
      { question: 'Meu filho precisa saber inglês para entrar?', answer: 'Não. O inglês chega aos poucos, com a rotina, a música e a brincadeira.' },
      { question: 'Em qual turma meu filho entra?', answer: 'Depende da data de nascimento. A equipe confirma a turma na visita.' },
      horario,
      visita,
    ],
  },
  grade: {
    selo: 'Grade · Fundamental 1',
    titulo: 'Conhecimento que ganha o mundo.',
    apoio: 'Do 1º ao 5º ano. O inglês vira ferramenta para pesquisar, criar e apresentar.',
    foto: fotoGrade,
    alt: 'Alunos do Grade em atividade em grupo ao ar livre',
    provas: ['Disciplinas em inglês', 'Preparação Cambridge a partir do 3º ano', 'Até 20 alunos por turma'],
    faq: [
      { question: 'Meu filho vem de uma escola não bilíngue. Ele pode entrar?', answer: 'Sim, até o 2º ano. A partir do 3º, é preciso já vir de um contexto bilíngue, e a equipe avalia cada caso.' },
      { question: 'Como funciona a preparação Cambridge?', answer: 'A partir do 3º ano, os alunos se preparam para os exames Starters, Movers e Flyers. As provas são opcionais.' },
      horario,
      visita,
    ],
  },
};

/** Páginas para anúncios: sem menu e com uma só ação, agendar a visita. */
export default function Visita() {
  const { etapa } = useParams();
  if (etapa !== 'baby' && etapa !== 'kids' && etapa !== 'grade') return <NotFound />;
  const c = conteudos[etapa];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{`${c.selo} | Agende sua visita à Grow Up, em Santo André`}</title>
        <meta name="description" content={c.apoio} />
        <meta name="robots" content="noindex" />
      </Helmet>

      <header className="container-custom py-4">
        <img src={logoHorizontal} alt="Grow Up Bilingual School" className="h-9 w-auto" />
      </header>

      <main>
        <section className="hero-gradient">
          <div className="container-custom grid gap-8 py-8 lg:grid-cols-2 lg:gap-12 lg:py-14">
            <div>
              <span className="badge-primary">{c.selo}</span>
              <h1 className="heading-display mt-4">{c.titulo}</h1>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{c.apoio}</p>
              <img src={c.foto} alt={c.alt} className="mt-6 aspect-[4/3] w-full rounded-3xl object-cover shadow-lg" />
            </div>
            <div className="h-fit rounded-3xl border bg-card p-5 shadow-card md:p-8">
              <h2 className="mb-5 font-display text-2xl font-bold">Agende sua visita</h2>
              <VisitForm key={etapa} etapa={etapa} />
            </div>
          </div>
        </section>

        <section className="container-custom grid gap-10 py-12 md:grid-cols-2">
          <ul className="space-y-4">
            {c.provas.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg font-medium">
                <Check className="h-6 w-6 shrink-0 text-brand-green" />
                {p}
              </li>
            ))}
          </ul>
          <VisitSteps />
        </section>

        <FAQAccordion title="Dúvidas frequentes" items={c.faq} />

        <section className="container-custom py-12">
          <div className="mx-auto max-w-xl rounded-3xl border bg-card p-5 shadow-card md:p-8">
            <h2 className="mb-5 font-display text-2xl font-bold">Venha conhecer a Grow Up de perto</h2>
            <VisitForm key={`${etapa}-fim`} etapa={etapa} />
          </div>
        </section>
      </main>

      <footer className="border-t py-6 pb-32 text-center text-sm text-muted-foreground md:pb-6">
        <p>R. Japão, 1058 – Jd. Santo Antônio, Santo André – SP</p>
        <p className="mt-1">
          <Link to="/politica-de-privacidade" className="underline">
            Política de Privacidade
          </Link>
        </p>
      </footer>
    </div>
  );
}
