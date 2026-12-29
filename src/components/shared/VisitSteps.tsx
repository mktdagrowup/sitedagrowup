const passos = [
  'Você conta a idade do seu filho.',
  'A gente chama no WhatsApp e combina o melhor dia.',
  'Vocês conhecem a escola.',
];

/** O que acontece depois do envio do formulário de visita. */
export function VisitSteps({ titulo = 'O que acontece depois do envio' }: { titulo?: string }) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold text-foreground">{titulo}</h2>
      <ol className="mt-4 space-y-3">
        {passos.map((passo, i) => (
          <li key={passo} className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue font-display font-bold text-white">
              {i + 1}
            </span>
            <span className="text-foreground">{passo}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted-foreground">Resposta em até 24 horas úteis.</p>
    </div>
  );
}
