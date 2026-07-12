import { Bell, Search, Menu, ChevronRight } from "lucide-react";
import { useNavigationStore } from "../../stores/navigationStore";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export function Header() {
  const { activeTab, toggleSidebar, navigationItems, searchQuery, setSearchQuery } = useNavigationStore();

  const activeItem = navigationItems.find((item) => item.id === activeTab) || {
    label: "Workspace",
    category: "General",
  };

  // Human-readable date representation
  const today = new Date("2026-07-11T06:39:44-07:00");
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-10 flex h-16 w-full items-center justify-between border-b border-zinc-200 bg-white/80 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#09090b]/80 transition-colors">
      <div className="flex items-center space-x-3">
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Dynamic Breadcrumbs */}
        <div className="hidden sm:flex items-center space-x-1.5 text-xs text-zinc-400 font-sans font-medium">
          <span className="capitalize text-zinc-500 dark:text-slate-500">{activeItem.category.replace("_", " ")}</span>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-300 dark:text-slate-700" />
          <span className="font-semibold text-zinc-800 dark:text-slate-300">{activeItem.label}</span>
        </div>
      </div>

      {/* Center Search Placeholder */}
      <div className="hidden md:flex w-full max-w-xs relative mx-4">
        <Input
          placeholder="Global System Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 h-9 text-xs rounded-full bg-zinc-50/50 hover:bg-zinc-50 dark:bg-slate-900 dark:hover:bg-slate-900/60 border-zinc-200 dark:border-slate-800/80"
        />
        <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-400 dark:text-slate-500" />
      </div>

      {/* Action Suite (Right Aligned) */}
      <div className="flex items-center space-x-2.5">
        {/* Date Calendar display */}
        <span className="hidden lg:inline-block font-mono text-[11px] font-bold tracking-wider text-zinc-400 bg-zinc-50 dark:bg-slate-900 dark:text-slate-400 px-2.5 py-1 rounded-full uppercase border dark:border-slate-800/60">
          {formattedDate}
        </span>

        {/* Theme Toggler */}
        <ThemeToggle />

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full relative text-zinc-500 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-zinc-100 dark:hover:bg-slate-800">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500" />
          <span className="sr-only">Notifications</span>
        </Button>

        {/* Divider */}
        <div className="h-4 w-[1px] bg-zinc-200 dark:bg-slate-800" />

        {/* Profile Card */}
        <div className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-indigo-600 dark:text-white font-sans font-bold text-xs">
            DA
          </div>
          <div className="hidden xl:flex flex-col text-left">
            <span className="text-xs font-semibold text-zinc-800 dark:text-white leading-none">divikadhake341</span>
            <span className="text-[10px] text-zinc-400 mt-0.5 font-mono leading-none dark:text-slate-500">Developer</span>
          </div>
        </div>
      </div>
    </header>
  );
}
