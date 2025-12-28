import { Button } from '@/components/ui/button';
import { VehicleInfo } from '@/types/kiosk';
import { LogIn, LogOut, Loader2, AlertCircle } from 'lucide-react';

interface ActionButtonsProps {
  vehicle: VehicleInfo;
  isLoading: boolean;
  onStartParking: () => void;
  onEndParking: () => void;
}

export function ActionButtons({ vehicle, isLoading, onStartParking, onEndParking }: ActionButtonsProps) {
  // If inside parking, show Exit button (red)
  if (vehicle.isInParking) {
    return (
      <div className="animate-slide-up">
        <Button
          variant="kioskExit"
          size="xl"
          className="w-full h-24 text-2xl"
          onClick={onEndParking}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-8 h-8 animate-spin" />
          ) : (
            <>
              <LogOut className="w-8 h-8 mr-3" />
              ÇIKIŞ YAP
            </>
          )}
        </Button>
      </div>
    );
  }

  // If not inside and has active card, show Entry button (green)
  if (vehicle.hasActiveCard) {
    return (
      <div className="animate-slide-up">
        <Button
          variant="kioskEntry"
          size="xl"
          className="w-full h-24 text-2xl"
          onClick={onStartParking}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-8 h-8 animate-spin" />
          ) : (
            <>
              <LogIn className="w-8 h-8 mr-3" />
              GİRİŞ YAP
            </>
          )}
        </Button>
      </div>
    );
  }

  // If no active card, show disabled button with warning message
  return (
    <div className="animate-slide-up space-y-4">
      <Button
        variant="kioskAction"
        size="xl"
        className="w-full h-24 text-2xl opacity-50 cursor-not-allowed"
        disabled
      >
        <LogIn className="w-8 h-8 mr-3" />
        GİRİŞ YAP
      </Button>
      
      {vehicle.message && (
        <div className="bg-destructive/10 border-2 border-destructive/30 rounded-xl p-4 flex items-center gap-3 animate-fade-in">
          <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0" />
          <p className="text-destructive font-medium">{vehicle.message}</p>
        </div>
      )}
    </div>
  );
}
