import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Compass } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title, description }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center select-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-xl w-full px-6 py-12 rounded-[32px] bg-white/50 dark:bg-[#16181D]/30 backdrop-blur-md border border-gray-100/50 dark:border-white/[0.04] shadow-sm flex flex-col items-center"
      >
        {/* Futuristic Icon */}
        <div className="relative mb-8 flex items-center justify-center">
          <div className="absolute inset-0 w-16 h-16 rounded-full bg-indigo-500/10 dark:bg-[#7C83FF]/15 blur-lg animate-pulse" />
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-[#7C83FF]/10 flex items-center justify-center border border-indigo-100/30 dark:border-[#7C83FF]/10 text-[#5B5CEB] dark:text-[#7C83FF]">
            <Compass className="w-8 h-8 animate-spin-slow" />
          </div>
          <div className="absolute -top-1 -right-1">
            <Sparkles className="w-4 h-4 text-amber-500 dark:text-[#7C83FF]" />
          </div>
        </div>

        {/* Page Title */}
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-3">
          {title}
        </h1>

        {/* Description */}
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-8 max-w-sm leading-relaxed">
          {description}
        </p>

        {/* Coming Soon Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5B5CEB]/10 dark:bg-[#7C83FF]/10 border border-[#5B5CEB]/20 dark:border-[#7C83FF]/20">
          <span className="w-2 h-2 rounded-full bg-[#5B5CEB] dark:bg-[#7C83FF] animate-ping" />
          <span className="text-xs font-bold tracking-wider uppercase text-[#5B5CEB] dark:text-[#7C83FF]">
            Coming Soon
          </span>
        </div>
      </motion.div>
    </div>
  );
};

// Map of all page configurations
export const PAGES_CONFIG = {
  dashboard: {
    title: 'Dashboard',
    description: 'Your centralized MyLife OS command center. Track priorities, wellness, budget, and insights.',
  },
  routine: {
    title: 'Daily Routine',
    description: 'Design and audit your high-performance morning, afternoon, and evening routines.',
  },
  habits: {
    title: 'Habit Tracker',
    description: 'Strengthen positive habits with streak tracking, completions, and visual streaks.',
  },
  goals: {
    title: 'Goals',
    description: 'Define, track, and conquer long-term life objectives across career, wellness, and finance.',
  },
  budget: {
    title: 'Budget',
    description: 'Consolidate and allocate your financial capital with high-precision budgeting systems.',
  },
  expense: {
    title: 'Expense',
    description: 'Log and categorize outgoing capital transactions to eliminate wasteful spending.',
  },
  income: {
    title: 'Income',
    description: 'Track diverse income streams, dividends, and cash flow generators.',
  },
  savings: {
    title: 'Savings',
    description: 'Plan and monitor your savings, emergency funds, and long-term financial safety net.',
  },
  health: {
    title: 'Health',
    description: 'Monitor sleep, nutrition, physical activity, and hydration targets.',
  },
  career: {
    title: 'Career',
    description: 'Map professional growth, project milestones, resume updates, and networking outreach.',
  },
  trading: {
    title: 'Trading Journal',
    description: 'Log, analyze, and review market trades to optimize capital deployment and discipline.',
  },
  notes: {
    title: 'Notes',
    description: 'Capture thinking modules, atomic ideas, meeting notes, and creative brainstorms.',
  },
  calendar: {
    title: 'Calendar',
    description: 'Synchronize scheduled daily events, client meetings, and critical deadlines.',
  },
  reminders: {
    title: 'Reminders',
    description: 'Set high-priority time-sensitive alerts and actionable checklists.',
  },
  reports: {
    title: 'Reports',
    description: 'Generate detailed analytical reports and trend summaries for wellness, finance, and habits.',
  },
  settings: {
    title: 'Settings',
    description: 'Configure theme preferences, custom image backgrounds, workspaces, and user profile data.',
  }
};

export type PageKey = keyof typeof PAGES_CONFIG;
