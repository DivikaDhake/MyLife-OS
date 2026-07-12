import { LineChart, Plus, ArrowUpRight, CheckCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../components/ui/Table";

export default function TradingJournal() {
  const trades = [
    { date: "2026-07-10", asset: "BTC/USD", action: "BUY LONG", entry: 58450, exit: 61200, return: 4.7, status: "Win" },
    { date: "2026-07-08", asset: "AAPL", action: "BUY LONG", entry: 182.40, exit: 184.20, return: 0.98, status: "Win" },
    { date: "2026-07-06", asset: "ETH/USD", action: "SELL SHORT", entry: 3410, exit: 3455, return: -1.3, status: "Loss" },
    { date: "2026-07-05", asset: "GOOGL", action: "BUY LONG", entry: 172.50, exit: 171.10, return: -0.8, status: "Loss" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Trading Journal
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Document trades, list risk-to-reward matrices, and record mental states during volatile asset shifts.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Log Trade Entry
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Trade Execution Ledger</CardTitle>
            <CardDescription>Audited historical stock and crypto executions.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Asset</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entry/Exit</TableHead>
                  <TableHead className="text-right">Return %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trades.map((trade, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-mono text-xs">{trade.date}</TableCell>
                    <TableCell className="font-bold">{trade.asset}</TableCell>
                    <TableCell>
                      <Badge variant={trade.action.startsWith("BUY") ? "success" : "destructive"}>
                        {trade.action}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      ${trade.entry.toLocaleString()} / ${trade.exit.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-semibold font-mono">
                      <span className={trade.return >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}>
                        {trade.return >= 0 ? "+" : ""}
                        {trade.return}%
                      </span>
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
              <CardTitle>Journal Metrics</CardTitle>
              <CardDescription>Risk parameters this billing cycle.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 font-sans text-sm">
              <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-900 pb-2">
                <span className="text-zinc-500">Overall Win Rate</span>
                <span className="font-bold text-emerald-600">58.3%</span>
              </div>
              <div className="flex justify-between border-b border-zinc-50 dark:border-zinc-900 pb-2">
                <span className="text-zinc-500">Risk-Reward Ratio</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">1 : 2.4</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-zinc-500">Emotional Discomfort Rate</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">Low (92% discipline)</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
