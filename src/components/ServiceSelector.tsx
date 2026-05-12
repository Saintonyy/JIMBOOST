import * as React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Target, 
  Gamepad2, 
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  X
} from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { cn } from '@/src/lib/utils';
import { useUIStore } from '@/src/store/uiStore';

const SERVICES = [
  {
    id: 'competitive',
    title: 'Competitive Boost',
    desc: 'Climb the competitive ladder with our pro players.',
    icon: Trophy,
    priceRange: '€14.99 - €459.99',
    tag: 'MOST POPULAR'
  },
  {
    id: 'placement',
    title: 'Unranked to Ranked',
    desc: 'Win your placements and get the rank you deserve.',
    icon: Target,
    priceRange: '€24.99 - €89.99',
  },
  {
    id: 'act',
    title: 'Act Rank Boost',
    desc: 'Climb and secure your border before the act ends.',
    icon: Gamepad2,
    priceRange: '€19.99 - €299.99',
  }
];

export function ServiceSelector() {
  const { setOrderStep, setIsOrdering, setSelectedService, selectedService } = useUIStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsOrdering(false)}
            className="w-10 h-10 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-text-2"
          >
            <X size={18} />
          </button>
          <div>
            <h2 className="font-display font-bold text-lg uppercase tracking-tight">Select Service</h2>
            <p className="text-jb-text-3 text-[10px] font-mono tracking-widest uppercase">Step 1 // Choose Type</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          const isSelected = selectedService === service.id;

          return (
            <Card 
              key={service.id}
              onClick={() => setSelectedService(service.id)}
              className={cn(
                "cursor-pointer p-6 transition-all duration-300 relative group",
                isSelected ? "border-jb-red/50 bg-jb-red/5 ring-1 ring-jb-red/20 shadow-xl shadow-jb-red/10" : "hover:border-white/30"
              )}
            >
              {service.tag && (
                <div className="absolute -top-3 right-6 px-3 py-1 bg-jb-red text-[8px] font-black text-white rounded-full tracking-[0.2em] uppercase shadow-[0_0_15px_rgba(232,57,58,0.5)]">
                  {service.tag}
                </div>
              )}
              
              <div className="flex items-start gap-5">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500",
                  isSelected ? "bg-jb-red text-white shadow-[0_0_20px_rgba(232,57,58,0.4)]" : "bg-white/5 text-jb-text-2 group-hover:bg-white/10 group-hover:text-jb-text"
                )}>
                  <Icon size={28} />
                </div>
                <div className="flex-1 space-y-1.5">
                  <h3 className={cn(
                    "font-bold text-sm uppercase tracking-wider",
                    isSelected ? "text-jb-red" : "text-jb-text"
                  )}>
                    {service.title}
                  </h3>
                  <p className="text-xs text-jb-text-2 leading-relaxed">
                    {service.desc}
                  </p>
                  <div className="pt-3 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-jb-text-3 tracking-tight">Starts at <span className="text-jb-teal font-bold">{service.priceRange.split(' - ')[0]}</span></span>
                    <div className={cn(
                      "w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center",
                      isSelected ? "border-jb-red bg-jb-red shadow-[0_0_8px_rgba(232,57,58,0.4)]" : "border-white/10"
                    )}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full"/>}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="pt-4">
        <Button 
          disabled={!selectedService}
          className="w-full h-14"
          onClick={() => setOrderStep(2)}
        >
          Select Details
          <ChevronRight size={18} className="ml-2" />
        </Button>
      </div>

      <Card variant="inset" className="border-dashed border-jb-border/50 p-6 flex flex-col items-center gap-3 text-center">
        <ShieldCheck className="text-jb-success opacity-50" size={32} />
        <div className="space-y-1">
          <p className="text-[10px] font-black tracking-[0.2em] uppercase text-jb-success/80">Secure Escrow</p>
          <p className="text-[11px] text-jb-text-3 leading-relaxed">
            Your payment is held securely and only released to the booster upon successful completion.
          </p>
        </div>
      </Card>
    </div>
  );
}
