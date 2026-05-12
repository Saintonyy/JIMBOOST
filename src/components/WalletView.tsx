import * as React from 'react';
import { 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft,
  Search,
  Bell,
  CreditCard,
  Settings,
  ChevronRight
} from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';

const TRANSACTIONS = [
  { id: 1, type: 'Boost Order Payment', amount: -149.99, date: 'May 18, 2024', time: '14:32', icon: ArrowUpRight },
  { id: 2, type: 'Funds Added', amount: 100.00, date: 'May 17, 2024', time: '10:21', icon: ArrowDownLeft },
  { id: 3, type: 'Boost Order Payment', amount: -89.99, date: 'May 15, 2024', time: '16:45', icon: ArrowUpRight },
  { id: 4, type: 'Refund', amount: 60.00, date: 'May 12, 2024', time: '11:08', icon: ArrowDownLeft },
];

import { useAuth } from '@/src/components/AuthWrapper';

export function WalletView() {
  const { profile } = useAuth();
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-black text-xl uppercase tracking-wider">Wallet</h2>
        <button className="w-10 h-10 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-text-2">
          <Bell size={18} />
        </button>
      </div>

      <Card variant="elevated" className="p-6 bg-gradient-to-br from-jb-surface-2 to-jb-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <CreditCard size={120} />
        </div>
        <div className="relative space-y-4">
          <div className="space-y-1">
             <p className="text-[10px] font-black text-jb-text-3 uppercase tracking-widest opacity-60">Available Balance</p>
             <h3 className="text-3xl font-display font-black text-jb-text">€{(profile?.balance || 0).toFixed(2)}</h3>
          </div>
          <Button className="w-full h-12 bg-jb-red text-white" variant="primary">
            <Plus size={18} className="mr-2" strokeWidth={3} />
            Add Funds
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-[11px] tracking-[0.2em] text-jb-text-3 uppercase">Transactions</h3>
          <button className="text-jb-red text-[10px] font-black tracking-widest uppercase hover:underline">View All</button>
        </div>

        <div className="space-y-2">
          {TRANSACTIONS.map((tx) => {
            const Icon = tx.icon;
            const isNegative = tx.amount < 0;
            return (
              <div key={tx.id} className="flex items-center gap-4 p-4 rounded-xl bg-jb-surface-2/40 border border-jb-border/60">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  isNegative ? "bg-jb-error/10 text-jb-error" : "bg-jb-success/10 text-jb-success"
                )}>
                  <Icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-jb-text">{tx.type}</p>
                  <p className="text-[9px] text-jb-text-3 font-mono">{tx.date} • {tx.time}</p>
                </div>
                <div className={cn(
                  "text-sm font-black font-mono",
                  isNegative ? "text-jb-error" : "text-jb-success"
                )}>
                  {isNegative ? '' : '+'}{tx.amount.toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
         <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-[11px] tracking-[0.2em] text-jb-text-3 uppercase">Payment Methods</h3>
          <button className="text-jb-red text-[10px] font-black tracking-widest uppercase hover:underline">Manage</button>
        </div>
        <Card className="flex items-center justify-between bg-jb-surface-2/40 border-jb-border/60">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black/40 border border-jb-border rounded-lg flex items-center justify-center text-jb-text">
                 <CreditCard size={18} />
              </div>
              <div>
                 <p className="text-xs font-bold">VISA **** 4242</p>
                 <span className="text-[9px] font-bold text-jb-success bg-jb-success/10 px-1.5 py-0.5 rounded tracking-tighter uppercase">Default</span>
              </div>
           </div>
           <ChevronRight size={18} className="text-jb-text-3" />
        </Card>
        <button className="w-full flex items-center justify-center gap-2 py-4 border border-dashed border-jb-border rounded-xl text-jb-text-3 hover:text-jb-text-2 transition-colors">
           <Plus size={16} />
           <span className="text-[10px] font-bold tracking-widest uppercase">Add Payment Method</span>
        </button>
      </div>
    </div>
  );
}
