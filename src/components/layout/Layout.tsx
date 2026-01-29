import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppFloat } from '../shared/WhatsAppFloat';
import { BottomActionBar } from '../shared/BottomActionBar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {/* pt-14 mobile (56px header), pt-20 desktop (80px header) */}
      {/* pb-24 mobile for BottomActionBar, pb-0 desktop */}
      <main className="flex-1 pt-14 lg:pt-20 pb-24 md:pb-0">
        {children}
      </main>
      <Footer />
      {/* WhatsApp float hidden on mobile (BottomActionBar handles it) */}
      <div className="hidden md:block">
        <WhatsAppFloat />
      </div>
      {/* Fixed bottom action bar for mobile only */}
      <BottomActionBar />
    </div>
  );
}
