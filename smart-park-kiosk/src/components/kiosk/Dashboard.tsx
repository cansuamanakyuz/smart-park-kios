import { useState, useCallback } from 'react';
import { useKiosk } from '@/hooks/useKiosk';
import { ParkingSession } from '@/types/kiosk';
import { PlateInput } from './PlateInput';
import { VehicleCard } from './VehicleCard';
import { ActionButtons } from './ActionButtons';
import { RecentTransactions } from './RecentTransactions';
import { EntrySuccessModal } from './EntrySuccessModal';
import { ExitSuccessModal } from './ExitSuccessModal';
import { Button } from '@/components/ui/button';
import { LogOut, ParkingCircle, Wifi } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const {
    currentVehicle,
    recentTransactions,
    isLoading,
    error,
    searchVehicle,
    startParking,
    endParking,
    clearVehicle,
  } = useKiosk();

  const [entrySession, setEntrySession] = useState<ParkingSession | null>(null);
  const [exitSession, setExitSession] = useState<ParkingSession | null>(null);
  const [showEntryModal, setShowEntryModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const handleSearch = useCallback(async (plate: string) => {
    await searchVehicle(plate);
  }, [searchVehicle]);

  const handleStartParking = useCallback(async () => {
    if (currentVehicle) {
      const session = await startParking(currentVehicle.plate);
      if (session) {
        setEntrySession(session);
        setShowEntryModal(true);
      }
    }
  }, [currentVehicle, startParking]);

  const handleEndParking = useCallback(async () => {
    if (currentVehicle) {
      const session = await endParking(currentVehicle.plate);
      if (session) {
        setExitSession(session);
        setShowExitModal(true);
      }
    }
  }, [currentVehicle, endParking]);

  const handleCloseEntryModal = useCallback(() => {
    setShowEntryModal(false);
    setEntrySession(null);
    clearVehicle();
  }, [clearVehicle]);

  const handleCloseExitModal = useCallback(() => {
    setShowExitModal(false);
    setExitSession(null);
    clearVehicle();
  }, [clearVehicle]);

  return (
    <div className="min-h-screen terminal-grid">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b-2 border-border sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center glow-green">
                <ParkingCircle className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SmartCity Otopark</h1>
                <p className="text-sm text-muted-foreground">Kiosk Operatör Paneli</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-primary text-sm">
                <Wifi className="w-4 h-4" />
                <span className="font-mono">ÇEVRİMİÇİ</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-mono text-foreground">
                  {format(new Date(), 'HH:mm:ss', { locale: tr })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(), 'dd MMMM yyyy', { locale: tr })}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={onLogout}
                className="text-muted-foreground hover:text-destructive hover:border-destructive"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Çıkış
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Plate Input */}
            <PlateInput
              onSearch={handleSearch}
              onClear={clearVehicle}
              isLoading={isLoading}
            />

            {/* Error Message */}
            {error && (
              <div className="bg-destructive/10 border-2 border-destructive/30 rounded-xl p-4 text-center animate-fade-in">
                <p className="text-destructive font-medium">{error}</p>
              </div>
            )}

            {/* Vehicle Info Card */}
            {currentVehicle && (
              <VehicleCard vehicle={currentVehicle} />
            )}

            {/* Action Buttons */}
            {currentVehicle && (
              <ActionButtons
                vehicle={currentVehicle}
                isLoading={isLoading}
                onStartParking={handleStartParking}
                onEndParking={handleEndParking}
              />
            )}

            {/* Empty State */}
            {!currentVehicle && !error && (
              <div className="bg-card border-2 border-dashed border-border rounded-xl p-12 text-center animate-fade-in">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                  <ParkingCircle className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Araç Sorgula</h3>
                <p className="text-muted-foreground">
                  Yukarıdaki alana plaka girerek araç bilgilerini sorgulayın
                </p>
              </div>
            )}
          </div>

          {/* Right Column - Recent Transactions */}
          <div className="lg:col-span-1">
            <RecentTransactions transactions={recentTransactions} />
          </div>
        </div>
      </main>

      {/* Modals */}
      <EntrySuccessModal
        isOpen={showEntryModal}
        onClose={handleCloseEntryModal}
        session={entrySession}
      />

      <ExitSuccessModal
        isOpen={showExitModal}
        onClose={handleCloseExitModal}
        session={exitSession}
      />
    </div>
  );
}
