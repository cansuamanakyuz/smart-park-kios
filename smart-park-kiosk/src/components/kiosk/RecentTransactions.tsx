import { Transaction } from '@/types/kiosk';
import { ArrowDownCircle, ArrowUpCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-card border-2 border-border rounded-xl p-6 animate-fade-in">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Son 5 İşlem
        </h3>
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-sm">Henüz işlem bulunmuyor</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border-2 border-border rounded-xl p-6 animate-fade-in">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
        <Clock className="w-4 h-4" />
        Son 5 İşlem
      </h3>
      <div className="space-y-3">
        {transactions.map((transaction, index) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-3">
              {transaction.type === 'entry' ? (
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <ArrowDownCircle className="w-5 h-5 text-primary" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center">
                  <ArrowUpCircle className="w-5 h-5 text-destructive" />
                </div>
              )}
              <div>
                <p className="font-mono font-semibold text-foreground tracking-wider text-sm">
                  {transaction.plate}
                </p>
                <p className={`text-xs font-medium uppercase ${
                  transaction.type === 'entry' ? 'text-primary' : 'text-destructive'
                }`}>
                  {transaction.type === 'entry' ? 'GİRİŞ' : 'ÇIKIŞ'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-mono text-foreground">
                {format(transaction.timestamp, 'HH:mm', { locale: tr })}
              </p>
              <p className="text-xs text-muted-foreground">
                {format(transaction.timestamp, 'dd MMM', { locale: tr })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
