import { VehicleInfo } from '@/types/kiosk';
import { Car, User, Package, Clock, MapPin, CreditCard } from 'lucide-react';

interface VehicleCardProps {
  vehicle: VehicleInfo;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const packageLabels = {
    daily: 'Günlük Paket',
    unlimited: 'Sınırsız Paket',
  };

  return (
    <div className="bg-card border-2 border-border rounded-xl p-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
            <Car className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Araç Bilgisi</h3>
            <p className="text-2xl font-mono font-bold text-foreground tracking-wider">{vehicle.plate}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Card Status Badge */}
          <div className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
            vehicle.hasActiveCard 
              ? 'bg-primary/20 text-primary border border-primary/30' 
              : 'bg-destructive/20 text-destructive border border-destructive/30'
          }`}>
            <div className="flex items-center gap-1.5">
              <CreditCard className="w-3 h-3" />
              {vehicle.hasActiveCard ? 'AKTİF KART' : 'KART YOK'}
            </div>
          </div>
          {/* Location Status Badge */}
          <div className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${
            vehicle.isInParking 
              ? 'bg-primary/20 text-primary border border-primary/30' 
              : 'bg-secondary text-muted-foreground border border-border'
          }`}>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {vehicle.isInParking ? 'İÇERİDE' : 'DIŞARIDA'}
            </div>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Owner */}
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <User className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wider">Araç Sahibi</span>
          </div>
          <p className="text-foreground font-semibold truncate">{vehicle.ownerName}</p>
        </div>

        {/* Package Type */}
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Package className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wider">Paket Tipi</span>
          </div>
          <p className={`font-semibold ${
            vehicle.packageType === 'unlimited' ? 'text-primary' : 'text-warning'
          }`}>
            {packageLabels[vehicle.packageType]}
          </p>
        </div>

        {/* Remaining Minutes */}
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wider">Kalan Süre</span>
          </div>
          <p className={`font-semibold font-mono ${
            vehicle.packageType === 'unlimited' 
              ? 'text-primary' 
              : vehicle.remainingMinutes < 30 
                ? 'text-destructive' 
                : 'text-foreground'
          }`}>
            {vehicle.packageType === 'unlimited' ? '∞' : `${vehicle.remainingMinutes} dk`}
          </p>
        </div>
      </div>
    </div>
  );
}
