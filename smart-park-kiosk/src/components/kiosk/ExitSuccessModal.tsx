import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ParkingSession } from '@/types/kiosk';
import { CheckCircle, Clock, Timer, Wallet, AlertTriangle, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

interface ExitSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: ParkingSession | null;
}

export function ExitSuccessModal({ isOpen, onClose, session }: ExitSuccessModalProps) {
  if (!session) return null;

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours} saat ${mins} dk`;
    }
    return `${mins} dk`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-2 border-destructive/30 max-w-md p-0 overflow-hidden" hideCloseButton>
        {/* Success Header */}
        <div className="bg-destructive/10 p-6 text-center border-b border-destructive/20">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center glow-red animate-pulse-glow">
            <CheckCircle className="w-10 h-10 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold text-destructive text-glow-red">ÇIKIŞ BAŞARILI</h2>
          <p className="text-muted-foreground mt-1">Araç park alanından çıkarıldı</p>
        </div>

        {/* Session Details */}
        <div className="p-6 space-y-4">
          {/* Plate */}
          <div className="bg-secondary/50 rounded-lg p-4 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Plaka</p>
            <p className="text-2xl font-mono font-bold text-foreground tracking-wider">{session.plate}</p>
          </div>

          {/* Time Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Giriş</span>
              </div>
              <p className="font-mono font-semibold text-foreground">
                {format(session.entryTime, 'HH:mm', { locale: tr })}
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Çıkış</span>
              </div>
              <p className="font-mono font-semibold text-foreground">
                {session.exitTime && format(session.exitTime, 'HH:mm', { locale: tr })}
              </p>
            </div>
          </div>

          {/* Duration & Balance */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Timer className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Toplam Süre</span>
              </div>
              <p className="font-mono font-bold text-foreground text-lg">
                {session.totalMinutes && formatDuration(session.totalMinutes)}
              </p>
            </div>

            <div className="bg-secondary/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Wallet className="w-4 h-4" />
                <span className="text-xs uppercase tracking-wider">Düşülen</span>
              </div>
              <p className="font-mono font-bold text-primary text-lg">
                {session.deductedBalance} dk
              </p>
            </div>
          </div>

          {/* Overage Fee Warning */}
          {session.overageFee && session.overageFee > 0 && (
            <div className="bg-destructive/10 border-2 border-destructive/30 rounded-lg p-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="text-xs text-destructive uppercase tracking-wider font-semibold">Aşım Ücreti</p>
                  <p className="text-xl font-mono font-bold text-destructive">
                    +{session.overageFee} ₺
                  </p>
                </div>
              </div>
            </div>
          )}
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
