import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface LeadData {
  name: string;
  phone: string;
  email: string;
  childAge: string;
  preferredPeriod: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, phone, email, childAge, preferredPeriod }: LeadData = await req.json();

    // Validate required fields
    if (!name || !phone || !email || !childAge || !preferredPeriod) {
      throw new Error("Campos obrigatórios faltando");
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error("E-mail inválido");
    }

    // Validate phone format (10-11 digits)
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      throw new Error("Telefone inválido");
    }

    // Format phone for WhatsApp link
    const whatsappPhone = phoneDigits.startsWith('55') ? phoneDigits : `55${phoneDigits}`;
    const formattedPhone = `(${phoneDigits.slice(0, 2)}) ${phoneDigits.slice(2, 7)}-${phoneDigits.slice(7)}`;

    // Send emails in parallel
    const [leadEmailResult, commercialEmailResult] = await Promise.all([
      // Email to Lead
      resend.emails.send({
        from: "Grow Up Escola <naoresponda@growupescola.com.br>",
        to: [email],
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
                <div style="width: 60px; height: 60px; background-color: #EF4444; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;">
                  <span style="color: white; font-size: 24px; font-weight: bold;">G</span>
                </div>
              </div>
              
              <h1 style="color: #1a1a1a; font-size: 24px; margin-bottom: 20px; text-align: center;">
                Olá, ${name}! 👋
              </h1>
              
              <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Recebemos seu interesse em conhecer a <strong>Grow Up - Bilingual School</strong>!
              </p>
              
              <div style="background-color: #f9fafb; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
                <h3 style="color: #1a1a1a; font-size: 16px; margin-bottom: 15px;">Resumo da sua solicitação:</h3>
                <p style="color: #666; margin: 8px 0;"><strong>Idade da criança:</strong> ${childAge}</p>
                <p style="color: #666; margin: 8px 0;"><strong>Período de interesse:</strong> ${preferredPeriod}</p>
              </div>
              
              <p style="color: #666; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Nossa equipe entrará em contato em breve pelo WhatsApp para agendar sua visita gratuita à nossa escola.
              </p>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="https://wa.me/5511939466440?text=${encodeURIComponent(`Olá! Sou ${name} e gostaria de agendar uma visita.`)}" 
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
      }),

      // Email to Commercial Team
      resend.emails.send({
        from: "Site Grow Up <site@growupescola.com.br>",
        to: ["contato@growupescola.com.br"],
        subject: `🎯 Novo Lead - ${name}`,
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 16px; margin-top: 20px; margin-bottom: 20px;">
              <div style="background-color: #EF4444; color: white; padding: 20px; border-radius: 12px; margin-bottom: 30px; text-align: center;">
                <h1 style="margin: 0; font-size: 24px;">🎯 Novo Lead do Site!</h1>
              </div>
              
              <h2 style="color: #1a1a1a; font-size: 20px; margin-bottom: 20px;">Dados do Interessado:</h2>
              
              <div style="background-color: #f9fafb; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>👤 Nome:</strong> ${name}
                </p>
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>📱 Telefone:</strong> ${formattedPhone}
                </p>
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>✉️ E-mail:</strong> ${email}
                </p>
                <hr style="border: none; border-top: 1px solid #ddd; margin: 15px 0;">
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>👶 Idade da criança:</strong> ${childAge}
                </p>
                <p style="color: #1a1a1a; margin: 10px 0; font-size: 16px;">
                  <strong>🕐 Período:</strong> ${preferredPeriod}
                </p>
              </div>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="https://wa.me/${whatsappPhone}?text=${encodeURIComponent(`Olá ${name}! Somos da Grow Up - Bilingual School. Recebemos seu interesse em conhecer nossa escola. Podemos agendar uma visita?`)}" 
                   style="display: inline-block; background-color: #25D366; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600; margin-right: 10px;">
                  💬 Contatar via WhatsApp
                </a>
              </div>
              
              <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
              
              <p style="color: #999; font-size: 12px; text-align: center;">
                Lead recebido em ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}
              </p>
            </div>
          </body>
          </html>
        `,
      }),
    ]);

    console.log("Lead email sent:", leadEmailResult);
    console.log("Commercial email sent:", commercialEmailResult);

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "E-mails enviados com sucesso" 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-lead-emails function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
