import * as React from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  ArrowLeft,
  CheckCircle2,
  Lock,
  Apple,
  Globe
} from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { cn } from '@/src/lib/utils';
import { useUIStore } from '@/src/store/uiStore';

import { db, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore';
import { useAuth } from '@/src/components/AuthWrapper';

export function Checkout() {
  const { setOrderStep, setIsOrdering, currentRank, targetRank, selectedService } = useUIStore();
  const { user, profile } = useAuth();
  const [status, setStatus] = React.useState<'idle' | 'processing' | 'success'>('idle');
  const [orderId, setOrderId] = React.useState<string>('');

  const calculatePrice = () => {
    // Basic price logic duplication for now (ideally in a shared utility)
    const ranks = ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'];
    const diff = ranks.indexOf(targetRank) - ranks.indexOf(currentRank);
    if (diff <= 0) return 14.99;
    return (diff * 25) + 14.99;
  };

  const price = calculatePrice();

  const handlePay = async () => {
    if (!user) return;
    
    setStatus('processing');
    
    try {
      // 1. Create order in Firestore
      const orderData = {
        userId: user.uid,
        serviceType: selectedService,
        fromRank: currentRank,
        toRank: targetRank,
        status: 'pending',
        price: price,
        progress: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      
      const docRef = await addDoc(collection(db, 'orders'), orderData);
      setOrderId(docRef.id);
      
      // 2. Adjust user balance (simulating payment)
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        balance: increment(-price),
        updatedAt: serverTimestamp()
      });
      
      setStatus('success');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center space-y-6"
      >
        <div className="w-24 h-24 rounded-full bg-jb-success/20 flex items-center justify-center text-jb-success relative">
          <CheckCircle2 size={48} />
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity }}
            className="absolute inset-0 bg-jb-success rounded-full"
          />
        </div>
        <div className="space-y-2">
          <h2 className="font-display font-black text-2xl uppercase tracking-wider">Mission Confirmed</h2>
          <p className="text-jb-text-2 text-sm max-w-[240px] mx-auto leading-relaxed">
            Your boost order has been received. Our top operatives are being assigned.
          </p>
        </div>
        <div className="w-full p-4 bg-jb-surface-2 rounded-xl border border-jb-border space-y-3">
          <div className="flex justify-between text-[10px] font-mono text-jb-text-3">
             <span>ORDER_ID</span>
             <span className="text-jb-text font-bold uppercase truncate ml-4">{orderId}</span>
          </div>
          <div className="flex justify-between text-[10px] font-mono text-jb-text-3">
             <span>PAYMENT</span>
             <span className="text-jb-teal font-bold uppercase">ESCROW HOLD</span>
          </div>
        </div>
        <Button className="w-full h-14" onClick={() => setIsOrdering(false)}>
           Go to Dashboard
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <button 
          onClick={() => setOrderStep(2)}
          className="w-10 h-10 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-text-2"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="font-display font-bold text-lg uppercase tracking-tight">Checkout</h2>
          <p className="text-jb-text-3 text-[10px] font-mono tracking-widest uppercase">Step 3 // Security Capture</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Order Summary */}
        <div className="p-4 bg-jb-surface-2/40 border border-jb-border rounded-xl space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-jb-red uppercase tracking-widest">Order Summary</p>
                    <p className="text-sm font-bold uppercase">{selectedService.replace('-', ' ')}</p>
                  </div>
                  <button className="text-[10px] text-jb-text-3 border border-jb-border px-3 py-1 rounded-full" onClick={() => setOrderStep(2)}>EDIT</button>
                </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-0.5">
                <p className="text-[8px] font-black text-jb-text-3 uppercase tracking-[0.2em]">Region</p>
                <p className="text-xs font-bold">Europe (EUW)</p>
             </div>
             <div className="space-y-0.5">
                <p className="text-[8px] font-black text-jb-text-3 uppercase tracking-[0.2em]">Queue</p>
                <p className="text-xs font-bold">Solo/Duo</p>
             </div>
             <div className="space-y-0.5">
                <p className="text-[8px] font-black text-jb-text-3 uppercase tracking-[0.2em]">Path</p>
                <p className="text-[10px] font-bold uppercase">{currentRank} → {targetRank}</p>
             </div>
             <div className="space-y-0.5">
                <p className="text-[8px] font-black text-jb-text-3 uppercase tracking-[0.2em]">Est. Delivery</p>
                <p className="text-xs font-bold">2 - 4 Days</p>
             </div>
          </div>

          <div className="pt-3 border-t border-jb-border flex justify-between items-center">
             <span className="text-sm font-bold text-jb-text uppercase tracking-widest">Total Amount</span>
             <span className="text-xl font-display font-black text-jb-red">€{price.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-3">
          <p className="text-[10px] font-black text-jb-text-3 uppercase tracking-widest ml-1">Payment Method</p>
          <button className="w-full p-6 bg-jb-surface-2/60 border border-jb-red/50 rounded-3xl flex items-center justify-between ring-1 ring-jb-red/10 shadow-xl shadow-jb-red/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black/40 flex items-center justify-center rounded-2xl border border-white/10 text-jb-text">
                <CreditCard size={20} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-jb-red">Card Payment <span className="text-[9px] text-jb-text-3 ml-1 font-mono">STRIPE</span></p>
                <p className="text-[10px] text-jb-text-3">Secure encrypted gateway</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-jb-red flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-white rounded-full"/>
            </div>
          </button>
          
          <div className="grid grid-cols-2 gap-3">
             <button className="p-3 bg-jb-surface-2/40 border border-jb-border rounded-xl flex items-center justify-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
                <Apple size={14} />
                <span className="text-[10px] font-bold tracking-tighter">APPLE PAY</span>
             </button>
             <button className="p-3 bg-jb-surface-2/40 border border-jb-border rounded-xl flex items-center justify-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
                <Globe size={14} />
                <span className="text-[10px] font-bold tracking-tighter">GOOGLE PAY</span>
             </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pt-4">
           <div className="flex items-center gap-2 text-[9px] text-jb-text-3 font-mono">
              <Lock size={12} className="text-jb-teal" />
              <span>PAYMENTS ENCRYPTED & SECURED BY STRIPE</span>
           </div>
           
           <Button 
             isLoading={status === 'processing'}
             className="w-full h-15 rounded-2xl group relative overflow-hidden"
             onClick={handlePay}
           >
              <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform"/>
              <span className="relative flex items-center justify-between w-full px-4">
                 <span className="text-lg">PAY €149.99</span>
                 <CheckCircle2 size={24} strokeWidth={3} className="opacity-40" />
              </span>
           </Button>
           
           <p className="text-[8px] text-jb-text-3 text-center leading-relaxed">
             By completing your purchase you agree to our <br/>
             <span className="text-jb-text hover:underline cursor-pointer">Terms of Service</span> and <span className="text-jb-text hover:underline cursor-pointer">Refund Policy</span>
           </p>
        </div>
      </div>
    </div>
  );
}
