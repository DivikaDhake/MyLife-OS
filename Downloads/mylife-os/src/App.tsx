import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Workspace, BackgroundTheme } from './components/Workspace';
import { Sidebar, MobileDrawer } from './components/Sidebar';
import { Header } from './components/Header';
import { PageKey, PAGES_CONFIG, PlaceholderPage } from './components/Pages';

export default function App() {
  // --------------------------------------------------------
  // 1. SYSTEM CONTEXT STATE & STORAGE SYNC
  // --------------------------------------------------------
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('mylife-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark'; // Default premium dark
  });

  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundTheme>(() => {
    const saved = localStorage.getItem('mylife-background');
    if (saved) return saved as BackgroundTheme;
    return 'minimal'; // Default minimal cosmic
  });

  const [customImageUrl, setCustomImageUrl] = useState<string>(() => {
    return localStorage.getItem('mylife-custom-image') || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2670&auto=format&fit=crop';
  });

  const [workspace, setWorkspace] = useState<'personal' | 'work' | 'side-hustle'>(() => {
    const saved = localStorage.getItem('mylife-workspace');
    if (saved === 'personal' || saved === 'work' || saved === 'side-hustle') return saved;
    return 'personal';
  });

  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(() => {
    const saved = localStorage.getItem('mylife-sidebar-expanded');
    return saved !== 'false'; // Default to true
  });

  const [activePage, setActivePage] = useState<PageKey>(() => {
    const saved = localStorage.getItem('mylife-active-page');
    if (saved && Object.keys(PAGES_CONFIG).includes(saved)) return saved as PageKey;
    return 'dashboard';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync state modifications with Local Storage & DOM elements
  useEffect(() => {
    localStorage.setItem('mylife-theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('mylife-background', backgroundTheme);
  }, [backgroundTheme]);

  useEffect(() => {
    localStorage.setItem('mylife-custom-image', customImageUrl);
  }, [customImageUrl]);

  useEffect(() => {
    localStorage.setItem('mylife-workspace', workspace);
  }, [workspace]);

  useEffect(() => {
    localStorage.setItem('mylife-sidebar-expanded', sidebarExpanded.toString());
  }, [sidebarExpanded]);

  useEffect(() => {
    localStorage.setItem('mylife-active-page', activePage);
  }, [activePage]);

  // Handle Mock Logout action
  const handleLogout = () => {
    alert('Mock Action: Logging out of MyLife OS core session...');
  };

  // Mock global user details
  const userEmail = 'divika@mylife.os';

  // --------------------------------------------------------
  // 2. DYNAMIC CUSTOM WALLPAPER CONFIGURATION MODAL
  // --------------------------------------------------------
  // If user selected 'custom' background, let's display an inline trigger or quick-config helper
  // to configure their wallpaper URL in real time. This acts as an interactive widget in the background!
  const showCustomBackgroundPrompter = backgroundTheme === 'custom';

  return (
    <Workspace
      theme={theme}
      backgroundTheme={backgroundTheme}
      customImageUrl={customImageUrl}
    >
      <div className="flex h-screen w-full overflow-hidden">
        {/* Floating Sidebar Navigation for Large screens (Desktop & Tablet) */}
        <div className="hidden md:block">
          <Sidebar
            activePage={activePage}
            onPageChange={setActivePage}
            expanded={sidebarExpanded}
            onToggleExpand={() => setSidebarExpanded(!sidebarExpanded)}
            onLogout={handleLogout}
            userEmail={userEmail}
          />
        </div>

        {/* Mobile Drawer Overlay Navigation (collapsible sidebar drawer) */}
        <MobileDrawer
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          activePage={activePage}
          onPageChange={setActivePage}
          onLogout={handleLogout}
          userEmail={userEmail}
        />

        {/* Main Content Pane with independent scrolling */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          {/* Main Top Header Block */}
          <Header
            activePage={activePage}
            theme={theme}
            onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            workspace={workspace}
            onWorkspaceChange={setWorkspace}
            backgroundTheme={backgroundTheme}
            onBackgroundThemeChange={(val) => {
              setBackgroundTheme(val);
              if (val === 'custom') {
                const url = prompt('Enter premium background image URL:', customImageUrl);
                if (url) {
                  setCustomImageUrl(url);
                } else {
                  setBackgroundTheme('minimal');
                }
              }
            }}
            onMobileMenuOpen={() => setMobileMenuOpen(true)}
            userEmail={userEmail}
            onLogout={handleLogout}
          />

          {/* Active Workstation Display (Dynamic transition router) */}
          <main className="flex-1 overflow-y-auto px-6 py-6 scrollbar-none relative">
            {/* Custom Background Setter Bar */}
            <AnimatePresence>
              {showCustomBackgroundPrompter && (
                <motion.div
                  initial={{ opacity: 0, y: -15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="mb-4 mx-auto max-w-xl p-3 bg-white/80 dark:bg-[#16181D]/80 backdrop-blur-xl border border-gray-100 dark:border-white/[0.08] shadow-sm rounded-2xl flex items-center justify-between gap-4 text-xs select-none"
                >
                  <span className="font-semibold text-gray-500 dark:text-gray-400">
                    Custom Wallpaper active:
                  </span>
                  <input
                    type="text"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    placeholder="Enter image URL..."
                    className="flex-1 h-8 px-3 rounded-lg bg-black/[0.03] dark:bg-[#09090B] border border-gray-200/50 dark:border-white/[0.06] text-gray-700 dark:text-gray-300 focus:outline-none focus:border-[#7C83FF] text-[11px]"
                  />
                  <button
                    onClick={() => setBackgroundTheme('minimal')}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-white font-bold h-8 px-3 rounded-lg hover:bg-black/[0.03] dark:hover:bg-white/[0.03]"
                  >
                    Reset
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 12, scale: 0.995 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.995 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full flex flex-col justify-center"
              >
                {/* Each Page shows strictly: Title, Description, and Coming Soon. Nothing else! */}
                <PlaceholderPage
                  title={PAGES_CONFIG[activePage]?.title || 'Dashboard'}
                  description={PAGES_CONFIG[activePage]?.description || 'Coming Soon'}
                />
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </Workspace>
  );
}
