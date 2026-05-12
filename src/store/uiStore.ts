import { create } from 'zustand';

interface UIState {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  isOrdering: boolean;
  setIsOrdering: (isOrdering: boolean) => void;
  orderStep: number;
  setOrderStep: (step: number) => void;
  selectedBoosterId: string | null;
  setBoosterView: (id: string | null) => void;
  
  // Order Data
  currentRank: string;
  targetRank: string;
  selectedService: string;
  setCurrentRank: (rank: string) => void;
  setTargetRank: (rank: string) => void;
  setSelectedService: (service: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab, isOrdering: false, selectedBoosterId: null }),
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  isOrdering: false,
  setIsOrdering: (isOrdering) => set({ isOrdering, selectedBoosterId: null, orderStep: 1 }),
  orderStep: 1,
  setOrderStep: (orderStep) => set({ orderStep }),
  selectedBoosterId: null,
  setBoosterView: (id) => set({ selectedBoosterId: id, isOrdering: false }),

  // Order Data
  currentRank: 'Silver 1',
  targetRank: 'Gold 1',
  selectedService: 'rank-boost',
  setCurrentRank: (rank) => set({ currentRank: rank }),
  setTargetRank: (rank) => set({ targetRank: rank }),
  setSelectedService: (service) => set({ selectedService: service }),
}));
