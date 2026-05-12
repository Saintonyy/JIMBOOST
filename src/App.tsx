import { 
  Home, 
  ListOrdered, 
  Zap, 
  Wallet, 
  User,
  Plus,
  Bell,
  Trophy,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/src/store/uiStore';
import { useAuth } from '@/src/components/AuthWrapper';
import { cn } from '@/src/lib/utils';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { ServiceSelector } from '@/src/components/ServiceSelector';
import { RankSelector } from '@/src/components/RankSelector';
import { Checkout } from '@/src/components/Checkout';
import { OrdersView } from '@/src/components/OrdersView';
import { BoostersView } from '@/src/components/BoostersView';
import { BoosterProfileView } from '@/src/components/BoosterProfileView';
import { WalletView } from '@/src/components/WalletView';
import { ProfileView } from '@/src/components/ProfileView';

const TABS = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'orders', icon: ListOrdered, label: 'Orders' },
  { id: 'boosters', icon: Zap, label: 'Boosters' },
  { id: 'wallet', icon: Wallet, label: 'Wallet' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export default function App() {
  const { activeTab, setActiveTab, isOrdering, setIsOrdering, orderStep, selectedBoosterId } = useUIStore();
  const { user, profile } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-jb-black max-w-md mx-auto relative shadow-2xl overflow-x-hidden border-x border-jb-border">
      {/* Background Glows */}
      {!isOrdering && activeTab === 'home' && (
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[-5%] left-[-10%] w-[80%] h-[40%] bg-jb-red/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[30%] bg-jb-red/5 rounded-full blur-[80px]"></div>
        </div>
      )}

      {/* Header */}
      {!isOrdering && (
        <header className="p-6 pb-4 flex items-center justify-between glass sticky top-0 z-50 border-x-0 border-t-0 shadow-lg shadow-black/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-jb-red rounded-xl flex items-center justify-center font-black text-xl text-white shadow-lg shadow-jb-red/30 transform -rotate-3">
              JB
            </div>
            <div>
              <h1 className="font-display font-black text-lg tracking-wider leading-none uppercase">JIMBOOST</h1>
              <p className="text-jb-text-3 text-[9px] tracking-[0.3em] font-mono mt-1 opacity-60">SYSTEM v1.0 // ACTIVE</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-xl border border-jb-border flex items-center justify-center text-jb-text-2 hover:bg-white/5 transition-colors">
              <MessageSquare size={18} />
            </button>
            <div className="w-10 h-10 rounded-xl border border-jb-border overflow-hidden bg-jb-surface-2 flex items-center justify-center relative">
              {user?.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <User size={18} className="text-jb-text-2" />
              )}
              <div className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-jb-success rounded-full border-2 border-jb-black"></div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={cn("flex-1 p-5", (!isOrdering && !selectedBoosterId) ? "pb-32" : "pb-10")}>
        <AnimatePresence mode="wait">
          {isOrdering ? (
             <motion.div
              key={`order-step-${orderStep}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {orderStep === 1 && <ServiceSelector />}
              {orderStep === 2 && <RankSelector />}
              {orderStep === 3 && <Checkout />}
            </motion.div>
          ) : selectedBoosterId ? (
            <motion.div
              key={`booster-${selectedBoosterId}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <BoosterProfileView />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="space-y-6"
            >
              {activeTab === 'home' && (
                <>
                  {/* User Context */}
                  <div className="flex items-center justify-between px-1">
                    <div>
                      <h3 className="text-jb-text-3 text-[10px] font-bold tracking-[0.2em] uppercase">Welcome Back</h3>
                      <p className="text-xl font-display font-black text-jb-text">{profile?.displayName || 'Operative'}</p>
                    </div>
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-jb-red/10 border border-jb-red/20 rounded text-jb-red text-[9px] font-black tracking-widest uppercase">
                        {profile?.currentRank || 'Unranked'}
                      </div>
                    </div>
                  </div>

                  {/* Promo Card */}
                  <Card variant="elevated" className="overflow-hidden relative p-0 border-jb-red/30 isolation-auto">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-jb-red/10 rounded-full blur-[64px] -mr-24 -mt-24 pointer-events-none"></div>
                    <div className="p-6 relative space-y-5">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                           <span className="w-2 h-2 bg-jb-red rounded-full animate-pulse shadow-[0_0_8px_rgba(232,57,58,0.5)]"></span>
                           <span className="text-jb-red font-black text-[9px] tracking-[0.4em] uppercase">Tactical Advantage</span>
                        </div>
                        <h2 className="font-display font-black text-3xl leading-[0.95] tracking-tight">RANK UP.<br/>WE BOOST.</h2>
                        <p className="text-jb-text-2 text-xs leading-relaxed max-w-[200px]">
                          Professional Valorant boosting. 100% legal, secure, and performance driven.
                        </p>
                      </div>
                      <Button 
                        className="w-full h-14 jb-red-glow" 
                        variant="primary"
                        onClick={() => setIsOrdering(true)}
                      >
                        <Plus size={20} className="mr-2" strokeWidth={3} />
                        New Boost Order
                      </Button>
                    </div>
                  </Card>

                  {/* Why JIMBOOST */}
                  <div className="grid grid-cols-2 gap-3">
                     {[
                       { icon: ShieldCheck, title: 'Secure', label: 'Verified & Private' },
                       { icon: Zap, title: 'Fast', label: 'Pro Teams' },
                     ].map((item) => (
                       <Card key={item.title} className="flex flex-col gap-2 p-4 bg-jb-surface-2/40 border-jb-border/40">
                         <div className="w-8 h-8 rounded-lg bg-jb-red/10 flex items-center justify-center text-jb-red">
                            <item.icon size={16} />
                         </div>
                         <div>
                            <p className="text-xs font-black text-jb-text uppercase tracking-tight">{item.title}</p>
                            <p className="text-[9px] text-jb-text-3 font-bold uppercase tracking-tighter">{item.label}</p>
                         </div>
                       </Card>
                     ))}
                  </div>

                  {/* Active Orders Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-bold text-[11px] tracking-[0.2em] text-jb-text-3 uppercase border-l-2 border-jb-red pl-3">Active Missions</h3>
                      <button 
                        onClick={() => setActiveTab('orders')}
                        className="text-jb-red text-[10px] font-black tracking-widest uppercase hover:underline underline-offset-4"
                      >
                        View Archive
                      </button>
                    </div>
                    
                    <Card variant="default" className="border-jb-border/60 hover:border-jb-red/40 transition-colors group">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-jb-surface-2 flex items-center justify-center text-jb-red">
                              <Trophy size={16} />
                            </div>
                            <div>
                              <p className="text-[10px] font-black text-jb-text tracking-wider uppercase">Competitive Boost</p>
                              <p className="text-[9px] text-jb-text-3 font-mono">ORDER_ID: JB-9942</p>
                            </div>
                          </div>
                          <div className="bg-jb-success/10 text-jb-success text-[8px] font-black px-2 py-0.5 rounded tracking-widest uppercase">
                            In Progress
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <p className="text-[8px] text-jb-text-3 font-black uppercase tracking-widest">Target Rank</p>
                            <p className="text-sm font-black text-jb-text uppercase tracking-tight">Diamond 2 → Ascendant 1</p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-tight">
                            <span className="text-jb-text-3">Mission Progress</span>
                            <span className="text-jb-red">24%</span>
                          </div>
                          <div className="w-full bg-jb-surface-2 h-2 rounded-full overflow-hidden p-[1px] border border-jb-border/50">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '24%' }}
                              className="h-full bg-jb-red rounded-full shadow-[0_0_10px_rgba(232,57,58,0.4)]"
                            />
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                </>
              )}
              {activeTab === 'orders' && <OrdersView />}
              {activeTab === 'boosters' && <BoostersView />}
              {activeTab === 'wallet' && <WalletView />}
              {activeTab === 'profile' && <ProfileView />}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation */}
      {!isOrdering && !selectedBoosterId && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass border-t border-jb-border pb-8 pt-4 px-6 z-50">
          <ul className="flex items-center justify-between">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 transition-all duration-300 relative",
                      isActive ? "text-jb-red" : "text-jb-text-3 hover:text-jb-text-2"
                    )}
                  >
                    <Icon size={isActive ? 24 : 20} strokeWidth={isActive ? 3 : 2} className="transition-all" />
                    <span className={cn(
                      "text-[8px] font-black tracking-[0.2em] uppercase transition-all",
                      isActive ? "opacity-100 mt-1" : "opacity-0 absolute scale-0"
                    )}>
                      {tab.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
