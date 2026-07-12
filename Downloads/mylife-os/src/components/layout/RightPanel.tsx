import { Sparkles, MessageSquare, Zap, Target } from "lucide-react";
import { useNavigationStore } from "../../stores/navigationStore";
import { cn } from "../../lib/utils";
import { Badge } from "../ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";

export function RightPanel() {
  const { activeTab, rightPanelOpen, toggleRightPanel } = useNavigationStore();

  return (
    <aside
      className={cn(
        "hidden xl:flex w-80 shrink-0 flex-col border-l border-zinc-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0c0c0e] transition-all overflow-y-auto space-y-6"
      )}
    >
      {/* OS Co-Pilot Context Assistant */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className="rounded-lg bg-zinc-900 p-1.5 text-white dark:bg-indigo-600 dark:text-white">
            <Sparkles className="h-4 w-4 animate-pulse" />
          </div>
          <h4 className="font-sans text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
            MyLife Copilot
          </h4>
        </div>

        <Card className="bg-zinc-50/50 dark:bg-[#09090b]/40 border-zinc-100 dark:border-slate-800/80">
          <CardContent className="p-4 space-y-3 font-sans text-xs leading-relaxed text-zinc-500 dark:text-slate-400">
            <p>
              Greeting, Admin! Your focus today is on completing the **Application Foundation** code packages.
            </p>
            <div className="flex items-center text-[10px] font-mono font-bold text-amber-500 uppercase">
              <Zap className="h-3 w-3 mr-1" /> Active Recommendation
            </div>
            <p className="bg-white dark:bg-[#0c0c0e] p-2.5 rounded border border-zinc-100 dark:border-slate-800 text-zinc-700 dark:text-slate-300">
              Your evening routine has a 4% compliance drop. Try booking your budget log strictly at 10 PM.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Systems Status Monitor */}
      <div className="space-y-3">
        <h5 className="font-sans text-[10px] font-bold tracking-wider text-zinc-400 dark:text-slate-500 uppercase">
          Autonomous Systems
        </h5>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center p-2 border border-zinc-50 dark:border-slate-800/60 rounded bg-zinc-50/10 dark:bg-slate-900/10">
            <span className="text-zinc-500 dark:text-slate-400">Scheduler Engine</span>
            <Badge variant="success">Online</Badge>
          </div>
          <div className="flex justify-between items-center p-2 border border-zinc-50 dark:border-slate-800/60 rounded bg-zinc-50/10 dark:bg-slate-900/10">
            <span className="text-zinc-500 dark:text-slate-400">Sync Pipeline</span>
            <Badge variant="success">Synced</Badge>
          </div>
          <div className="flex justify-between items-center p-2 border border-zinc-50 dark:border-slate-800/60 rounded bg-zinc-50/10 dark:bg-slate-900/10">
            <span className="text-zinc-500 dark:text-slate-400">Telemetry Log</span>
            <Badge variant="secondary">Idle</Badge>
          </div>
        </div>
      </div>
    </aside>
  );
}
