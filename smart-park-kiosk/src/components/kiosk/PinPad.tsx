import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Delete, LogIn, Loader2 } from 'lucide-react';

interface PinPadProps {
  onAuthenticate: (pin: string) => Promise<boolean>;
  error?: string | null;
}

export function PinPad({ onAuthenticate, error }: PinPadProps) {
  const [pin, setPin] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleNumberClick = useCallback((num: string) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
      setLocalError(null);
    }
  }, [pin]);

  const handleDelete = useCallback(() => {
    setPin(prev => prev.slice(0, -1));
    setLocalError(null);
  }, []);

  const handleClear = useCallback(() => {
    setPin('');
    setLocalError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (pin.length === 4 && !isLoading) {
      setIsLoading(true);
      const success = await onAuthenticate(pin);
      setIsLoading(false);
      
      if (!success) {
        setLocalError('Geçersiz PIN');
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
        setPin('');
      }
    }
  }, [pin, onAuthenticate, isLoading]);

  const displayError = localError || error;

  return (
    <div className="min-h-screen flex items-center justify-center terminal-grid">
      <div className="bg-card border-2 border-border rounded-2xl p-8 w-full max-w-md animate-scale-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center glow-green">
            <LogIn className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Operatör Girişi</h1>
          <p className="text-muted-foreground">4 haneli PIN kodunuzu girin</p>
        </div>

        {/* PIN Display */}
        <div className={`flex justify-center gap-3 mb-8 ${isShaking ? 'animate-shake' : ''}`}>
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center text-2xl font-mono font-bold transition-all duration-200 ${
                pin.length > index
                  ? 'bg-primary/20 border-primary text-primary'
                  : 'bg-secondary border-border text-muted-foreground'
              }`}
            >
              {pin.length > index ? '●' : ''}
            </div>
          ))}
        </div>

        {/* Error Message */}
        {displayError && (
          <div className="text-center mb-4 text-destructive text-sm font-medium animate-fade-in">
            {displayError}
          </div>
        )}

        {/* NumPad */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <Button
              key={num}
              variant="kioskNumpad"
              size="numpad"
              onClick={() => handleNumberClick(num)}
              className="text-3xl"
              disabled={isLoading}
            >
              {num}
            </Button>
          ))}
          <Button
            variant="kioskNumpad"
            size="numpad"
            onClick={handleClear}
            className="text-lg text-muted-foreground"
            disabled={isLoading}
          >
            SİL
          </Button>
          <Button
            variant="kioskNumpad"
            size="numpad"
            onClick={() => handleNumberClick('0')}
            className="text-3xl"
            disabled={isLoading}
          >
            0
          </Button>
          <Button
            variant="kioskNumpad"
            size="numpad"
            onClick={handleDelete}
            disabled={isLoading}
          >
            <Delete className="w-6 h-6" />
          </Button>
        </div>

        {/* Submit Button */}
        <Button
          variant="kioskEntry"
          size="xl"
          className="w-full"
          onClick={handleSubmit}
          disabled={pin.length !== 4 || isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            'GİRİŞ YAP'
          )}
        </Button>

        {/* Footer */}
        <p className="text-center text-muted-foreground text-xs mt-6">
          SmartCity Otopark Sistemi v1.0
        </p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}
