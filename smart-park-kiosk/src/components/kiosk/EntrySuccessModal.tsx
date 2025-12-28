import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ParkingSession } from '@/types/kiosk';
import { CheckCircle, Clock, Hash, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

interface EntrySuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: ParkingSession | null;
}

export function EntrySuccessModal({ isOpen, onClose, session }: EntrySuccessModalProps) {
  if (!session) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-2 border-primary/30 max-w-md p-0 overflow-hidden" hideCloseButton>
        {/* Success Header */}
        <div className="bg-primary/10 p-6 text-center border-b border-primary/20">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center glow-green animate-pulse-glow">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-primary text-glow-green">GİRİŞ BAŞARILI</h2>
          <p className="text-muted-foreground mt-1">Araç park alanına alındı</p>
        </div>

        {/* Session Details */}
        <div className="p-6 space-y-4">
          {/* Plate */}
          <div className="bg-secondary/50 rounded-lg p-4 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Plaka</p>
            <p className="text-2xl font-mono font-bold text-foreground tracking-wider">{session.plate}</p>
          </div>

          {/* Session Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Hash className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Session ID</span>
              </div>
              <p className="font-mono font-semibold text-foreground">{session.sessionId}</p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Giriş Saati</span>
              </div>
              <p className="font-mono font-semibold text-foreground">
                {format(session.entryTime, 'HH:mm:ss', { locale: tr })}
              </p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="p-6 pt-0">
          <Button
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={onClose}
          >
            <X className="w-5 h-5 mr-2" />
            KAPAT
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
