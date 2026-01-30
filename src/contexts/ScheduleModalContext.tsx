import { createContext, useContext, useState, ReactNode } from 'react';

interface ScheduleModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ScheduleModalContext = createContext<ScheduleModalContextType | undefined>(undefined);

export function ScheduleModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <ScheduleModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </ScheduleModalContext.Provider>
  );
}

export function useScheduleModal() {
  const context = useContext(ScheduleModalContext);
  if (context === undefined) {
    throw new Error('useScheduleModal must be used within a ScheduleModalProvider');
  }
  return context;
}
