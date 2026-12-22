import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useWhatsAppMenu } from '@/contexts/WhatsAppMenuContext';

export function WhatsAppFloat() {
  const { openMenu } = useWhatsAppMenu();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.button
        onClick={openMenu}
        className="whatsapp-float"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>
    </div>
  );
}
