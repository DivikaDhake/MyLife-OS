import { LayoutDashboard, TrendingUp, Target, Flame, DollarSign, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Progress } from "../components/ui/Progress";
import { Button } from "../components/ui/Button";
import { useNavigationStore } from "../stores/navigationStore";
import { type ActiveTab } from "../types";

export default function Dashboard() {
  const { setActiveTab } = useNavigationStore();

  const metrics = [
    {
      title: "Today's Routine Completed",
      value: "68%",
      description: "5 of 8 routine sequences done",
      icon: Flame,
      color: "text-amber-500",
      progress: 68,
      tab: "daily-routine" as ActiveTab,
    },
    {
      title: "Active Quarter Goals",
      value: "3 of 4 Active",
      description: "Next goal: Launch SaaS MVP",
      icon: Target,
      color: "text-blue-500",
      progress: 75,
      tab: "goals" as ActiveTab,
    },
    {
      title: "Monthly Savings Target",
      value: "$1,850 Saved",
      description: "$150 away from goal",
      icon: DollarSign,
      color: "text-emerald-500",
      progress: 92,
      tab: "savings" as ActiveTab,
    },
    {
      title: "Trading Margin Win Rate",
      value: "58.3%",
      description: "+4.2% since last week",
      icon: TrendingUp,
      color: "text-purple-500",
      progress: 58,
      tab: "trading-journal" as ActiveTab,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Dynamic Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-zinc-900 px-6 py-8 sm:px-8 dark:bg-indigo-950/20 text-white border border-zinc-800 dark:border-slate-800/80 shadow-lg">
        <div className="relative z-10 max-w-2xl">
          <Badge variant="success" className="mb-4 bg-emerald-500 text-white dark:bg-emerald-500/10 dark:text-emerald-400 font-mono tracking-wider text-[10px] uppercase py-1 border-none">
            System Synchronized
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight leading-tight dark:text-white">
            Welcome back to MyLife OS
          </h1>
          <p className="mt-2 text-sm text-zinc-300 dark:text-slate-300 max-w-lg leading-relaxed">
            Your daily dashboard tracks routine checklists, financial objectives, career studies, and active project timelines in one central workspace.
          </p>
        </div>
        {/* Abstract design element */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-12 opacity-20 dark:opacity-40 blur-2xl pointer-events-none">
          <div className="h-64 w-64 rounded-full bg-indigo-500" />
        </div>
      </div>

      {/* Grid Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <Card key={idx} className="group hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <span className="text-xs font-semibold font-mono tracking-wider text-zinc-400 uppercase">
                  {metric.title}
                </span>
                <div className="rounded-full bg-zinc-50 dark:bg-zinc-900 p-2 text-zinc-500 dark:text-zinc-400 group-hover:bg-zinc-100 dark:group-hover:bg-zinc-800 transition-colors">
                  <Icon className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {metric.value}
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  {metric.description}
                </p>
                <div className="mt-4 space-y-2">
                  <Progress value={metric.progress} size="sm" />
                  <button
                    onClick={() => setActiveTab(metric.tab)}
                    className="inline-flex items-center text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-sans cursor-pointer group-hover:translate-x-1 transition-transform"
                  >
                    Manage Module <ArrowRight className="ml-1 h-3 w-3" />
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Panel Division */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Priority Focus</CardTitle>
            <CardDescription>Direct action items linked to your current quarter goals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-900">
              <input type="checkbox" className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-950 cursor-pointer" defaultChecked />
              <div className="flex-1">
                <span className="text-sm font-medium line-through text-zinc-400 dark:text-zinc-500">Record YouTube Episode Script draft</span>
                <p className="text-xs text-zinc-400">Media Planning</p>
              </div>
              <Badge variant="secondary">Done</Badge>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-900">
              <input type="checkbox" className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-950 cursor-pointer" />
              <div className="flex-1">
                <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Rebalance investment portfolio ledger</span>
                <p className="text-xs text-zinc-400">Finance</p>
              </div>
              <Badge variant="warning">High Priority</Badge>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-900">
              <input type="checkbox" className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-950 cursor-pointer" />
              <div className="flex-1">
                <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Review Drizzle ORM schemas and schema design</span>
                <p className="text-xs text-zinc-400">Career & Study</p>
              </div>
              <Badge variant="info">Learning</Badge>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => setActiveTab("projects")}>
              View All Work Tasks
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Global Metrics Hub</CardTitle>
            <CardDescription>Overall tracking rates across systems.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-zinc-500 dark:text-zinc-400">Routine Check-In Streak</span>
                <span className="text-zinc-900 dark:text-zinc-100">12 Days</span>
              </div>
              <Progress value={85} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-zinc-500 dark:text-zinc-400">Debt Amortization Target</span>
                <span className="text-zinc-900 dark:text-zinc-100">42% Cleared</span>
              </div>
              <Progress value={42} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-zinc-500 dark:text-zinc-400">Active Course Progress</span>
                <span className="text-zinc-900 dark:text-zinc-100">76% Syllabus done</span>
              </div>
              <Progress value={76} />
            </div>
            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-900/50 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-zinc-400 uppercase font-mono">Financial Balance</p>
                <h4 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">$24,930.50</h4>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setActiveTab("budget")}>
                Ledger Sync
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
