import { BarChart3, Download, RefreshCw, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Reports() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            System Reports
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Analyze, compile, and export consolidated performance metrics across health, financial, and routine systems.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-1 h-3.5 w-3.5" /> Re-index Auditor
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Available Exports</CardTitle>
            <CardDescription>Download structured JSON / CSV snapshots.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-white dark:bg-zinc-950">
              <div className="space-y-1">
                <span className="text-sm font-semibold">Financial ledger reports (PDF)</span>
                <p className="text-xs text-zinc-400">Includes budget balances, side incomes, and expense registers</p>
              </div>
              <Button size="sm" variant="secondary">
                <Download className="mr-1.5 h-4 w-4" /> Download
              </Button>
            </div>
            <div className="flex justify-between items-center p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-white dark:bg-zinc-950">
              <div className="space-y-1">
                <span className="text-sm font-semibold">Health & Biometrics snapshot (JSON)</span>
                <p className="text-xs text-zinc-400">Raw sleep, water intake, macro percentages, and cardiovascular history</p>
              </div>
              <Button size="sm" variant="secondary">
                <Download className="mr-1.5 h-4 w-4" /> Download
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Integrity Audit</CardTitle>
            <CardDescription>Verified local and backup database compliance indices.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Database Engine State</span>
              <Badge variant="success">Synchronized</Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Schema version code</span>
              <span className="font-mono text-xs">v1.2.4-migration</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">Pending backup records</span>
              <span className="font-semibold text-zinc-800 dark:text-zinc-200">0 records (Realtime)</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed pt-2 border-t border-zinc-50 dark:border-zinc-900">
              All financial transactions, habit milestones, and task checklists have been verified against client-side storage structures. System backup completed today.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
