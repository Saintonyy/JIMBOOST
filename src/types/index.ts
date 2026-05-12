export type Rank = 
  | 'Iron' | 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Ascendant' | 'Immortal' | 'Radiant';

export type OrderStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  customer_id: string;
  booster_id?: string;
  service_type: 'competitive' | 'placement' | 'act' | 'custom';
  rank_from: Rank;
  rank_to: Rank;
  status: OrderStatus;
  progress_pct: number;
  price: number;
  region: 'EU' | 'NA' | 'LATAM' | 'AP';
  queue_type: 'Solo' | 'Duo';
  created_at: string;
}

export interface Booster {
  id: string;
  username: string;
  peak_rank: Rank;
  win_rate: number;
  completed_orders: number;
  rating: number;
  avatar_url?: string;
  is_featured?: boolean;
}
