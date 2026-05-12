import * as React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { cn } from '@/src/lib/utils';
import { useUIStore } from '@/src/store/uiStore';
import { Rank } from '@/src/types';

const RANKS: Rank[] = [
  'Iron', 'Bronze', 'Silver', 'Gold', 
  'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'
];

export function RankSelector() {
  const { setOrderStep, currentRank, targetRank, setCurrentRank, setTargetRank } = useUIStore();

  const currentIndex = RANKS.indexOf(currentRank as Rank);
  const targetIndex = RANKS.indexOf(targetRank as Rank);

  const calculatePrice = () => {
    const diff = targetIndex - currentIndex;
    if (diff <= 0) return 0;
    return (diff * 25) + 14.99;
  };

  const price = calculatePrice();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <button 
          onClick={() => setOrderStep(1)}
          className="w-10 h-10 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-text-2"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="font-display font-bold text-lg uppercase tracking-tight">Configure Rank</h2>
          <p className="text-jb-text-3 text-[10px] font-mono tracking-widest uppercase">Step 2 // Mission Details</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* From Rank */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-jb-text-3 uppercase tracking-[0.2em] ml-1">Current Rank</label>
          <div className="flex gap-2 overflow-x-auto pb-4 -mx-5 px-5 scrollbar-hide no-scrollbar">
            {RANKS.map((rank) => (
              <button
                key={`from-${rank}`}
                onClick={() => setCurrentRank(rank)}
                className={cn(
                  "flex flex-col items-center gap-2 min-w-[70px] p-3 rounded-2xl border transition-all",
                  currentRank === rank 
                    ? "bg-blue-600/10 border-blue-500 text-blue-400 shadow-lg shadow-blue-500/5" 
                    : "bg-white/5 border-white/10 text-jb-text-3 hover:border-white/30"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                  currentRank === rank ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "bg-black/20"
                )}>
                  <div className="w-5 h-5 bg-current rotate-45 rounded-sm" />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-tighter">{rank}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Target Rank */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-jb-text-3 uppercase tracking-[0.2em] ml-1">Target Rank</label>
          <div className="flex gap-2 overflow-x-auto pb-4 -mx-5 px-5 scrollbar-hide no-scrollbar">
            {RANKS.map((rank, i) => {
              const disabled = i <= currentIndex;
              return (
                <button
                  key={`to-${rank}`}
                  disabled={disabled}
                  onClick={() => setTargetRank(rank)}
                  className={cn(
                    "flex flex-col items-center gap-2 min-w-[70px] p-3 rounded-2xl border transition-all relative",
                    targetRank === rank 
                      ? "bg-jb-red/10 border-jb-red text-jb-red shadow-lg shadow-jb-red/5" 
                      : "bg-jb-surface-2 border-jb-border text-jb-text-3 hover:border-jb-text-2",
                    disabled && "opacity-20 grayscale cursor-not-allowed"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                    targetRank === rank ? "bg-jb-red text-white shadow-[0_0_15px_rgba(232,57,58,0.3)]" : "bg-jb-black/20"
                  )}>
                    <div className="w-5 h-5 bg-current rotate-45 rounded-sm" />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-tighter">{rank}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Summary */}
      <Card variant="elevated" className="border-jb-red/20 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <p className="text-[9px] font-bold text-jb-text-3 uppercase tracking-widest">Calculated Price</p>
            <p className="text-2xl font-display font-black text-jb-text">€{price.toFixed(2)}</p>
          </div>
          <div className="text-right">
             <p className="text-[9px] font-bold text-jb-text-3 uppercase tracking-widest text-jb-teal font-mono">Guaranteed Delivery</p>
             <p className="text-xs font-bold text-jb-text">2-4 Days</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-[10px] text-jb-text-2 font-mono bg-jb-black/40 p-2 rounded border border-jb-border/30">
          <ShieldCheck size={14} className="text-jb-teal" />
          <span>ESCROW PROTECTED // STRIPE VERIFIED</span>
        </div>
      </Card>

      <div className="pt-2">
        <Button 
          disabled={price <= 0}
          className="w-full h-14"
          onClick={() => setOrderStep(3)}
        >
          Confirm Checkout
          <ChevronRight size={18} className="ml-2" />
        </Button>
      </div>
    </div>
  );
}
