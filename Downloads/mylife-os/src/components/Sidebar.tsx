import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Clock,
  Flame,
  Award,
  DollarSign,
  TrendingDown,
  TrendingUp,
  Heart,
  Briefcase,
  LineChart,
  BookOpen,
  Calendar,
  CheckSquare,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Search,
  LayoutDashboard,
  Wallet,
  Menu,
  X,
  User,
  Compass
} from 'lucide-react';
import { PageKey, PAGES_CONFIG } from './Pages';
import { Avatar } from './UI';

// Grouping structure for clean OS sidebar navigation
export const NAVIGATION_ITEMS = [
  {
    category: 'Core Center',
    items: [
      { key: 'dashboard' as PageKey, label: 'Dashboard', icon: LayoutDashboard },
      { key: 'routine' as PageKey, label: 'Daily Routine', icon: Clock },
      { key: 'habits' as PageKey, label: 'Habit Tracker', icon: Flame },
      { key: 'goals' as PageKey, label: 'Goals', icon: Award },
    ]
  },
  {
    category: 'Capital Ledger',
    items: [
      { key: 'budget' as PageKey, label: 'Budget', icon: Wallet },
      { key: 'expense' as PageKey, label: 'Expense', icon: TrendingDown },
      { key: 'income' as PageKey, label: 'Income', icon: TrendingUp },
      { key: 'savings' as PageKey, label: 'Savings', icon: DollarSign },
    ]
  },
  {
    category: 'Venture & Life',
    items: [
      { key: 'health' as PageKey, label: 'Health', icon: Heart },
      { key: 'career' as PageKey, label: 'Career', icon: Briefcase },
      { key: 'trading' as PageKey, label: 'Trading Journal', icon: LineChart },
      { key: 'notes' as PageKey, label: 'Notes', icon: BookOpen },
    ]
  },
  {
    category: 'Utilities',
    items: [
      { key: 'calendar' as PageKey, label: 'Calendar', icon: Calendar },
      { key: 'reminders' as PageKey, label: 'Reminders', icon: CheckSquare },
      { key: 'reports' as PageKey, label: 'Reports', icon: BarChart3 },
      { key: 'settings' as PageKey, label: 'Settings', icon: Settings },
    ]
  }
];

interface SidebarProps {
  activePage: PageKey;
  onPageChange: (page: PageKey) => void;
  expanded: boolean;
  onToggleExpand: () => void;
  onLogout: () => void;
  userEmail: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onPageChange,
  expanded,
  onToggleExpand,
  onLogout,
  userEmail
}) => {
  const [navSearch, setNavSearch] = useState('');

  // Filtering items inside the navigation dynamically
  const filteredNav = NAVIGATION_ITEMS.map(section => {
    return {
      ...section,
      items: section.items.filter(item =>
        item.label.toLowerCase().includes(navSearch.toLowerCase())
      )
    };
  }).filter(section => section.items.length > 0);

  return (
    <motion.div
      animate={{ width: expanded ? 260 : 80 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`
        relative h-[calc(100vh-32px)] my-4 ml-4 rounded-[24px] z-30 select-none
        bg-white/80 dark:bg-[#16181D]/85 backdrop-blur-xl
        border border-gray-100 dark:border-white/[0.08]
        shadow-[0_12px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.4)]
        flex flex-col overflow-hidden shrink-0
      `}
    >
      {/* Sidebar Header Brand */}
      <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-white/[0.06] h-16 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#5B5CEB] to-[#7C83FF] flex items-center justify-center text-white shrink-0 shadow-[0_4px_12px_rgba(91,92,235,0.3)]">
            <Compass className="w-4 h-4 animate-spin-slow" />
          </div>
          {expanded && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="font-extrabold text-base tracking-tight text-gray-900 dark:text-white whitespace-nowrap"
            >
              MyLife OS
            </motion.span>
          )}
        </div>

        {/* Expand/Collapse Toggle Button for Desktop */}
        <button
          onClick={onToggleExpand}
          className="p-1.5 rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.05] text-gray-400 hover:text-gray-700 dark:hover:text-white transition-all cursor-pointer"
        >
          {expanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      {/* Nav Search Input (Only shows when expanded, or can trigger expansion on focus) */}
      <div className="p-3 shrink-0">
        {expanded ? (
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search OS Modules..."
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-4 rounded-xl text-xs bg-black/[0.03] dark:bg-[#09090B] border border-gray-200/50 dark:border-white/[0.06] text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-[#5B5CEB] dark:focus:border-[#7C83FF] transition-all"
            />
          </div>
        ) : (
          <div className="flex justify-center">
            <button
              onClick={onToggleExpand}
              className="p-2.5 rounded-xl hover:bg-black/[0.03] dark:hover:bg-white/[0.04] text-gray-400 dark:text-gray-500 cursor-pointer"
            >
              <Search size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Navigation List Container */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-2 scrollbar-none space-y-5">
        {filteredNav.map((section, idx) => (
          <div key={idx} className="space-y-1">
            {expanded && (
              <h4 className="px-3 text-[10px] font-bold tracking-wider text-gray-400 dark:text-gray-500 uppercase select-none">
                {section.category}
              </h4>
            )}
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const isActive = activePage === item.key;
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    onClick={() => onPageChange(item.key)}
                    className={`
                      w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-xs font-semibold
                      transition-all duration-200 select-none cursor-pointer text-left group
                      ${isActive
                        ? 'bg-[#5B5CEB] dark:bg-[#7C83FF] text-white dark:text-[#09090B] shadow-[0_4px_16px_rgba(91,92,235,0.2)] dark:shadow-[0_4px_20px_rgba(124,131,255,0.25)]'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] hover:text-gray-900 dark:hover:text-white'
                      }
                    `}
                  >
                    <Icon
                      size={16}
                      className={`
                        shrink-0 transition-transform duration-200
                        ${isActive ? 'scale-110' : 'group-hover:scale-110 text-gray-400 dark:text-gray-500 group-hover:text-gray-900 dark:group-hover:text-white'}
                      `}
                    />
                    {expanded && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="truncate"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {filteredNav.length === 0 && (
          <div className="text-center py-6 text-gray-400 dark:text-gray-500 text-[11px] font-medium px-2">
            No modules matched "{navSearch}"
          </div>
        )}
      </div>

      {/* User Profile / Settings / Logout footer area */}
      <div className="p-3 border-t border-gray-100 dark:border-white/[0.06] shrink-0 bg-white/20 dark:bg-black/[0.1]">
        {expanded ? (
          <div className="space-y-3">
            {/* User Info card */}
            <div className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-all">
              <Avatar name={userEmail || 'Divika'} size="md" status="online" />
              <div className="overflow-hidden">
                <h5 className="text-xs font-bold text-gray-800 dark:text-white truncate">
                  {userEmail ? userEmail.split('@')[0] : 'Divika'}
                </h5>
                <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 truncate">
                  {userEmail || 'divika@mylife.os'}
                </p>
              </div>
            </div>

            {/* Quick Actions at footer */}
            <div className="flex gap-1">
              <button
                onClick={() => onPageChange('settings')}
                className="flex-1 flex items-center justify-center gap-1.5 h-8 rounded-lg bg-black/[0.03] dark:bg-white/[0.03] border border-gray-200/40 dark:border-white/[0.05] text-gray-600 dark:text-gray-400 hover:bg-black/[0.06] dark:hover:bg-white/[0.06] hover:text-gray-900 dark:hover:text-white text-[10px] font-bold cursor-pointer"
              >
                <Settings size={12} />
                Settings
              </button>
              <button
                onClick={onLogout}
                className="flex items-center justify-center h-8 w-8 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 cursor-pointer"
              >
                <LogOut size={12} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3.5 py-1">
            <button onClick={() => onPageChange('settings')} className="cursor-pointer">
              <Avatar name={userEmail || 'Divika'} size="sm" status="online" />
            </button>
            <button
              onClick={() => onPageChange('settings')}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.03] cursor-pointer"
            >
              <Settings size={15} />
            </button>
            <button
              onClick={onLogout}
              className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 cursor-pointer"
            >
              <LogOut size={15} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ==========================================
// MOBILE DRAWER SIDEBAR VERSION
// ==========================================
interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: PageKey;
  onPageChange: (page: PageKey) => void;
  onLogout: () => void;
  userEmail: string;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  activePage,
  onPageChange,
  onLogout,
  userEmail
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 dark:bg-black/85 backdrop-blur-md"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-[280px] h-full bg-white dark:bg-[#16181D] border-r border-gray-100 dark:border-white/[0.08] shadow-2xl flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-white/[0.06] shrink-0 h-16">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#5B5CEB] to-[#7C83FF] flex items-center justify-center text-white shrink-0 shadow-[0_4px_12px_rgba(91,92,235,0.3)]">
                  <Compass className="w-4 h-4" />
                </div>
                <span className="font-extrabold text-base tracking-tight text-gray-900 dark:text-white">
                  MyLife OS
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-black/[0.05] dark:hover:bg-white/[0.05] text-gray-400 hover:text-gray-600 dark:hover:text-white transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Navigation scrolling */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
              {NAVIGATION_ITEMS.map((section, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h4 className="px-3 text-[10px] font-bold tracking-wider text-gray-400 dark:text-gray-500 uppercase select-none">
                    {section.category}
                  </h4>
                  <div className="flex flex-col gap-0.5">
                    {section.items.map((item) => {
                      const isActive = activePage === item.key;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.key}
                          onClick={() => {
                            onPageChange(item.key);
                            onClose();
                          }}
                          className={`
                            w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-xs font-semibold
                            transition-all duration-200 select-none cursor-pointer text-left
                            ${isActive
                              ? 'bg-[#5B5CEB] dark:bg-[#7C83FF] text-white dark:text-[#09090B] shadow-md'
                              : 'text-gray-600 dark:text-gray-400 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                            }
                          `}
                        >
                          <Icon size={16} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Profile bottom drawer footer */}
            <div className="p-4 border-t border-gray-100 dark:border-white/[0.06] bg-gray-50/50 dark:bg-black/[0.1] shrink-0">
              <div className="flex items-center gap-3 mb-4">
                <Avatar name={userEmail || 'Divika'} size="md" status="online" />
                <div className="overflow-hidden">
                  <h5 className="text-xs font-bold text-gray-800 dark:text-white truncate">
                    {userEmail ? userEmail.split('@')[0] : 'Divika'}
                  </h5>
                  <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 truncate">
                    {userEmail || 'divika@mylife.os'}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onPageChange('settings');
                    onClose();
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-gray-200/40 dark:border-white/[0.05] text-gray-600 dark:text-gray-400 text-xs font-bold"
                >
                  <Settings size={12} />
                  Settings
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="flex items-center justify-center h-9 px-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-bold gap-1.5"
                >
                  <LogOut size={12} />
                  Logout
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
