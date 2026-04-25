export interface Pet {
  type: 'dog' | 'cat';
  name: string;
  emoji: string;
  xp: number;
  level: number;
  xpToNext: number;
}

export interface Message {
  id: string;
  text: string;
  from: 'user' | 'bot';
  time: string;
}

export interface ShopItem {
  id: string;
  emoji: string;
  name: string;
  price: number;
  owned: boolean;
  equipped: boolean;
}

export interface Achievement {
  icon: string;
  name: string;
  xp: number;
  unlocked: boolean;
}

export type Page = 'personal' | 'activities' | 'assignment';
