import { TrendingUp, Plus, DollarSign, Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../components/ui/Table";

export default function Income() {
  const incomes = [
    { date: "2026-07-01", source: "Primary SaaS Payroll Corp", category: "Salary", amount: 6500.00, account: "Checking Account" },
    { date: "2026-07-05", source: "SaaS Mobile app Sales", category: "Digital Product", amount: 1250.00, account: "Stripe Depot" },
    { date: "2026-07-08", source: "Index fund dividend payout", category: "Investment Inflow", amount: 120.00, account: "Brokerage" },
    { date: "2026-07-10", source: "Technical Consulting freelance", category: "Consulting", amount: 800.00, account: "Checking Account" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Income Log
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Document salaries, consulting gigs, digital sales, and dividend cash flows.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Add Income
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Inflow Audit Ledgers</CardTitle>
            <CardDescription>Verified income entries received this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incomes.map((inc, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-mono text-xs">{inc.date}</TableCell>
                    <TableCell className="font-semibold">{inc.source}</TableCell>
                    <TableCell>
                      <Badge variant="success">{inc.category}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold font-mono text-emerald-600 dark:text-emerald-400">
                      +${inc.amount.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Inflow Summary</CardTitle>
              <CardDescription>Aggregated totals this period.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col space-y-1">
                <span className="text-xs text-zinc-400 font-mono">TOTAL REVENUES (JULY)</span>
                <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">$8,670.00</span>
              </div>
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 space-y-2 text-xs font-sans">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Regular Salary</span>
                  <span>75%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Side Hustles</span>
                  <span>23%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Investments</span>
                  <span>2%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
