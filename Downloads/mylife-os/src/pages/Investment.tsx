import { Briefcase, ArrowUpRight, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../components/ui/Table";

export default function Investment() {
  const assets = [
    { ticker: "VTI", name: "Vanguard Total Stock ETF", type: "Index Fund", allocation: "55%", value: 24500.00, return: 8.4 },
    { ticker: "ETH", name: "Ethereum Ledger position", type: "CryptoAsset", allocation: "20%", value: 8900.00, return: 14.2 },
    { ticker: "GOOGL", name: "Alphabet Inc", type: "Single Equities", allocation: "15%", value: 6700.00, return: -2.1 },
    { ticker: "VXUS", name: "Vanguard International", type: "Index Fund", allocation: "10%", value: 4450.00, return: 3.1 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Investment Portfolio
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Consolidate and audit public index allocations, stock positions, and crypto holdings.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            Log Transaction
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Asset Class Allocations</CardTitle>
            <CardDescription>Consolidated equity hold balances.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Allocation</TableHead>
                  <TableHead>Current Value</TableHead>
                  <TableHead className="text-right">Unrealized Return</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assets.map((asset, idx) => (
                  <TableRow key={idx}>
                    <TableCell>
                      <div>
                        <span className="font-bold font-mono text-zinc-900 dark:text-zinc-50">{asset.ticker}</span>
                        <p className="text-xs text-zinc-400 line-clamp-1">{asset.name}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{asset.type}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{asset.allocation}</TableCell>
                    <TableCell className="font-semibold font-mono">${asset.value.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-semibold font-mono">
                      <span className={`inline-flex items-center ${asset.return >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                        {asset.return >= 0 ? "+" : ""}
                        {asset.return}%
                        {asset.return >= 0 ? (
                          <TrendingUp className="h-3.5 w-3.5 ml-1" />
                        ) : (
                          <TrendingDown className="h-3.5 w-3.5 ml-1" />
                        )}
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
              <CardTitle>Portfolio Growth</CardTitle>
              <CardDescription>Sum market equity.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col space-y-1">
                <span className="text-xs text-zinc-400 font-mono">NET PORTFOLIO VALUE</span>
                <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">$44,550.00</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Investments are automatically calculated based on ledger-inputted price indexes. Rebalance is recommended as crypto allocations exceed targeted 15% thresholds.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
