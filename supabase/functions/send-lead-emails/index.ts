import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const ALLOWED_ORIGINS = [
  "https://growupescola.com.br",
  "https://www.growupescola.com.br",
  "https://links.growupescola.com.br",
];

const MAX_BODY_BYTES = 8_192;
const EMAIL_MAX_LENGTH = 254;
const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const TEXT_MAX_LENGTH = 80;
const ORIGIN_MAX_LENGTH = 120;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOGO_URL = "https://www.growupescola.com.br/logo-horizontal.png";
const LOGO_HTML = `<img src="${LOGO_URL}" alt="Grow Up - Bilingual School" width="220" style="display:block;margin:0 auto;width:220px;max-width:100%;height:auto;border:0;" />`;

interface LeadData {
  name: string;
  phone: string;
  /** Opcional: vazio quando a família não informa. */
  email: string;
  childAge: string;
  preferredPeriod: string;
  /** Canal e página de onde o pedido veio. Vai só no e-mail da escola. */
  origin: string;
}

function isAllowedOrigin(origin: string): boolean {
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) return true;
  if (/^https:\/\/[\w.-]+\.vercel\.app$/.test(origin)) return true;
  return false;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const allowedOrigin =
    origin && isAllowedOrigin(origin) ? origin : ALLOWED_ORIGINS[0];

  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function asTrimmedString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLength) return null;
  return trimmed;
}

function parseLead(payload: unknown): LeadData | null {
  if (!payload || typeof payload !== "object") return null;

  const data = payload as Record<string, unknown>;
  const name = asTrimmedString(data.name, NAME_MAX_LENGTH);
  const semEmail = data.email === undefined || data.email === null || data.email === "";
  const email = semEmail ? "" : asTrimmedString(data.email, EMAIL_MAX_LENGTH)?.toLowerCase();
  const childAge = asTrimmedString(data.childAge, TEXT_MAX_LENGTH);
  const preferredPeriod = asTrimmedString(data.preferredPeriod, TEXT_MAX_LENGTH) ?? "Não informado";
  const origin = asTrimmedString(data.origin, ORIGIN_MAX_LENGTH) ?? "Não informada";
  const rawPhone = asTrimmedString(data.phone, 32);

  if (!name || name.length < NAME_MIN_LENGTH || email === undefined || !childAge || !rawPhone) {
    return null;
  }

  if (email && !EMAIL_REGEX.test(email)) return null;

  const phoneDigits = rawPhone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 11) return null;

  return { name, phone: phoneDigits, email, childAge, preferredPeriod, origin };
}

const handler = async (req: Request): Promise<Response> => {
  const headers = corsHeaders(req.headers.get("Origin"));

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Método não permitido" }, 405, headers);
  }

  const origin = req.headers.get("Origin");
  if (origin && !isAllowedOrigin(origin)) {
    return jsonResponse({ error: "Origem não permitida" }, 403, headers);
  }

  try {
    const rawBody = await req.text();
    if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse({ error: "Requisição inválida" }, 400, headers);
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: "Requisição inválida" }, 400, headers);
    }

    const lead = parseLead(parsed);
    if (!lead) {
      return jsonResponse({ error: "Dados inválidos" }, 400, headers);
    }

    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) {
      console.error("send-lead-emails: missing mail provider configuration");
      return jsonResponse(
        { error: "Não foi possível enviar. Tente novamente." },
        500,
        headers,
      );
    }

    const resend = new Resend(apiKey);
    const safeName = escapeHtml(lead.name);
    const safeEmail = escapeHtml(lead.email || "Não informado");
    const safeChildAge = escapeHtml(lead.childAge);
    const safePeriod = escapeHtml(lead.preferredPeriod);
    const safeOrigin = escapeHtml(lead.origin);
    const formattedPhone = `(${lead.phone.slice(0, 2)}) ${lead.phone.slice(2, 7)}-${lead.phone.slice(7)}`;
    const safePhone = escapeHtml(formattedPhone);
    const whatsappPhone = lead.phone.startsWith("55") ? lead.phone : `55${lead.phone}`;
    const receivedAt = new Date().toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
    });

    const [leadEmailResult, commercialEmailResult] = await Promise.all([
      lead.email ? resend.emails.send({
        from: "Grow Up Escola <naoresponda@growupescola.com.br>",
        to: [lead.email],
        subject: "Recebemos sua solicitação de visita! 📅",
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 16px; margin-top: 20px; margin-bottom: 20px;">
              <div style="text-align: center; margin-bottom: 30px;">
                ${LOGO_HTML}
              </div>
              
              <h1 style="color: #1a1a1a; font-size: 24px; margin-bottom: 20px; text-align: center;">
                Olá, ${safeName}! 👋
              </h1>
              
              <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Recebemos seu interesse em conhecer a <strong>Grow Up - Bilingual School</strong>!
              </p>
              
              <div style="background-color: #f9fafb; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
                <h3 style="color: #1a1a1a; font-size: 16px; margin-bottom: 15px;">Resumo da sua solicitação:</h3>
                <p style="color: #666; margin: 8px 0;"><strong>Idade da criança:</strong> ${safeChildAge}</p>
                <p style="color: #666; margin: 8px 0;"><strong>Melhor período para a visita:</strong> ${safePeriod}</p>
              </div>
              
              <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Nossa equipe entrará em contato em breve pelo WhatsApp para agendar sua visita gratuita à nossa escola.
              </p>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="https://wa.me/5511978663957?text=${encodeURIComponent(`Olá! Sou ${lead.name} e gostaria de agendar uma visita.`)}" 
                   style="display: inline-block; background-color: #25D366; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600;">
                  💬 Falar no WhatsApp
                </a>
              </div>
              
              <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
              
              <p style="color: #999; font-size: 14px; text-align: center;">
                Grow Up - Bilingual School<br>
                R. Japão, 1058 – Santo André<br>
                (11) 4996-1437
              </p>
            </div>
          </body>
          </html>
        `,
      }) : Promise.resolve({ error: null }),
      resend.emails.send({
        from: "Site Grow Up <site@growupescola.com.br>",
        to: ["contato@growupescola.com.br"],
        subject: `🎯 Novo Lead - ${lead.name}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 16px; margin-top: 20px; margin-bottom: 20px;">
              <div style="text-align: center; margin-bottom: 24px;">
                ${LOGO_HTML}
              </div>
              <div style="background-color: #EF4444; color: white; padding: 20px; border-radius: 12px; margin-bottom: 30px; text-align: center;">
                <h1 style="margin: 0; font-size: 24px;">🎯 Novo Lead do Site!</h1>
              </div>
              
              <h2 style="color: #1a1a1a; font-size: 20px; margin-bottom: 20px;">Dados do Interessado:</h2>
              
              <div style="background-color: #f9fafb; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>👤 Nome:</strong> ${safeName}
                </p>
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>📱 Telefone:</strong> ${safePhone}
                </p>
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>✉️ E-mail:</strong> ${safeEmail}
                </p>
                <hr style="border: none; border-top: 1px solid #ddd; margin: 15px 0;">
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>👶 Idade da criança:</strong> ${safeChildAge}
                </p>
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>🕐 Melhor período para a visita:</strong> ${safePeriod}
                </p>
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>📍 Origem:</strong> ${safeOrigin}
                </p>
              </div>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Olá ${lead.name}! Somos da Grow Up - Bilingual School. Recebemos seu interesse em conhecer nossa escola. Podemos agendar uma visita?`)}" 
                   style="display: inline-block; background-color: #25D366; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600; margin-right: 10px;">
                  💬 Contatar via WhatsApp
                </a>
              </div>
              
              <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
              
              <p style="color: #999; font-size: 12px; text-align: center;">
                Lead recebido em ${escapeHtml(receivedAt)}
              </p>
            </div>
          </body>
          </html>
        `,
      }),
    ]);

    const leadFailed = Boolean(leadEmailResult.error);
    const commercialFailed = Boolean(commercialEmailResult.error);

    if (leadFailed || commercialFailed) {
      console.error("send-lead-emails: provider rejected one or more messages", {
        leadOk: !leadFailed,
        commercialOk: !commercialFailed,
      });
    }

    // Só é erro para a família se a escola não recebeu o pedido.
    if (commercialFailed) {
      return jsonResponse(
        { error: "Não foi possível enviar. Tente novamente." },
        500,
        headers,
      );
    }

    console.log("send-lead-emails: messages accepted", {
      leadOk: !leadFailed,
      commercialOk: true,
    });

    return jsonResponse(
      {
        success: true,
        message: "E-mails enviados com sucesso",
      },
      200,
      headers,
    );
  } catch (error) {
    console.error("send-lead-emails: unexpected failure", {
      name: error instanceof Error ? error.name : "unknown",
    });
    return jsonResponse(
      { error: "Não foi possível enviar. Tente novamente." },
      500,
      headers,
    );
  }
};

serve(handler);
