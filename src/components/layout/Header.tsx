import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useScheduleModal } from '@/contexts/ScheduleModalContext';
import { useWhatsAppMenu } from '@/contexts/WhatsAppMenuContext';
import logoHorizontal from '@/assets/logo-horizontal.png';

const navigation = [
  {
    name: 'Ciclos',
    href: '#',
    children: [
      { name: 'Baby', href: '/bercario', description: 'Berçário · 1 ano e 3 meses a 2 anos' },
      { name: 'Kids', href: '/educacao-infantil', description: 'Educação Infantil · 2 a 5 anos' },
      { name: 'Grade', href: '/fundamental', description: 'Primary · Fundamental 1' },
    ],
  },
  { name: 'Metodologia', href: '/metodologia' },
  { name: 'Estrutura', href: '/estrutura' },
  { name: 'Sobre', href: '/sobre' },
  { name: 'Blog', href: '/blog' },
];

const contactInfo = {
  phone: '(11) 4996-1437',
  email: 'contato@growupescola.com.br',
  address: 'R. Japão, 1058 – Santo André',
  whatsapp: '5511978663957',
};

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { openModal } = useScheduleModal();
  const { openMenu: openWhatsAppMenu } = useWhatsAppMenu();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass shadow-md border-b border-border/50'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-custom">
          {/* Mobile: 56px height, Desktop: 80px */}
          <div className="flex h-14 lg:h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Link to="/" className="group">
                <img 
                  src={logoHorizontal}
                  alt="Grow Up Bilingual School"
                  className="h-8 lg:h-10 w-auto transition-transform group-hover:scale-105"
                />
              </Link>
              {location.pathname !== '/' && (
                <Link
                  to="/"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  aria-label="Voltar ao início"
                >
                  <Home className="h-4 w-4" />
                </Link>
              )}
            </div>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 lg:flex">
              {navigation.map((item) => (
                <div key={item.name} className="relative">
                  {item.children ? (
                    <button
                      onMouseEnter={() => setOpenDropdown(item.name)}
                      onMouseLeave={() => setOpenDropdown(null)}
                      className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {item.name}
                      <ChevronDown className="h-4 w-4 transition-transform" style={{
                        transform: openDropdown === item.name ? 'rotate(180deg)' : 'none'
                      }} />
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Desktop Dropdown */}
                  {item.children && (
                    <AnimatePresence>
                      {openDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          onMouseEnter={() => setOpenDropdown(item.name)}
                          onMouseLeave={() => setOpenDropdown(null)}
                          className="absolute left-0 top-full w-64 pt-2"
                        >
                          <div className="rounded-2xl border bg-card p-2 shadow-lg">
                            {item.children.map((child) => (
                              <Link
                                key={child.name}
                                to={child.href}
                                className="block rounded-xl px-4 py-3 transition-colors hover:bg-secondary"
                              >
                                <span className="block font-medium text-foreground">
                                  {child.name}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {child.description}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden lg:block">
              <Button 
                className="btn-cta-primary"
                onClick={() => openModal()}
              >
                Agendar Visita
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-secondary lg:hidden active:scale-95"
              aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-sm bg-card shadow-2xl lg:hidden overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex h-14 items-center justify-between border-b px-4">
                <img 
                  src={logoHorizontal}
                  alt="Grow Up"
                  className="h-7 w-auto"
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-secondary active:scale-95"
                  aria-label="Fechar menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="p-4">
                {navigation.map((item) => (
                  <div key={item.name} className="border-b border-border/50 last:border-0">
                    {item.children ? (
                      <>
                        <button
                          onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                          className="flex w-full items-center justify-between py-4 text-left font-medium active:scale-98"
                        >
                          {item.name}
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${
                              openDropdown === item.name ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {openDropdown === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pb-4 pl-4 space-y-1">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.name}
                                    to={child.href}
                                    className="flex items-center justify-between rounded-xl px-4 py-3 bg-muted/50 hover:bg-muted transition-colors active:scale-98"
                                  >
                                    <span className="font-medium">{child.name}</span>
                                    <span className="text-sm text-muted-foreground">{child.description}</span>
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        className="block py-4 font-medium hover:text-primary transition-colors active:scale-98"
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="p-4 border-t border-border/50">
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    className="btn-cta-primary w-full h-12 col-span-2"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openModal();
                    }}
                  >
                    Agendar Visita
                  </Button>
                  <Button
                    variant="outline"
                    className="col-span-2 w-full h-12 border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openWhatsAppMenu();
                    }}
                  >
                    WhatsApp
                  </Button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-4 border-t border-border/50 space-y-3">
                <a href={`tel:${contactInfo.phone.replace(/\D/g, '')}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Phone className="h-4 w-4 text-primary" />
                  {contactInfo.phone}
                </a>
                <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Mail className="h-4 w-4 text-primary" />
                  {contactInfo.email}
                </a>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  {contactInfo.address}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
