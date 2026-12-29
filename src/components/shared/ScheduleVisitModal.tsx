import { Calendar } from 'lucide-react';
import { useScheduleModal } from '@/contexts/ScheduleModalContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { VisitForm } from '@/components/shared/VisitForm';
import { etapaPorCaminho } from '@/lib/whatsapp';

export function ScheduleVisitModal() {
  const { isOpen, closeModal } = useScheduleModal();

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent className="w-[calc(100%-1.25rem)] max-h-[90dvh] overflow-y-auto p-0 gap-0 sm:w-full sm:max-w-[425px]">
        <DialogHeader className="p-6 pb-4 bg-gradient-to-br from-primary/5 to-primary/10 text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-lg">Agende sua visita</DialogTitle>
              <DialogDescription>
                Envie seus dados, a gente chama no WhatsApp e vocês conhecem a escola.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="p-6 pt-4">
          <VisitForm etapa={etapaPorCaminho(window.location.pathname)} onFechar={closeModal} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
