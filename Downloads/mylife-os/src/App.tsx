import { useNavigationStore } from "./stores/navigationStore";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { MainWorkspace } from "./components/layout/MainWorkspace";
import { RightPanel } from "./components/layout/RightPanel";
import { cn } from "./lib/utils";

export default function App() {
  const { sidebarCollapsed } = useNavigationStore();

  return (
    <div className="min-h-screen w-full bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors duration-200">
      {/* Sidebar Component */}
      <Sidebar />

      {/* Primary Layout Wrapper */}
      <div
        className={cn(
          "flex min-h-screen flex-col transition-all duration-300 ease-in-out",
          sidebarCollapsed ? "md:pl-16" : "md:pl-64"
        )}
      >
        {/* Header Suite */}
        <Header />

        {/* Workspace + Right Panel Group */}
        <div className="flex flex-1 overflow-hidden">
          {/* Central Workspace Page Render */}
          <MainWorkspace />

          {/* Right contextual panel */}
          <RightPanel />
        </div>
      </div>
    </div>
  );
}
