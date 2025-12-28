// Types for the Kiosk application

export interface VehicleInfo {
  plate: string;
  ownerName: string;
  packageType: 'daily' | 'unlimited';
  remainingMinutes: number;
  isInParking: boolean;
  hasActiveCard: boolean;
  message?: string;
  cardId?: string;
}

export interface ParkingSession {
  sessionId: string;
  plate: string;
  entryTime: Date;
  exitTime?: Date;
  totalMinutes?: number;
  deductedBalance?: number;
  overageFee?: number;
}

export interface Transaction {
  id: string;
  plate: string;
  type: 'entry' | 'exit';
  timestamp: Date;
}

export interface KioskState {
  isAuthenticated: boolean;
  currentVehicle: VehicleInfo | null;
  recentTransactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

// API Response types
export interface LoginResponse {
  success: boolean;
  message?: string;
  error?: string;
}

export interface StatusResponse {
  success: boolean;
  data?: VehicleInfo;
  error?: string;
}

export interface EntryResponse {
  success: boolean;
  data?: {
    sessionId: string;
    entryTime: string;
  };
  error?: string;
}

export interface ExitResponse {
  success: boolean;
  data?: {
    sessionId: string;
    exitTime: string;
    totalMinutes: number;
    deductedBalance: number;
    overageFee?: number;
  };
  error?: string;
}
