import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  ciclos: [
    { name: 'Berçário', href: '/bercario' },
    { name: 'Educação Infantil', href: '/educacao-infantil' },
    { name: 'Fundamental I', href: '/fundamental' },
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
  { name: 'Instagram', href: '[Instagram]', icon: Instagram },
  { name: 'Facebook', href: '[Facebook]', icon: Facebook },
  { name: 'YouTube', href: '[YouTube]', icon: Youtube },
];

export function Footer() {
  return (
    <footer className="border-t bg-secondary/30">
      {/* Main Footer */}
      <div className="container-custom section-padding">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Contact */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <span className="font-display text-lg font-bold text-primary-foreground">G</span>
              </div>
              <span className="font-display text-xl font-bold text-foreground">
                Grow Up
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              [Tagline da escola - placeholder para descrição curta sobre a missão e valores]
            </p>
            
            {/* NAP - Name, Address, Phone */}
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-muted-foreground">
                  R. Japão, 1058 – Jd. Santo Antônio<br />
                  Santo André – SP
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="tel:+551149961437" className="text-muted-foreground hover:text-foreground">
                  (11) 4996-1437
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <a href="mailto:contato@growupescola.com.br" className="text-muted-foreground hover:text-foreground">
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
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Ciclos */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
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
          </div>

          {/* Institucional */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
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

          {/* Horários & Legal */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Horários
            </h3>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>Segunda a Sexta</p>
              <p className="font-medium text-foreground">[Horário de funcionamento]</p>
            </div>

            <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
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
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Grow Up Escola Bilíngue. Todos os direitos reservados.
          </p>
          <p className="text-center text-sm text-muted-foreground">
            [CNPJ] | [Autorização MEC/SME]
          </p>
        </div>
      </div>
    </footer>
  );
}
