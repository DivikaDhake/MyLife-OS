export interface Task {
  id: string;
  text: string;
  completed: boolean;
  category: 'work' | 'personal' | 'health' | 'finance';
  priority: 'low' | 'medium' | 'high';
}

export interface Habit {
  id: string;
  name: string;
  currentStreak: number;
  target: number;
  completedToday: boolean;
}

export interface Goal {
  id: string;
  title: string;
  category: string;
  progress: number;
  target: number;
  unit: string;
}

export interface Transaction {
  id: string;
  text: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  category: 'work' | 'personal' | 'social' | 'health';
  duration: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  tags: string[];
}

export interface HealthSnapshotData {
  steps: number;
  stepsTarget: number;
  waterIntake: number; // in ml
  waterTarget: number; // in ml
  sleepHours: number;
  sleepTarget: number;
}
