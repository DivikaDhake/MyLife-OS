import { Wallet, Plus, AlertCircle, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";

export default function Budget() {
  const budgets = [
    { category: "Housing & Utilities", allocated: 2200, spent: 2150, alert: false },
    { category: "Food & Groceries", allocated: 600, spent: 480, alert: false },
    { category: "Transit & Fuel", allocated: 350, spent: 390, alert: true },
    { category: "Entertainment & Leisure", allocated: 400, spent: 120, alert: false },
    { category: "Upskilling & Books", allocated: 250, spent: 200, alert: false },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Budget Planner
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Isolate zero-based allocations to guarantee an explicit monthly saving rate margin.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-1 h-3.5 w-3.5 animate-spin-hover" /> Recalculate
          </Button>
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> New Pool
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Allocations</CardTitle>
              <CardDescription>Monthly spending caps and limits.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {budgets.map((b, idx) => {
                const percent = Math.round((b.spent / b.allocated) * 100);
                return (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100">{b.category}</span>
                        {b.alert && (
                          <Badge variant="destructive" className="flex items-center space-x-1 py-0">
                            <AlertCircle className="h-3 w-3" /> <span>Over Limit</span>
                          </Badge>
                        )}
                      </div>
                      <span className="text-zinc-500 dark:text-zinc-400 font-mono">
                        ${b.spent} / <span className="text-zinc-400">${b.allocated}</span> ({percent}%)
                      </span>
                    </div>
                    <Progress
                      value={percent}
                      barClassName={b.alert ? "bg-red-500 dark:bg-red-600" : percent > 85 ? "bg-amber-500" : "bg-emerald-500"}
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 border border-zinc-800 dark:border-zinc-200">
            <CardHeader>
              <CardTitle className="text-white dark:text-zinc-950">Discipline Score</CardTitle>
              <CardDescription className="text-zinc-400 dark:text-zinc-600">Based on zero-based margin adherence.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="text-4xl font-bold font-mono">94.8</h4>
              <p className="text-xs text-zinc-300 dark:text-zinc-500 leading-relaxed">
                Excellent! Your current surplus matches your savings projections. You have a $620 liquid buffer remaining for this billing cycle.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Allocation Summary</CardTitle>
              <CardDescription>Overall ratios of pool budgets.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 font-sans text-sm">
              <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-900 pb-2">
                <span className="text-zinc-500">Fixed Expenses (Needs)</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">55%</span>
              </div>
              <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-900 pb-2">
                <span className="text-zinc-500">Flexible Expenses (Wants)</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">20%</span>
              </div>
              <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-900 pb-2">
                <span className="text-zinc-500">Guaranteed Savings (Margin)</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">25%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
