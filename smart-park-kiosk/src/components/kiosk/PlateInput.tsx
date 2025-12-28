import { useState, useCallback, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Loader2 } from 'lucide-react';

interface PlateInputProps {
  onSearch: (plate: string) => Promise<void>;
  onClear: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export function PlateInput({ onSearch, onClear, isLoading, disabled }: PlateInputProps) {
  const [plate, setPlate] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Format plate: 34 ABC 123
  const formatPlate = useCallback((value: string): string => {
    // Remove all non-alphanumeric characters and convert to uppercase
    const cleaned = value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    
    // Apply format: XX XXX XXX (city code + letters + numbers)
    let formatted = '';
    for (let i = 0; i < cleaned.length && i < 9; i++) {
      if (i === 2 || i === 5) {
        formatted += ' ';
      }
      formatted += cleaned[i];
    }
    
    return formatted;
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPlate(e.target.value);
    setPlate(formatted);
  }, [formatPlate]);

  const handleSearch = useCallback(async () => {
    if (plate.length >= 7) {
      await onSearch(plate);
    }
  }, [plate, onSearch]);

  const handleClear = useCallback(() => {
    setPlate('');
    onClear();
    inputRef.current?.focus();
  }, [onClear]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && plate.length >= 7) {
      handleSearch();
    }
  }, [handleSearch, plate]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="bg-card border-2 border-border rounded-xl p-6 animate-fade-in">
      <label className="block text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">
        Plaka Girin
      </label>
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Input
            ref={inputRef}
            variant="plate"
            value={plate}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="34 ABC 123"
            disabled={disabled || isLoading}
            maxLength={11}
            className="pr-12"
          />
          {plate && (
            <button
              onClick={handleClear}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>
        <Button
          variant="default"
          size="xl"
          onClick={handleSearch}
          disabled={plate.length < 7 || isLoading}
          className="px-8"
        >
          {isLoading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <Search className="w-6 h-6" />
          )}
        </Button>
      </div>
    </div>
  );
}
