import React, { useState } from 'react';
import {
  Bell,
  Sun,
  Moon,
  Search,
  ChevronDown,
  Menu,
  Sparkles,
  Layout,
  Layers,
  Heart,
  TrendingUp,
  LogOut,
  Settings,
  Grid,
  User,
  Palette
} from 'lucide-react';
import { PageKey, PAGES_CONFIG } from './Pages';
import { Avatar, Badge, Dropdown, Tooltip, Card } from './UI';
import { BackgroundTheme } from './Workspace';

interface HeaderProps {
  activePage: PageKey;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  workspace: 'personal' | 'work' | 'side-hustle';
  onWorkspaceChange: (val: 'personal' | 'work' | 'side-hustle') => void;
  backgroundTheme: BackgroundTheme;
  onBackgroundThemeChange: (val: BackgroundTheme) => void;
  onMobileMenuOpen: () => void;
  userEmail: string;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  theme,
  onThemeToggle,
  workspace,
  onWorkspaceChange,
  backgroundTheme,
  onBackgroundThemeChange,
  onMobileMenuOpen,
  userEmail,
  onLogout,
}) => {
  const [globalSearch, setGlobalSearch] = useState('');
  
  // Mock notifications array inside state
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Venture Capital balance positive (+18%)', time: '5m ago', read: false },
    { id: 2, text: 'Hydration alert: log 1L water target now', time: '1h ago', read: false },
    { id: 3, text: 'Linear sync completed successfully', time: '4h ago', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const clearNotifications = () => {
    setNotifications([]);
  };

  const pageTitle = PAGES_CONFIG[activePage]?.title || 'Dashboard';

  // Workspace metadata mappings
  const workspaceLabels = {
    personal: 'Personal Core',
    work: 'Enterprise & Ventures',
    'side-hustle': 'Venture Incubation',
  };

  const backgroundThemeLabels: Record<BackgroundTheme, string> = {
    minimal: 'Cosmic Slate (Minimal)',
    nature: 'Sage & Emerald (Nature)',
    mountains: 'Slate Indigo (Mountains)',
    galaxy: 'Purple Galaxy (Deep Cosmic)',
    ocean: 'Teal Marine (Oceanic)',
    heaven: 'Pink Cloud (Heavenly)',
    cyber: 'Neon Magenta (Cyberpunk)',
    anime: 'Sakura Blue (Anime Dream)',
    productivity: 'Focused Amber (Monochrome)',
    custom: 'Custom Poster Wallpaper'
  };

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white/70 dark:bg-[#16181D]/75 backdrop-blur-md border border-gray-100 dark:border-white/[0.08] rounded-[24px] mx-4 mt-4 select-none z-20 shrink-0 shadow-sm">
      {/* Left side: Hamburger button + Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMobileMenuOpen}
          className="lg:hidden p-2 -ml-2 rounded-xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.04] transition-all cursor-pointer"
        >
          <Menu size={20} />
        </button>

        {/* Breadcrumb System */}
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 dark:text-gray-500">
          <span className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer">
            {workspaceLabels[workspace]}
          </span>
          <span className="select-none font-medium">/</span>
          <span className="text-gray-800 dark:text-white font-extrabold">
            {pageTitle}
          </span>
        </div>
      </div>

      {/* Center: Global Search Simulation */}
      <div className="hidden md:flex items-center relative w-64 lg:w-80">
        <Search className="absolute left-3.5 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Command menu (Press âK)..."
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
          className="w-full h-9 pl-10 pr-4 rounded-xl text-xs bg-black/[0.03] dark:bg-[#09090B] border border-gray-200/50 dark:border-white/[0.06] text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-[#5B5CEB] dark:focus:border-[#7C83FF] focus:ring-2 focus:ring-[#7C83FF]/10 transition-all"
        />
      </div>

      {/* Right side: Actions & Workspace Switch & Profile */}
      <div className="flex items-center gap-3">
        {/* Theme Selector (Minimal / Nature / Galaxy / Ocean) Dropdown */}
        <Dropdown
          align="right"
          trigger={
            <button className="flex items-center gap-2 h-9 px-3.5 rounded-xl border border-gray-200/50 dark:border-white/[0.06] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] text-xs font-semibold text-gray-600 dark:text-gray-400 cursor-pointer">
              <Palette size={14} className="text-[#5B5CEB] dark:text-[#7C83FF]" />
              <span className="hidden lg:inline">{backgroundThemeLabels[backgroundTheme]}</span>
              <ChevronDown size={12} className="opacity-60" />
            </button>
          }
          items={(Object.keys(backgroundThemeLabels) as BackgroundTheme[]).map((key) => ({
            label: backgroundThemeLabels[key],
            onClick: () => onBackgroundThemeChange(key),
          }))}
        />

        {/* Workspace Switch Dropdown */}
        <Dropdown
          align="right"
          trigger={
            <button className="flex items-center gap-2 h-9 px-3.5 rounded-xl border border-gray-200/50 dark:border-white/[0.06] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] text-xs font-semibold text-gray-600 dark:text-gray-400 cursor-pointer">
              <Layers size={14} className="text-indigo-500" />
              <span className="hidden lg:inline">{workspaceLabels[workspace]}</span>
              <ChevronDown size={12} className="opacity-60" />
            </button>
          }
          items={[
            {
              label: 'Personal Core',
              icon: <Grid size={13} />,
              onClick: () => onWorkspaceChange('personal'),
            },
            {
              label: 'Enterprise & Ventures',
              icon: <Layout size={13} />,
              onClick: () => onWorkspaceChange('work'),
            },
            {
              label: 'Venture Incubation',
              icon: <TrendingUp size={13} />,
              onClick: () => onWorkspaceChange('side-hustle'),
            },
          ]}
        />

        {/* Theme Switcher Button */}
        <Tooltip content={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}>
          <button
            onClick={onThemeToggle}
            className="flex items-center justify-center h-9 w-9 rounded-xl border border-gray-200/50 dark:border-white/[0.06] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] text-gray-500 dark:text-gray-400 dark:hover:text-white transition-all cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </Tooltip>

        {/* Notifications Dropdown */}
        <Dropdown
          align="right"
          trigger={
            <button className="relative flex items-center justify-center h-9 w-9 rounded-xl border border-gray-200/50 dark:border-white/[0.06] hover:bg-black/[0.03] dark:hover:bg-white/[0.04] text-gray-500 dark:text-gray-400 dark:hover:text-white transition-all cursor-pointer">
              <Bell size={15} />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white dark:ring-[#16181D]" />
              )}
            </button>
          }
          items={[
            ...notifications.map((n) => ({
              label: `${n.text} (${n.time})`,
              onClick: () => {
                setNotifications(notifications.map((notif) => notif.id === n.id ? { ...notif, read: true } : notif));
              },
            })),
            ...(notifications.length > 0
              ? [
                  {
                    label: 'Clear All Alerts',
                    onClick: clearNotifications,
                    variant: 'danger' as const,
                  },
                ]
              : [
                  {
                    label: 'No new notifications',
                    onClick: () => {},
                  },
                ]),
          ]}
        />

        {/* User Profile Menu Dropdown */}
        <Dropdown
          align="right"
          trigger={
            <div className="flex items-center gap-1.5 cursor-pointer">
              <Avatar name={userEmail || 'Divika'} size="md" />
            </div>
          }
          items={[
            {
              label: 'User Profile details',
              icon: <User size={13} />,
              onClick: () => {},
            },
            {
              label: 'System Settings',
              icon: <Settings size={13} />,
              onClick: () => {
                // Change active page to settings
              },
            },
            {
              label: 'Sign Out OS',
              icon: <LogOut size={13} />,
              onClick: onLogout,
              variant: 'danger',
            },
          ]}
        />
      </div>
    </header>
  );
};
