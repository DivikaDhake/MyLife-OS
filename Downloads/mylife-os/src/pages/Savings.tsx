import { PiggyBank, Plus, TrendingUp } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";

export default function Savings() {
  const buckets = [
    { name: "Emergency Buffer Fund (6-Mo)", target: 15000, current: 15000, category: "Security" },
    { name: "Q1 Tokyo, Japan Travel", target: 4500, current: 2800, category: "Leisure" },
    { name: "PostgreSQL Server Scaling", target: 2000, current: 1200, category: "Tech Venture" },
    { name: "Tax Reserve Margin Pool", target: 8000, current: 6500, category: "Tax Liability" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Savings Goals
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Isolate and protect liquid capital within dedicated multi-objective savings buckets.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Create Bucket
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {buckets.map((b, idx) => {
          const percent = Math.round((b.current / b.target) * 100);
          return (
            <Card key={idx} className="group hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-center mb-2">
                  <Badge variant={percent === 100 ? "success" : "secondary"}>{b.category}</Badge>
                  {percent === 100 && <Badge variant="success">Fully Funded</Badge>}
                </div>
                <CardTitle className="text-base font-bold text-zinc-800 dark:text-zinc-100">{b.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm font-mono">
                  <span className="text-zinc-500">Capital Saved</span>
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    ${b.current.toLocaleString()} / <span className="text-zinc-400">${b.target.toLocaleString()}</span>
                  </span>
                </div>
                <Progress
                  value={percent}
                  barClassName={percent === 100 ? "bg-emerald-500" : "bg-zinc-900 dark:bg-zinc-50"}
                />
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>{percent}% Completed</span>
                  {percent < 100 && <span>Need ${b.target - b.current} more</span>}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
