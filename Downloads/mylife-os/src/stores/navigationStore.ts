import { create } from "zustand";
import { type ActiveTab, type NavigationItem } from "../types";

interface NavigationState {
  activeTab: ActiveTab;
  sidebarCollapsed: boolean;
  rightPanelOpen: boolean;
  workspaceBg: "none" | "warm-mist" | "cool-aurora" | "royal-glass" | "matrix";
  searchQuery: string;
  setActiveTab: (tab: ActiveTab) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleRightPanel: () => void;
  setWorkspaceBg: (bg: "none" | "warm-mist" | "cool-aurora" | "royal-glass" | "matrix") => void;
  setSearchQuery: (query: string) => void;
  navigationItems: NavigationItem[];
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeTab: "dashboard",
  sidebarCollapsed: false,
  rightPanelOpen: false,
  workspaceBg: "none",
  searchQuery: "",
  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleRightPanel: () => set((state) => ({ rightPanelOpen: !state.rightPanelOpen })),
  setWorkspaceBg: (bg) => set({ workspaceBg: bg }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  navigationItems: [
    // Core Category
    {
      id: "dashboard",
      label: "Dashboard",
      category: "core",
      iconName: "LayoutDashboard",
      description: "Omni-view of your life systems, current progress, metrics, and schedules.",
    },
    {
      id: "daily-routine",
      label: "Daily Routine",
      category: "core",
      iconName: "Clock",
      description: "Structure your days with recurring habit chains and flexible blocks.",
    },
    {
      id: "habit-tracker",
      label: "Habit Tracker",
      category: "core",
      iconName: "Flame",
      description: "Build and monitor automatic behavior patterns with visual heatmaps.",
    },
    {
      id: "goals",
      label: "Goals",
      category: "core",
      iconName: "Target",
      description: "Set and cascade high-level OKRs down into realistic, action-oriented milestones.",
    },

    // Financial Category
    {
      id: "budget",
      label: "Budget Planner",
      category: "financial",
      iconName: "Wallet",
      description: "Allocate cashflow allocations using zero-based and percentage models.",
    },
    {
      id: "expense",
      label: "Expense Ledger",
      category: "financial",
      iconName: "TrendingDown",
      description: "Log manual and automatic debit receipts with automated tags.",
    },
    {
      id: "income",
      label: "Income Log",
      category: "financial",
      iconName: "TrendingUp",
      description: "Track side incomes, salaries, and dividend payments with frequency charts.",
    },
    {
      id: "savings",
      label: "Savings Goals",
      category: "financial",
      iconName: "PiggyBank",
      description: "Isolate emergency reserves, travel buckets, and big purchase goals.",
    },
    {
      id: "investment",
      label: "Investment Portfolio",
      category: "financial",
      iconName: "Briefcase",
      description: "Consolidate stock, crypto, index-fund allocations, and overall growth metrics.",
    },
    {
      id: "debt",
      label: "Debt Snowball",
      category: "financial",
      iconName: "Percent",
      description: "Simulate snowball and avalanche payment plans for high-rate liabilities.",
    },

    // Productivity Category
    {
      id: "notes",
      label: "Knowledge Notes",
      category: "productivity",
      iconName: "FileText",
      description: "Write, interlink, and organize long-form notes with double-backlinks.",
    },
    {
      id: "calendar",
      label: "Omni Calendar",
      category: "productivity",
      iconName: "Calendar",
      description: "Synchronize local tasks and work schedules into unified layout views.",
    },
    {
      id: "reminders",
      label: "Smart Reminders",
      category: "productivity",
      iconName: "BellRing",
      description: "Trigger geo-location, recurrent, or time-locked notifications.",
    },
    {
      id: "projects",
      label: "Project Boards",
      category: "productivity",
      iconName: "Kanban",
      description: "Manage complex work packages through Kanban, lists, and dependency charts.",
    },

    // Growth & Learning Category
    {
      id: "health",
      label: "Health Tracker",
      category: "growth",
      iconName: "Activity",
      description: "Log sleep, water intake, daily macro ratios, workouts, and biometrics.",
    },
    {
      id: "career-study",
      label: "Career & Study",
      category: "growth",
      iconName: "GraduationCap",
      description: "Organize course work, certificates, CV updates, and skill progress nodes.",
    },
    {
      id: "trading-journal",
      label: "Trading Journal",
      category: "growth",
      iconName: "LineChart",
      description: "Log your stock/crypto trades with entry/exit tags and physiological notes.",
    },
    {
      id: "reading",
      label: "Reading Ledger",
      category: "growth",
      iconName: "BookOpen",
      description: "Maintain a bookshelf pipeline, highlight databases, and note summaries.",
    },
    {
      id: "resources",
      label: "Web Resources",
      category: "growth",
      iconName: "Link2",
      description: "Save web links, research URLs, and asset collections with search descriptors.",
    },

    // Media & Creator Category
    {
      id: "youtube-planner",
      label: "YouTube Planner",
      category: "media_admin",
      iconName: "Youtube",
      description: "Script scripts, draft thumbnails, catalog footage, and map publishing timelines.",
    },
    {
      id: "content-ideas",
      label: "Content Studio",
      category: "media_admin",
      iconName: "Lightbulb",
      description: "Brainstorm and prioritize hooks, drafts, and cross-platform publishing pipelines.",
    },

    // Admin & General Category
    {
      id: "reports",
      label: "System Reports",
      category: "media_admin",
      iconName: "BarChart3",
      description: "Export data audits, review weekly summaries, and download clean reports.",
    },
    {
      id: "settings",
      label: "OS Settings",
      category: "media_admin",
      iconName: "Settings",
      description: "Adjust visual backgrounds, change currency values, or export system JSONs.",
    },
  ],
}));
