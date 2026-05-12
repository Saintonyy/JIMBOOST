import * as React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Search,
  Star,
  Trophy,
  Users
} from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';
import { useUIStore } from '@/src/store/uiStore';

const BOOSTERS = [
  { name: 'Apex', rank: 'Radiant', winRate: '98%', orders: 124, rating: 5.0 },
  { name: 'Nova', rank: 'Immortal 3', winRate: '96%', orders: 89, rating: 4.9 },
  { name: 'Striker', rank: 'Immortal 2', winRate: '94%', orders: 72, rating: 4.9 },
];

export function BoostersView() {
  const setBoosterView = useUIStore((state) => state.setBoosterView);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-black text-xl uppercase tracking-wider">Boosters</h2>
        <button className="w-10 h-10 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-text-2">
          <Search size={18} />
        </button>
      </div>

      <Card variant="elevated" className="p-6 relative overflow-hidden bg-gradient-to-br from-jb-red/20 to-jb-surface border-jb-red/30 isolation-auto">
        <div className="absolute top-0 right-0 w-32 h-32 bg-jb-red/10 blur-[40px] -mr-16 -mt-16"></div>
        <div className="relative space-y-4">
           <div className="space-y-1">
             <h3 className="text-jb-red font-black text-xs tracking-widest uppercase">Elite Operatives</h3>
             <p className="text-xl font-display font-black leading-tight uppercase">PRO BOOSTERS.<br/>VERIFIED. TRUSTED.</p>
           </div>
           <p className="text-[11px] text-jb-text-2 leading-relaxed max-w-[180px]">
             All boosters are manually vetted for your safety and peak rank performance.
           </p>
           <Button variant="primary" size="sm" className="h-10 px-8">Join the Force</Button>
        </div>
      </Card>

      <div className="space-y-5">
         <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-[11px] tracking-[0.2em] text-jb-text-3 uppercase border-l-2 border-jb-red pl-3">Featured Boosters</h3>
            <button className="text-jb-red text-[10px] font-black tracking-widest uppercase hover:underline">View All</button>
         </div>

         <div className="grid grid-cols-1 gap-4">
            {BOOSTERS.map((booster, i) => (
              <Card key={i} className="flex items-center gap-5 p-5 bg-jb-surface-2/40 border-jb-border/60 group hover:border-jb-red/40 transition-all">
                 <div className="relative">
                    <div className="w-16 h-16 rounded-full border-2 border-jb-red/20 p-1 group-hover:scale-105 transition-transform">
                       <div className="w-full h-full rounded-full bg-jb-surface-2 flex items-center justify-center text-jb-red font-black text-2xl">
                          {booster.name[0]}
                       </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-jb-surface-2 border border-jb-border px-1.5 py-0.5 rounded flex items-center gap-0.5">
                       <Star size={8} className="text-jb-red fill-current" />
                       <span className="text-[9px] font-black">{booster.rating.toFixed(1)}</span>
                    </div>
                 </div>
                 
                 <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                       <div>
                          <p className="font-bold text-sm">{booster.name}</p>
                          <p className="text-[10px] text-jb-red font-mono uppercase tracking-widest">{booster.rank}</p>
                       </div>
                       <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 px-4 text-[9px] font-black"
                        onClick={() => setBoosterView(booster.name)}
                       >
                        Profile
                       </Button>
                    </div>
                    
                    <div className="flex items-center gap-4 text-[8px] font-bold text-jb-text-3 uppercase tracking-tighter pt-2 border-t border-jb-border">
                       <span className="flex items-center gap-1"><Users size={10} /> {booster.orders} Orders</span>
                       <span className="flex items-center gap-1 text-jb-success"><ShieldCheck size={10} /> {booster.winRate} WR</span>
                    </div>
                 </div>
              </Card>
            ))}
         </div>
      </div>
    </div>
  );
}
