import { Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScheduleModal } from '@/contexts/ScheduleModalContext';

const whatsappNumber = '5511978663957';
const whatsappMessage = 'Olá! Vim pelo site e gostaria de saber mais sobre a Grow Up - Bilingual School.';

export function BottomActionBar() {
  const { openModal } = useScheduleModal();
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="glass border-t border-border/50 px-4 py-3 safe-area-bottom">
        <div className="flex gap-3">
          {/* Primary CTA - Agendar Visita */}
          <Button 
            className="btn-cta-primary flex-1 h-12 text-base active:scale-98"
            onClick={() => openModal()}
          >
            <Calendar className="h-5 w-5" />
            Agendar Visita
          </Button>

          {/* Secondary CTA - WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button 
              variant="outline" 
              className="w-full h-12 text-base border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white active:scale-98"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
