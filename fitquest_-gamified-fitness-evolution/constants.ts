
import { Quest, Achievement, LeaderboardEntry, Routine } from './types';

export const INITIAL_USER_STATS = {
  level: 5,
  xp: 450,
  maxXp: 1000,
  currency: 1250,
  streak: 3,
  caloriesBurned: 1840,
  caloriesConsumed: 1200,
  waterIntake: 4, // glasses
};

export const MOCK_QUESTS: Quest[] = [
  { id: 'q1', title: 'Early Bird', description: 'Log a workout before 8:00 AM', rewardXp: 50, rewardCurrency: 20, completed: false, type: 'daily' },
  { id: 'q2', title: 'Hydration Hero', description: 'Drink 8 glasses of water', rewardXp: 30, rewardCurrency: 10, completed: true, type: 'daily' },
  { id: 'q3', title: 'Iron Will', description: 'Complete 3 strength training sessions', rewardXp: 200, rewardCurrency: 100, completed: false, type: 'weekly' },
  { id: 'q4', title: 'Calorie Counter', description: 'Log all meals for 7 days straight', rewardXp: 300, rewardCurrency: 150, completed: false, type: 'weekly' },
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', title: 'First Step', description: 'Complete your first workout', icon: '🏃', unlocked: true },
  { id: 'a2', title: 'Power Lifter', description: 'Lift a total of 1000kg in a week', icon: '🏋️', unlocked: false },
  { id: 'a3', title: 'Chef de Santé', description: 'Cook 10 healthy recipes', icon: '🥗', unlocked: true },
  { id: 'a4', title: 'Social Butterfly', description: 'Add 5 friends', icon: '🦋', unlocked: false },
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'Alex Fit', avatar: 'https://picsum.photos/seed/alex/100', level: 12, xp: 12400 },
  { id: '2', name: 'Sarah Strong', avatar: 'https://picsum.photos/seed/sarah/100', level: 11, xp: 11200 },
  { id: '3', name: 'You', avatar: 'https://picsum.photos/seed/me/100', level: 5, xp: 450 },
  { id: '4', name: 'Jake Gym', avatar: 'https://picsum.photos/seed/jake/100', level: 4, xp: 3800 },
];

export const MOCK_ROUTINES: Routine[] = [
  { id: 'r1', name: 'Morning Blast', duration: '20 min', difficulty: 'Easy', exercises: ['Jumping Jacks', 'Pushups', 'Plank'] },
  { id: 'r2', name: 'Core Crusher', duration: '30 min', difficulty: 'Medium', exercises: ['Crunches', 'Leg Raises', 'Russian Twists'] },
  { id: 'r3', name: 'Leg Day Legends', duration: '45 min', difficulty: 'Hard', exercises: ['Squats', 'Lunges', 'Deadlifts'] },
];
