import * as React from 'react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Star, 
  Trophy, 
  Users, 
  Zap, 
  Clock,
  Target,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { useUIStore } from '@/src/store/uiStore';
import { cn } from '@/src/lib/utils';

const BOOSTER_DATA = {
  'Apex': {
    name: 'Apex',
    rank: 'Radiant',
    winRate: '98.4%',
    orders: 124,
    rating: 5.0,
    kda: '1.82',
    avgEta: '1.2 Days',
    specialties: ['Duelist', 'Clutch God', 'Fast Pace'],
    bio: 'Professional player with over 3 years of competitive experience. Specializing in high-rank Jett and Reyna carries.',
    reviews: [
      { user: 'Slayer99', rating: 5, comment: 'Insanely fast. Went from Plat 3 to Diamond 2 in one session.', date: '2 days ago' },
      { user: 'GhostWalker', rating: 5, comment: 'Very professional, kept me updated throughout the process.', date: '1 week ago' },
      { user: 'ViperMain', rating: 5, comment: 'Best booster I have used. Clean gameplay and zero losses.', date: '2 weeks ago' },
    ],
    services: [
      { title: 'Rank Boosting', price: 'From €12.50' },
      { title: 'Duo Queue', price: 'From €18.00' },
      { title: 'Calibration', price: '€25.00' },
    ]
  },
  'Nova': {
    name: 'Nova',
    rank: 'Immortal 3',
    winRate: '96.2%',
    orders: 89,
    rating: 4.9,
    kda: '1.65',
    avgEta: '1.5 Days',
    specialties: ['Controller', 'IGL', 'Strategy'],
    bio: 'Tactical specialist. I focus on team play and consistent wins through superior positioning and utility usage.',
    reviews: [
      { user: 'TacticalPanda', rating: 5, comment: 'Nova is a beast. Great comms and learned a lot watching him play.', date: '3 days ago' },
      { user: 'ShadowStep', rating: 4, comment: 'Solid performance. Took slightly longer than expected but got the rank.', date: '1 month ago' },
    ],
    services: [
      { title: 'Rank Boosting', price: 'From €10.00' },
      { title: 'Win Boosting', price: 'From €5.00' },
    ]
  }
};

export function BoosterProfileView() {
  const { selectedBoosterId, setBoosterView } = useUIStore();
  
  const booster = selectedBoosterId ? (BOOSTER_DATA[selectedBoosterId as keyof typeof BOOSTER_DATA] || BOOSTER_DATA['Apex']) : BOOSTER_DATA['Apex'];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setBoosterView(null)}
          className="w-10 h-10 rounded-xl bg-jb-surface-2 border border-jb-border flex items-center justify-center text-jb-text-2 hover:text-jb-red transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <p className="text-[10px] font-black text-jb-text-3 uppercase tracking-[0.2em]">Booster Profile</p>
          <h2 className="font-display font-black text-xl uppercase tracking-wider">{booster.name}</h2>
        </div>
      </div>

      {/* Hero card */}
      <Card variant="elevated" className="p-0 overflow-hidden border-jb-red/20">
        <div className="relative p-6 pt-10 flex flex-col items-center gap-4">
          <div className="absolute top-0 right-0 p-4">
             <div className="flex items-center gap-1.5 px-2 py-1 bg-jb-success/10 border border-jb-success/20 rounded text-jb-success text-[8px] font-black tracking-widest uppercase">
               <ShieldCheck size={10} /> Verified
             </div>
          </div>

          <div className="w-24 h-24 rounded-full border-4 border-jb-red/10 p-1.5 relative overflow-hidden">
             <div className="w-full h-full rounded-full bg-jb-surface-2 flex items-center justify-center text-jb-red font-black text-4xl">
               {booster.name[0]}
             </div>
             <div className="absolute inset-0 bg-jb-red/5 animate-pulse rounded-full pointer-events-none" />
          </div>

          <div className="text-center space-y-1">
             <div className="flex items-center justify-center gap-2">
               <p className="text-xl font-display font-black text-jb-text uppercase tracking-tight">{booster.name}</p>
               <div className="flex items-center gap-0.5 px-2 py-0.5 bg-jb-red/10 border border-jb-red/20 rounded text-jb-red text-[10px] font-black uppercase tracking-tighter">
                 {booster.rank}
               </div>
             </div>
             <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className={cn(i < Math.floor(booster.rating) ? "text-jb-red fill-current" : "text-jb-text-3")} />
                ))}
                <span className="text-xs font-black text-jb-text ml-1">{booster.rating.toFixed(1)}</span>
             </div>
          </div>

          <div className="w-full grid grid-cols-3 gap-2 py-4 border-t border-jb-border">
             <div className="text-center space-y-0.5">
                <p className="text-[8px] text-jb-text-3 font-black uppercase tracking-widest">Win Rate</p>
                <p className="text-sm font-black text-jb-success font-mono">{booster.winRate}</p>
             </div>
             <div className="text-center space-y-0.5 border-x border-jb-border">
                <p className="text-[8px] text-jb-text-3 font-black uppercase tracking-widest">Avg ETA</p>
                <p className="text-sm font-black text-jb-text font-mono">{booster.avgEta}</p>
             </div>
             <div className="text-center space-y-0.5">
                <p className="text-[8px] text-jb-text-3 font-black uppercase tracking-widest">KDA Ratio</p>
                <p className="text-sm font-black text-jb-text font-mono">{booster.kda}</p>
             </div>
          </div>
        </div>
      </Card>

      {/* Specialties */}
      <div className="flex flex-wrap gap-2">
        {booster.specialties.map((spec) => (
          <div key={spec} className="px-3 py-1 bg-jb-surface-2 border border-jb-border rounded-full text-[9px] font-black text-jb-text-2 uppercase tracking-widest">
            [ {spec} ]
          </div>
        ))}
      </div>

      {/* Bio */}
      <div className="space-y-3 px-1">
        <h3 className="font-display font-bold text-[11px] tracking-[0.2em] text-jb-text-3 uppercase border-l-2 border-jb-red pl-3">Operative Bio</h3>
        <p className="text-xs text-jb-text-2 leading-relaxed italic">
          "{booster.bio}"
        </p>
      </div>

      {/* Available Services */}
      <div className="space-y-4">
        <h3 className="font-display font-bold text-[11px] tracking-[0.2em] text-jb-text-3 uppercase border-l-2 border-jb-red pl-3">Signature Modules</h3>
        <div className="grid grid-cols-1 gap-2">
          {booster.services.map((service, i) => (
            <Card key={i} className="p-4 bg-jb-surface-2/40 border-jb-border/60 hover:border-jb-red/30 transition-all flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-jb-black flex items-center justify-center text-jb-text-3 group-hover:text-jb-red transition-colors">
                  <Zap size={16} />
                </div>
                <div>
                  <p className="text-xs font-black text-jb-text uppercase tracking-tight">{service.title}</p>
                  <p className="text-[9px] text-jb-text-3 font-bold uppercase tracking-tighter">Instant Deployment</p>
                </div>
              </div>
              <div className="text-right flex items-center gap-3">
                 <p className="text-xs font-bold text-jb-teal">{service.price}</p>
                 <ChevronRight size={14} className="text-jb-text-3 group-hover:text-jb-red transform group-hover:translate-x-1 transition-all" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Intel (Reviews) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-display font-bold text-[11px] tracking-[0.2em] text-jb-text-3 uppercase border-l-2 border-jb-red pl-3">Field Reports</h3>
          <p className="text-[9px] text-jb-text-3 font-bold uppercase">{booster.reviews.length} Reports</p>
        </div>
        
        <div className="space-y-3">
          {booster.reviews.map((review, i) => (
            <div key={i} className="p-4 bg-jb-surface-2/20 border-l border-jb-border space-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
                 <MessageSquare size={48} />
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-jb-red/20 flex items-center justify-center text-jb-red text-[8px] font-black">
                     {review.user[0]}
                  </div>
                  <span className="text-[10px] font-bold text-jb-text uppercase tracking-tighter">{review.user}</span>
                </div>
                <span className="text-[9px] text-jb-text-3 font-mono">{review.date}</span>
              </div>
              <p className="text-[11px] text-jb-text-2 leading-tight italic">
                "{review.comment}"
              </p>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={8} className={cn(j < review.rating ? "text-jb-red fill-current" : "text-jb-text-3")} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button variant="primary" className="w-full h-14 jb-red-glow">
        <Target size={18} className="mr-2" />
        Select Operative
      </Button>
    </div>
  );
}
