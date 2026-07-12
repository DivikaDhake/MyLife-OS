import { Percent, TrendingDown, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";

export default function Debt() {
  const debts = [
    { name: "Federal Student Loan B", balance: 12500, rate: 4.5, minPayment: 150, progress: 38 },
    { name: "Premium SaaS Venture Loan", balance: 8000, rate: 7.2, minPayment: 220, progress: 20 },
    { name: "Capital Chase Credit Card", balance: 2400, rate: 19.8, minPayment: 75, progress: 85 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Debt Snowball
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Model, optimize, and accelerate debt payoff strategies using snowball or avalanche systems.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Snowball Method
          </Button>
          <Button variant="outline" size="sm">
            Avalanche Method
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {debts.map((d, idx) => (
            <Card key={idx}>
              <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
                <div>
                  <CardTitle className="text-base font-bold">{d.name}</CardTitle>
                  <CardDescription className="font-mono text-xs mt-1">
                    Interest Rate: {d.rate}% • Min Monthly: ${d.minPayment}
                  </CardDescription>
                </div>
                <Badge variant={d.rate > 10 ? "destructive" : "warning"}>
                  {d.rate > 10 ? "High Rate" : "Standard Loan"}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm font-mono">
                  <span className="text-zinc-500">Paid Balance</span>
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    ${((d.balance * d.progress) / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })} Paid / ${d.balance.toLocaleString()} Total
                  </span>
                </div>
                <Progress value={d.progress} barClassName="bg-zinc-900 dark:bg-zinc-50" />
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>{d.progress}% Amortized</span>
                  <span>Remaining: ${((d.balance * (100 - d.progress)) / 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payoff Acceleration</CardTitle>
              <CardDescription>Extra monthly margin allocation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col space-y-1">
                <span className="text-xs text-zinc-400 font-mono">EXTRA ACCELERATOR BUDGET</span>
                <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">$450.00/Mo</span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                By routing $450 of your monthly surplus directly to the high-interest Chase Credit Card first (Avalanche), you will be completely debt-free by **April 2027**, saving **$1,240** in cumulative interest.
              </p>
              <Button size="sm" className="w-full">
                Simulate Amortization Timeline
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
