import { createContext, useContext, useState, ReactNode } from 'react';

interface WhatsAppMenuContextType {
  isOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
}

const WhatsAppMenuContext = createContext<WhatsAppMenuContextType | undefined>(undefined);

export function WhatsAppMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <WhatsAppMenuContext.Provider
      value={{ isOpen, openMenu: () => setIsOpen(true), closeMenu: () => setIsOpen(false) }}
    >
      {children}
    </WhatsAppMenuContext.Provider>
  );
}

export function useWhatsAppMenu() {
  const context = useContext(WhatsAppMenuContext);
  if (context === undefined) {
    throw new Error('useWhatsAppMenu must be used within a WhatsAppMenuProvider');
  }
  return context;
}
