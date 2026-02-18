
export enum Goal {
  LOSE = 'lose',
  MAINTAIN = 'maintain',
  GAIN = 'gain'
}

export enum ActivityLevel {
  LOW = 'low',
  MODERATE = 'moderate',
  HIGH = 'high'
}

export enum MealType {
  BREAKFAST = 'breakfast',
  LUNCH = 'lunch',
  DINNER = 'dinner',
  SNACK = 'snack'
}

export interface User {
  id: string;
  name: string;
  email: string;
  height: number; // cm
  weight: number; // kg
  goal: Goal;
  activityLevel: ActivityLevel;
}

export interface StepLog {
  id: string;
  userId: string;
  date: string;
  steps: number;
}

export interface MealLog {
  id: string;
  userId: string;
  date: string;
  mealType: MealType;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface VitalsLog {
  id: string;
  userId: string;
  date: string;
  heartRate: number;
  bloodPressure: string;
  sleepHours: number;
  weight: number;
}

export interface WaterLog {
  id: string;
  userId: string;
  date: string;
  glasses: number;
}

export type Language = 'en' | 'ch' | 'ct';

export interface AppState {
  user: User | null;
  steps: StepLog[];
  meals: MealLog[];
  vitals: VitalsLog[];
  water: WaterLog[];
  language: Language;
  theme: 'light' | 'dark';
}
