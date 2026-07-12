import * as React from "react";
import * as Icons from "lucide-react";
import { useNavigationStore } from "../../stores/navigationStore";
import { cn } from "../../lib/utils";
import { type ActiveTab } from "../../types";

export function Sidebar() {
  const { activeTab, setActiveTab, sidebarCollapsed, toggleSidebar, navigationItems } = useNavigationStore();

  const categories = [
    { id: "core", label: "Core Systems" },
    { id: "financial", label: "Financial Ledgers" },
    { id: "productivity", label: "Productivity & Projects" },
    { id: "growth", label: "Growth & Learning" },
    { id: "media_admin", label: "Media & Admin" },
  ];

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-20 flex flex-col border-r border-zinc-200 bg-white text-zinc-950 transition-all duration-300 ease-in-out dark:border-slate-800 dark:bg-[#0c0c0e] dark:text-slate-200",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Sidebar Header Logo */}
      <div className="flex h-16 items-center justify-between border-b border-zinc-100 px-4 dark:border-slate-800">
        <div className="flex items-center space-x-2.5 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-indigo-600 dark:text-white font-bold font-sans">
            M
          </div>
          {!sidebarCollapsed && (
            <span className="font-sans font-bold tracking-tight text-sm text-zinc-900 dark:text-white truncate">
              MyLife OS
            </span>
          )}
        </div>
        {!sidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-50 hover:text-zinc-900 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer hidden md:block"
          >
            <Icons.ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Sidebar Navigation items */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 scrollbar-thin">
        {categories.map((category) => {
          const categoryItems = navigationItems.filter((item) => item.category === category.id);
          if (categoryItems.length === 0) return null;

          return (
            <div key={category.id} className="space-y-1.5">
              {!sidebarCollapsed && (
                <h4 className="px-3 font-sans text-[10px] font-bold tracking-widest text-zinc-400 dark:text-slate-500 uppercase">
                  {category.label}
                </h4>
              )}

              <nav className="space-y-0.5">
                {categoryItems.map((item) => {
                  // Resolve the icon dynamically from the Icons pack
                  const IconComponent = (Icons[item.iconName as keyof typeof Icons] as React.ComponentType<any>) || Icons.HelpCircle;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      title={sidebarCollapsed ? item.label : undefined}
                      className={cn(
                        "flex w-full items-center rounded-lg px-3 py-2 text-xs font-sans font-medium transition-colors cursor-pointer justify-start text-left gap-3",
                        isActive
                          ? "bg-zinc-100 text-zinc-950 dark:bg-indigo-600/10 dark:text-indigo-400"
                          : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-950 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-white"
                      )}
                    >
                      <IconComponent
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform",
                          isActive ? "scale-105" : "group-hover:scale-105"
                        )}
                      />
                      {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>
          );
        })}
      </div>

      {/* Sidebar Footer */}
      <div className="border-t border-zinc-100 p-4 dark:border-slate-800">
        <button
          onClick={toggleSidebar}
          className="flex w-full items-center justify-center rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs font-sans font-medium text-zinc-600 hover:bg-zinc-50 dark:border-slate-800 dark:bg-[#0c0c0e] dark:text-slate-400 dark:hover:bg-slate-800/50 cursor-pointer"
        >
          {sidebarCollapsed ? <Icons.ChevronRight className="h-4 w-4" /> : <span className="text-[11px] font-mono tracking-wider">COLLAPSE SIDEBAR</span>}
        </button>
      </div>
    </aside>
  );
}
