import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { abrirPreferenciasCookies } from '@/lib/cookies';
import { WaveDivider } from '@/components/shared/WaveDivider';

const footerLinks = {
  ciclos: [
    { name: 'Baby (Berçário)', href: '/bercario' },
    { name: 'Kids (Educação Infantil)', href: '/educacao-infantil' },
    { name: 'Grade (Fundamental 1)', href: '/fundamental' },
  ],
  institucional: [
    { name: 'Metodologia', href: '/metodologia' },
    { name: 'Estrutura', href: '/estrutura' },
    { name: 'Sobre Nós', href: '/sobre' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contato', href: '/contato' },
  ],
  legal: [
    { name: 'Política de Privacidade', href: '/politica-de-privacidade' },
    { name: 'Termos de Uso', href: '/termos-de-uso' },
  ],
};

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/growupescola', icon: Instagram },
  { name: 'Facebook', href: 'https://facebook.com/growupescola', icon: Facebook },
];

export function Footer() {
  return (
    <>
      <WaveDivider color="blue" />
      <footer className="section-blue">
        {/* Main Footer */}
        <div className="container-custom py-12 lg:py-16">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Contato */}
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
                Contato
              </h3>
              
              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="text-muted-foreground">
                    R. Japão, 1058 – Jd. Santo Antônio<br />
                    Santo André – SP
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                  <a href="tel:+551149961437" className="text-muted-foreground hover:text-primary transition-colors">
                    (11) 4996-1437
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                  <a href="mailto:contato@growupescola.com.br" className="text-muted-foreground hover:text-primary transition-colors">
                    contato@growupescola.com.br
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110"
                    aria-label={social.name}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navegação - Ciclos + Institucional */}
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
                Ciclos
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.ciclos.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-foreground">
                Institucional
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.institucional.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Horários + Legal */}
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
                Horários
              </h3>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p>Segunda a Sexta</p>
                <p className="font-semibold text-foreground">Escola aberta das 6h30 às 19h</p>
                <p>Período integral das 7h às 19h</p>
              </div>

              <h3 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-foreground">
                Legal
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={abrirPreferenciasCookies}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    Preferências de cookies
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50">
          <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
            <p className="text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Grow Up Escola Bilíngue. Todos os direitos reservados.
            </p>
            <p className="text-center text-sm text-muted-foreground">
              CNPJ: 28.078.993/0001-33 | Autorização SEE/SP
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
