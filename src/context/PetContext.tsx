import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Pet, ShopItem } from '../types';

interface PetContextValue {
  pet: Pet;
  coins: number;
  chatOpen: boolean;
  activeTab: 'chat' | 'pet' | 'shop';
  shopItems: ShopItem[];
  toasts: Array<{ id: string; text: string }>;
  setChatOpen: (open: boolean) => void;
  setActiveTab: (tab: 'chat' | 'pet' | 'shop') => void;
  awardXP: (amount: number, reason: string) => void;
  showToast: (text: string) => void;
  hideToast: (id: string) => void;
  buyItem: (itemId: string) => void;
  equipItem: (itemId: string) => void;
  setPetType: (type: 'dog' | 'cat') => void;
  setPetName: (name: string) => void;
}

const defaultPet: Pet = {
  type: 'dog',
  name: 'Firu',
  emoji: '🐶',
  xp: 340,
  level: 2,
  xpToNext: 1000,
};

const defaultShopItems: ShopItem[] = [
  { id: 'birrete', emoji: '🎓', name: 'Birrete', price: 0, owned: true, equipped: true },
  { id: 'lentes', emoji: '🕶️', name: 'Lentes cool', price: 200, owned: false, equipped: false },
  { id: 'aura', emoji: '🌟', name: 'Aura dorada', price: 300, owned: false, equipped: false },
  { id: 'mono', emoji: '🎀', name: 'Moño rosa', price: 150, owned: false, equipped: false },
  { id: 'bufanda', emoji: '🧣', name: 'Bufanda', price: 100, owned: false, equipped: false },
  { id: 'corona', emoji: '👑', name: 'Corona real', price: 500, owned: false, equipped: false },
];

const PetContext = createContext<PetContextValue | null>(null);

export function PetProvider({ children }: { children: ReactNode }) {
  const [pet, setPet] = useState<Pet>(defaultPet);
  const [coins, setCoins] = useState(340);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'pet' | 'shop'>('chat');
  const [shopItems, setShopItems] = useState<ShopItem[]>(defaultShopItems);
  const [toasts, setToasts] = useState<Array<{ id: string; text: string }>>([]);

  const showToast = useCallback((text: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 2500);
  }, []);

  const hideToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const awardXP = useCallback((amount: number, reason: string) => {
    setPet(prev => {
      const newXP = prev.xp + amount;
      let newLevel = prev.level;
      let newXpToNext = prev.xpToNext;

      if (newXP >= prev.xpToNext) {
        newLevel++;
        newXpToNext = prev.xpToNext + 500;
        showToast(`¡SUBISTE AL NIVEL ${newLevel}! 🎉`);
      } else {
        showToast(`+${amount} XP — ${reason}`);
      }

      return {
        ...prev,
        xp: newXP >= prev.xpToNext ? newXP - prev.xpToNext : newXP,
        level: newLevel,
        xpToNext: newXpToNext,
      };
    });
    setCoins(prev => prev + amount);
  }, [showToast]);

  const buyItem = useCallback((itemId: string) => {
    setShopItems(prev => {
      const item = prev.find(i => i.id === itemId);
      if (!item || item.owned || coins < item.price) return prev;

      setCoins(c => c - item.price);
      showToast(`+${item.price} XP — ¡Compraste ${item.name}!`);

      return prev.map(i =>
        i.id === itemId ? { ...i, owned: true, equipped: false } : i
      );
    });
  }, [coins, showToast]);

  const equipItem = useCallback((itemId: string) => {
    setShopItems(prev => {
      const item = prev.find(i => i.id === itemId);
      if (!item || !item.owned) return prev;

      return prev.map(i => ({
        ...i,
        equipped: i.id === itemId,
      }));
    });
  }, []);

  const setPetType = useCallback((type: 'dog' | 'cat') => {
    setPet(prev => ({
      ...prev,
      type,
      emoji: type === 'dog' ? '🐶' : '🐱',
      name: type === 'dog' ? 'Firu' : 'Mishi',
    }));
  }, []);

  const setPetName = useCallback((name: string) => {
    setPet(prev => ({ ...prev, name }));
  }, []);

  return (
    <PetContext.Provider value={{
      pet,
      coins,
      chatOpen,
      activeTab,
      shopItems,
      toasts,
      setChatOpen,
      setActiveTab,
      awardXP,
      showToast,
      hideToast,
      buyItem,
      equipItem,
      setPetType,
      setPetName,
    }}>
      {children}
    </PetContext.Provider>
  );
}

export function usePetContext() {
  const ctx = useContext(PetContext);
  if (!ctx) throw new Error('usePetContext must be used within PetProvider');
  return ctx;
}
