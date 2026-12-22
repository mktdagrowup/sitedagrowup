// Mantém o projeto Supabase (plano gratuito) ativo: ele pausa depois de ~7 dias sem uso,
// e aí o formulário "Agendar visita" para de funcionar.
// Chamado todo dia pelo Cron da Vercel (veja "crons" em vercel.json).
export default async function handler(req, res) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    res.status(500).json({ ok: false, error: "Variáveis do Supabase ausentes" });
    return;
  }

  try {
    const response = await fetch(`${url}/rest/v1/keepalive?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    res.status(response.ok ? 200 : 502).json({ ok: response.ok, status: response.status });
  } catch (error) {
    res.status(502).json({ ok: false, error: String(error) });
  }
}
