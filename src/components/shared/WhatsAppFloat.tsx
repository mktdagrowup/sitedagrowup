import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Calendar, HelpCircle } from 'lucide-react';

const whatsappNumber = '5511939466440';

const options = [
  {
    label: 'Agendar visita',
    message: 'Olá! Vim pelo site e quero agendar uma visita à Grow Up - Bilingual School. Podem me ajudar?',
    icon: Calendar,
  },
  {
    label: 'Tirar dúvidas',
    message: 'Olá, estou no site e gostaria de saber mais sobre a Grow Up - Bilingual School.',
    icon: HelpCircle,
  },
];

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOptionClick = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 mb-2 w-72"
          >
            <div className="rounded-xl border bg-card p-3 shadow-lg">
              <p className="px-2 py-2 font-medium text-foreground">
                Como podemos ajudar?
              </p>
              <p className="px-2 pb-2 text-sm text-muted-foreground">
                Escolha uma opção para iniciar a conversa
              </p>
              {options.map((option) => (
                <button
                  key={option.label}
                  onClick={() => handleOptionClick(option.message)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition-colors hover:bg-secondary"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/10">
                    <option.icon className="h-5 w-5 text-[#25D366]" />
                  </div>
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="whatsapp-float"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? 'Fechar opções do WhatsApp' : 'Abrir opções do WhatsApp'}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="h-6 w-6" />
            </motion.div>
          ) : (
            <motion.div
              key="whatsapp"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="h-6 w-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
