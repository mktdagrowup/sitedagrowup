import { ReactNode } from 'react';
import { useWhatsAppMenu } from '@/contexts/WhatsAppMenuContext';

function RespostaValores() {
  const { openMenu } = useWhatsAppMenu();
  return (
    <p>
      O valor depende da etapa e do período: meio período, semi-integral ou integral. Conte a idade do seu filho no{' '}
      <span className="whitespace-nowrap">
        <button type="button" onClick={openMenu} className="font-semibold text-primary underline">
          WhatsApp
        </button>
        ,
      </span>{' '}
      em Matrículas, e a gente explica os valores e o que está incluído.
    </p>
  );
}

const passosMatricula = [
  'Vocês visitam a escola e tiram as dúvidas.',
  'A gente confirma a turma pela data de nascimento e apresenta os valores.',
  'Vocês enviam os documentos e assinam o contrato.',
  'Combinamos o começo da adaptação, no tempo da criança.',
];

export const perguntaValores: { question: string; answer: ReactNode } = {
  question: 'Quanto custa estudar na Grow Up?',
  answer: <RespostaValores />,
};

export const perguntaMatricula: { question: string; answer: ReactNode } = {
  question: 'Como funciona a matrícula?',
  answer: (
    <ol className="list-decimal space-y-1 pl-5">
      {passosMatricula.map((passo) => (
        <li key={passo}>{passo}</li>
      ))}
    </ol>
  ),
};
