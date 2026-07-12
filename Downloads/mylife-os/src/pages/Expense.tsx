import { TrendingDown, Plus, Download, Filter } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../components/ui/Table";

export default function Expense() {
  const transactions = [
    { date: "2026-07-10", merchant: "Amazon Web Services", category: "Infrastructure", amount: 48.20, account: "Business Credit" },
    { date: "2026-07-09", merchant: "Whole Foods Market", category: "Food & Groceries", amount: 82.50, account: "Debit Card" },
    { date: "2026-07-08", merchant: "Shell Fuel Station", category: "Transit", amount: 45.00, account: "Debit Card" },
    { date: "2026-07-06", merchant: "Vercel Pro Subscription", category: "Infrastructure", amount: 20.00, account: "Business Credit" },
    { date: "2026-07-05", merchant: "Local Coffee roasters", category: "Leisure", amount: 6.75, account: "Debit Card" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Expense Ledger
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Log, categorize, and audit individual transaction expenditures.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-1 h-3.5 w-3.5" /> Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-1 h-3.5 w-3.5" /> Export
          </Button>
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Log Expense
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Expenditures</CardTitle>
            <CardDescription>Audited cash outflows across accounts.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Merchant</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((t, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-mono text-xs">{t.date}</TableCell>
                    <TableCell className="font-semibold">{t.merchant}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{t.category}</Badge>
                    </TableCell>
                    <TableCell className="text-xs text-zinc-500">{t.account}</TableCell>
                    <TableCell className="text-right font-semibold font-mono text-zinc-900 dark:text-zinc-100">
                      -${t.amount.toFixed(2)}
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
              <CardTitle>Expenditure Focus</CardTitle>
              <CardDescription>Highest category expenses this cycle.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 font-sans text-sm">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Rent & Home</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">$2,150.00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Food & Groceries</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">$480.00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Infrastructure SaaS</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">$280.00</span>
              </div>
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between font-semibold">
                <span>Sum Expenditure</span>
                <span className="text-red-600 dark:text-red-400">$2,910.00</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
