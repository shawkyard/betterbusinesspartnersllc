import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DollarSign } from "lucide-react";

export default function CommissionCalculator() {
  const [setupAmount, setSetupAmount] = useState(120000); // $1,200
  const [monthlyAmount, setMonthlyAmount] = useState(29700); // $297

  // Setup: 60% sales, 40% BBP
  const setupSalesComm = Math.round(setupAmount * 0.6);
  const setupBbpComm = setupAmount - setupSalesComm;

  // Recurring: 50% support, then 25% sales / 75% BBP
  const supportCost = Math.round(monthlyAmount * 0.5);
  const remainder = monthlyAmount - supportCost;
  const monthlySalesComm = Math.round(remainder * 0.25);
  const monthlyBbpComm = remainder - monthlySalesComm;

  const formatCurrency = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Commission Calculator</h1>
          <p className="text-muted-foreground">
            Calculate sales commissions for Better Business Partners LLC
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Deal Details
              </CardTitle>
              <CardDescription>Enter setup and monthly amounts in dollars</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Setup Amount ($)</label>
                <Input
                  type="number"
                  value={setupAmount / 100}
                  onChange={(e) => setSetupAmount(Math.round(parseFloat(e.target.value || "0") * 100))}
                  placeholder="1200"
                  className="text-lg"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Monthly Recurring ($)</label>
                <Input
                  type="number"
                  value={monthlyAmount / 100}
                  onChange={(e) => setMonthlyAmount(Math.round(parseFloat(e.target.value || "0") * 100))}
                  placeholder="297"
                  className="text-lg"
                />
              </div>

              <Button className="w-full" size="lg">
                Calculate
              </Button>
            </CardContent>
          </Card>

          {/* Summary Section */}
          <Card>
            <CardHeader>
              <CardTitle>Total Commission (First Month)</CardTitle>
              <CardDescription>Sales person + BBP LLC split</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-muted-foreground mb-1">Sales Person Earns</p>
                <p className="text-3xl font-bold text-orange-600">
                  {formatCurrency(setupSalesComm + monthlySalesComm)}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-sm text-muted-foreground mb-1">BBP LLC Earns</p>
                <p className="text-3xl font-bold text-slate-700">
                  {formatCurrency(setupBbpComm + monthlyBbpComm)}
                </p>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground mb-1">Total Deal Value</p>
                <p className="text-2xl font-semibold">
                  {formatCurrency(setupAmount + monthlyAmount)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Breakdown Section */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Setup Commission</CardTitle>
              <CardDescription>One-time: 60% sales / 40% BBP</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Setup Amount</span>
                <span className="font-semibold">{formatCurrency(setupAmount)}</span>
              </div>
              <div className="flex justify-between items-center py-2 bg-orange-50 px-3 rounded">
                <span className="text-sm font-medium">Sales Person (60%)</span>
                <span className="font-bold text-orange-600">{formatCurrency(setupSalesComm)}</span>
              </div>
              <div className="flex justify-between items-center py-2 bg-slate-50 px-3 rounded">
                <span className="text-sm font-medium">BBP LLC (40%)</span>
                <span className="font-bold text-slate-700">{formatCurrency(setupBbpComm)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recurring Commission</CardTitle>
              <CardDescription>Monthly: 50% support, then 25% sales / 75% BBP</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Monthly Amount</span>
                <span className="font-semibold">{formatCurrency(monthlyAmount)}</span>
              </div>
              <div className="flex justify-between items-center py-2 bg-red-50 px-3 rounded">
                <span className="text-sm font-medium">Support & Licensing (50%)</span>
                <span className="font-bold text-red-600">{formatCurrency(supportCost)}</span>
              </div>
              <div className="flex justify-between items-center py-2 bg-orange-50 px-3 rounded">
                <span className="text-sm font-medium">Sales Person (25% of remainder)</span>
                <span className="font-bold text-orange-600">{formatCurrency(monthlySalesComm)}</span>
              </div>
              <div className="flex justify-between items-center py-2 bg-slate-50 px-3 rounded">
                <span className="text-sm font-medium">BBP LLC (75% of remainder)</span>
                <span className="font-bold text-slate-700">{formatCurrency(monthlyBbpComm)}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formula Reference */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Commission Formula</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm font-mono">
            <div>
              <p className="font-semibold mb-2">Setup Commission:</p>
              <p className="text-muted-foreground">Sales = Setup Amount × 60%</p>
              <p className="text-muted-foreground">BBP = Setup Amount × 40%</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Recurring Commission:</p>
              <p className="text-muted-foreground">Support Cost = Monthly Amount × 50%</p>
              <p className="text-muted-foreground">Remainder = Monthly Amount - Support Cost</p>
              <p className="text-muted-foreground">Sales = Remainder × 25%</p>
              <p className="text-muted-foreground">BBP = Remainder × 75%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
