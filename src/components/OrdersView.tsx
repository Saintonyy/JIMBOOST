import * as React from 'react';
import { motion } from 'framer-motion';
import { 
  Filter, 
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Trophy
} from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { cn } from '@/src/lib/utils';

const ORDERS = [
  {
    id: 'JB-9942',
    type: 'Competitive Boost',
    from: 'Diamond 2',
    to: 'Ascendant 1',
    status: 'in_progress',
    progress: 24,
    date: 'May 18, 2024',
    region: 'Europe',
    queue: 'Solo/Duo',
    eta: '2 - 4 Days'
  },
  {
    id: 'JB-8831',
    type: 'Competitive Boost',
    from: 'Platinum 3',
    to: 'Diamond 3',
    status: 'pending',
    price: '€89.99',
    date: 'May 18, 2024',
    region: 'Europe',
    queue: 'Solo/Duo'
  },
  {
    id: 'JB-7712',
    type: 'Competitive Boost',
    from: 'Gold 1',
    to: 'Platinum 3',
    status: 'completed',
    price: '€59.99',
    date: 'May 10, 2024',
    region: 'Europe',
    queue: 'Solo/Duo',
    completedIn: '2 Days'
  },
  {
    id: 'JB-6605',
    type: 'Competitive Boost',
    from: 'Diamond 1',
    to: 'Immortal 1',
    status: 'cancelled',
    price: '€189.99',
    date: 'May 5, 2024',
    region: 'Europe',
    queue: 'Solo/Duo'
  }
];

import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { useAuth } from '@/src/components/AuthWrapper';

const STATUS_CONFIG = {
  in_progress: {
    label: 'In Progress',
    color: 'text-jb-success',
    bg: 'bg-jb-success/10',
    icon: Clock
  },
  pending: {
    label: 'Pending Approval',
    color: 'text-jb-warning',
    bg: 'bg-jb-warning/10',
    icon: AlertCircle
  },
  completed: {
    label: 'Completed',
    color: 'text-jb-success',
    bg: 'bg-jb-success/10',
    icon: CheckCircle2
  },
  cancelled: {
    label: 'Cancelled',
    color: 'text-jb-error',
    bg: 'bg-jb-error/10',
    icon: XCircle
  }
};

export function OrdersView() {
  const { user } = useAuth();
  const [orders, setOrders] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!user) return;

    const ordersQuery = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(ordersQuery, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });

    return () => unsubscribe();
  }, [user]);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-black text-xl uppercase tracking-wider">Orders</h2>
        <button className="w-10 h-10 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-text-2">
          <Filter size={18} />
        </button>
      </div>

      <div className="flex gap-4 border-b border-jb-border overflow-x-auto no-scrollbar">
        {['All', 'In Progress', 'Pending', 'Completed', 'Cancelled'].map((tab, i) => (
          <button 
            key={tab}
            className={cn(
              "pb-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative shrink-0",
              i === 0 ? "text-jb-red" : "text-jb-text-3"
            )}
          >
            {tab}
            {i === 0 && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-jb-red" />}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
           <div className="w-8 h-8 border-2 border-jb-red border-t-transparent rounded-full animate-spin" />
           <p className="text-[10px] font-black text-jb-text-3 uppercase tracking-widest">Retrieving Intel...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-40">
           <Trophy size={48} className="text-jb-text-3" />
           <p className="text-xs font-bold text-jb-text-3 uppercase tracking-widest">No Active Missions Found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusKey = (order.status.replace('-', '_')) as keyof typeof STATUS_CONFIG;
            const config = STATUS_CONFIG[statusKey] || STATUS_CONFIG.pending;
            const Icon = config.icon;

            return (
              <Card key={order.id} className="border-jb-border/60 hover:border-jb-red/40 transition-colors group p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", config.color.replace('text-', 'bg-'))} />
                    <span className={cn("text-[9px] font-black uppercase tracking-widest", config.color)}>{config.label}</span>
                  </div>
                  <span className="text-[10px] text-jb-text-3 font-mono">{formatDate(order.createdAt)}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-jb-surface-2 flex items-center justify-center text-jb-red shrink-0">
                    <Trophy size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black text-jb-text-3 uppercase tracking-widest truncate">{(order.serviceType || 'Boost').replace('-', ' ')}</p>
                    <p className="text-sm font-black text-jb-text uppercase truncate">
                      {order.fromRank} → {order.toRank}
                    </p>
                    <p className="text-[9px] text-jb-text-3 mt-0.5 font-mono">
                      ID: {order.id.slice(0, 8).toUpperCase()}
                    </p>
                  </div>
                  <ChevronRight size={18} className="text-jb-text-3" />
                </div>

                {order.status === 'in-progress' && (
                  <div className="space-y-2 pt-2">
                    <div className="w-full bg-jb-surface-2 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${order.progress || 0}%` }}
                        className="h-full bg-jb-red jb-red-glow rounded-full"
                      />
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-bold text-jb-text-3">
                      <span>Estimated: {order.eta || 'Calculating'}</span>
                      <span className="text-jb-red">{order.progress || 0}%</span>
                    </div>
                  </div>
                )}

                {order.status !== 'in-progress' && (
                  <div className="pt-2 flex items-center justify-between border-t border-jb-border mt-2">
                    <span className="text-[9px] text-jb-text-3 font-bold uppercase tracking-widest">
                      {order.status === 'completed' ? `Completed` : order.status === 'pending' ? 'Operational Hold' : 'Mission Cancelled'}
                    </span>
                    <span className="text-sm font-black text-jb-text">€{(order.price || 0).toFixed(2)}</span>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
