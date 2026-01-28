
export enum NavItem {
  DASHBOARD = 'DASHBOARD',
  WORKOUTS = 'WORKOUTS',
  NUTRITION = 'NUTRITION',
  QUESTS = 'QUESTS',
  SOCIAL = 'SOCIAL',
  SHOP = 'SHOP',
  PROGRESS = 'PROGRESS'
}

export interface UserStats {
  level: number;
  xp: number;
  maxXp: number;
  currency: number;
  streak: number;
  caloriesBurned: number;
  caloriesConsumed: number;
  waterIntake: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  rewardXp: number;
  rewardCurrency: number;
  completed: boolean;
  type: 'daily' | 'weekly';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
}

export interface FoodLog {
  id: string;
  name: string;
  calories: number;
  timestamp: Date;
}

export interface Routine {
  id: string;
  name: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  exercises: string[];
}
