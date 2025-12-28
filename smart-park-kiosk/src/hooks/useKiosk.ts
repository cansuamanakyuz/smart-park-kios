import { useState, useCallback } from 'react';
import { VehicleInfo, Transaction, ParkingSession, LoginResponse, StatusResponse, EntryResponse, ExitResponse } from '@/types/kiosk';

const API_BASE = 'http://localhost:8080/api/kiosk';

export function useKiosk() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentVehicle, setCurrentVehicle] = useState<VehicleInfo | null>(null);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper function to get token
  const getAuthHeader = () => {
    const token = localStorage.getItem('kiosk_token');
    if (!token || token === "null") return {}; 
    
    // Bearer kelimesinden sonra tek bir boşluk olduğundan emin olun
    return { 'Authorization': `Bearer ${token}` };
  };

  const authenticate = useCallback(async (pin: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.token) {
          // KRİTİK DÜZELTME: Token'ı burada kaydediyoruz
          localStorage.setItem('kiosk_token', data.token);
          setIsAuthenticated(true);
          setError(null);
          setIsLoading(false);
          return true;
        }
        throw new Error('Token alınamadı');
      } else {
        const data: LoginResponse = await response.json().catch(() => ({}));
        setError(data.error || 'Geçersiz PIN kodu');
        setIsLoading(false);
        return false;
      }
    } catch (err) {
      setError('Bağlantı hatası');
      setIsLoading(false);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('kiosk_token');
    setIsAuthenticated(false);
    setCurrentVehicle(null);
  }, []);

  const searchVehicle = useCallback(async (plate: string): Promise<VehicleInfo | null> => {
    setIsLoading(true);
    setError(null);

    const normalizedPlate = plate.replace(/\s/g, '').toUpperCase();

    try {
      const response = await fetch(`${API_BASE}/status/${normalizedPlate}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader()
        },
      });

      if (response.status === 401) {
        logout();
        setError("Oturum süresi doldu");
        return null;
      }

      const data: StatusResponse = await response.json();
      setIsLoading(false);

      // Backend'den gelen veri yapısına göre düzenlendi
      if (response.ok) {
        // Eğer backend veriyi direkt data olarak dönüyorsa (success sarmalayıcısı yoksa)
        const vehicleData = (data as any).success ? (data as any).data : data;
        setCurrentVehicle(vehicleData);
        return vehicleData;
      } else {
        setError('Araç bilgisi alınamadı');
        setCurrentVehicle(null);
        return null;
      }
    } catch (err) {
      setError('Bağlantı hatası');
      setIsLoading(false);
      setCurrentVehicle(null);
      return null;
    }
  }, [logout]);

  const startParking = useCallback(async (plate: string): Promise<ParkingSession | null> => {
    setIsLoading(true);
    setError(null);
    const normalizedPlate = plate.replace(/\s/g, '').toUpperCase();

    try {
      const response = await fetch(`${API_BASE}/enter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader()
        },
        body: JSON.stringify({ plate: normalizedPlate }),
      });

      const data: EntryResponse = await response.json();
      setIsLoading(false);

      if (response.ok) {
        // Backend EnterResult record'una göre eşleme
        const sessionData = (data as any).success ? (data as any).data : data;
        const session: ParkingSession = {
          sessionId: sessionData.sessionId,
          plate: plate,
          entryTime: new Date(),
        };

        setRecentTransactions(prev => [{
          id: `TRX-${Date.now()}`,
          plate: plate,
          type: 'entry',
          timestamp: new Date(),
        }, ...prev].slice(0, 5));
        
        if (currentVehicle) setCurrentVehicle({ ...currentVehicle, isInParking: true });
        return session;
      } else {
        setError('Giriş işlemi başarısız');
        return null;
      }
    } catch (err) {
      setError('Bağlantı hatası');
      setIsLoading(false);
      return null;
    }
  }, [currentVehicle]);

  const endParking = useCallback(async (plate: string): Promise<ParkingSession | null> => {
    setIsLoading(true);
    setError(null);
    const normalizedPlate = plate.replace(/\s/g, '').toUpperCase();

    try {
      const response = await fetch(`${API_BASE}/exit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader()
        },
        body: JSON.stringify({ plate: normalizedPlate }),
      });

      const data: ExitResponse = await response.json();
      setIsLoading(false);

      if (response.ok) {
        const exitData = (data as any).success ? (data as any).data : data;
        const session: ParkingSession = {
          sessionId: exitData.sessionId || `EXIT-${Date.now()}`,
          plate: plate,
          entryTime: new Date(), 
          exitTime: new Date(),
          totalMinutes: exitData.debit?.durationMinutes || 0,
          deductedBalance: exitData.debit?.debitedMinutes || 0,
          overageFee: exitData.feeCents ? exitData.feeCents / 100 : 0,
        };

        setRecentTransactions(prev => [{
          id: `TRX-${Date.now()}`,
          plate: plate,
          type: 'exit',
          timestamp: new Date(),
        }, ...prev].slice(0, 5));
        
        if (currentVehicle) setCurrentVehicle({ ...currentVehicle, isInParking: false });
        return session;
      } else {
        setError('Çıkış işlemi başarısız');
        return null;
      }
    } catch (err) {
      setError('Bağlantı hatası');
      setIsLoading(false);
      return null;
    }
  }, [currentVehicle]);

  return {
    isAuthenticated,
    currentVehicle,
    recentTransactions,
    isLoading,
    error,
    authenticate,
    logout,
    searchVehicle,
    startParking,
    endParking,
    clearVehicle: () => { setCurrentVehicle(null); setError(null); },
  };
}