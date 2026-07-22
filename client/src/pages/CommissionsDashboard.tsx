import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/_core/hooks/useAuth";
import { DollarSign, Users, TrendingUp, Clock } from "lucide-react";

export default function CommissionsDashboard() {
  const { user } = useAuth();
  const [newSalesperson, setNewSalesperson] = useState({ name: "", email: "", phone: "" });
  const [showNewForm, setShowNewForm] = useState(false);

  // Queries
  const dashboardQuery = trpc.commissions.getDashboardData.useQuery();
  const createSalespersonMutation = trpc.commissions.createSalesperson.useMutation();

  const handleCreateSalesperson = async () => {
    if (!newSalesperson.name || !newSalesperson.email) return;
    try {
      await createSalespersonMutation.mutateAsync(newSalesperson);
      setNewSalesperson({ name: "", email: "", phone: "" });
      setShowNewForm(false);
      dashboardQuery.refetch();
    } catch (error) {
      console.error("Failed to create salesperson:", error);
    }
  };

  const formatCurrency = (cents: number) => `$${(cents / 100).toFixed(2)}`;

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background p-6 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              You don't have permission to access this dashboard.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const data = dashboardQuery.data;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Sales Commission Dashboard</h1>
          <p className="text-muted-foreground">Track sales, commissions, and payouts</p>
        </div>

        {/* Summary Cards */}
        {data && (
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total MRR</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(data.totalMrr)}</div>
                <p className="text-xs text-muted-foreground">Monthly recurring revenue</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{data.sales.length}</div>
                <p className="text-xs text-muted-foreground">Deals closed</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Payouts</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(
                    data.commissions
                      .filter((c) => c.status === "pending")
                      .reduce((sum, c) => sum + c.salesCommission, 0)
                  )}
                </div>
                <p className="text-xs text-muted-foreground">To salespeople</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Salespeople</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{data.salespeople.length}</div>
                <p className="text-xs text-muted-foreground">Active team members</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Salespeople Summary */}
        <Card className="mb-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Salespeople</CardTitle>
              <CardDescription>Commission summary by salesperson</CardDescription>
            </div>
            <Button onClick={() => setShowNewForm(!showNewForm)} size="sm">
              {showNewForm ? "Cancel" : "Add Salesperson"}
            </Button>
          </CardHeader>
          <CardContent>
            {showNewForm && (
              <div className="mb-6 p-4 bg-muted rounded-lg space-y-3">
                <Input
                  placeholder="Name"
                  value={newSalesperson.name}
                  onChange={(e) => setNewSalesperson({ ...newSalesperson, name: e.target.value })}
                />
                <Input
                  placeholder="Email"
                  type="email"
                  value={newSalesperson.email}
                  onChange={(e) => setNewSalesperson({ ...newSalesperson, email: e.target.value })}
                />
                <Input
                  placeholder="Phone (optional)"
                  value={newSalesperson.phone}
                  onChange={(e) => setNewSalesperson({ ...newSalesperson, phone: e.target.value })}
                />
                <Button
                  onClick={handleCreateSalesperson}
                  disabled={createSalespersonMutation.isPending}
                  className="w-full"
                >
                  {createSalespersonMutation.isPending ? "Creating…" : "Create Salesperson"}
                </Button>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 font-semibold">Email</th>
                    <th className="text-right py-3 px-4 font-semibold">Sales</th>
                    <th className="text-right py-3 px-4 font-semibold">Total Earned</th>
                    <th className="text-right py-3 px-4 font-semibold">Pending</th>
                    <th className="text-right py-3 px-4 font-semibold">Paid</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.summaryBySalesperson.map((summary) => (
                    <tr key={summary.salesperson.id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4">{summary.salesperson.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{summary.salesperson.email}</td>
                      <td className="py-3 px-4 text-right">{summary.salesCount}</td>
                      <td className="py-3 px-4 text-right font-semibold">
                        {formatCurrency(summary.totalEarned)}
                      </td>
                      <td className="py-3 px-4 text-right text-orange-600">
                        {formatCurrency(summary.totalPending)}
                      </td>
                      <td className="py-3 px-4 text-right text-green-600">
                        {formatCurrency(summary.totalPaid)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Sales */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>Latest deals and their commissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Customer</th>
                    <th className="text-left py-3 px-4 font-semibold">Salesperson</th>
                    <th className="text-right py-3 px-4 font-semibold">Setup</th>
                    <th className="text-right py-3 px-4 font-semibold">Monthly</th>
                    <th className="text-right py-3 px-4 font-semibold">Sales Comm</th>
                    <th className="text-right py-3 px-4 font-semibold">BBP Comm</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.sales.slice(0, 10).map((sale) => {
                    const sp = data.salespeople.find((s) => s.id === sale.salespersonId);
                    const saleComms = data.commissions.filter((c) => c.saleId === sale.id);
                    const totalSalesComm = saleComms.reduce((sum, c) => sum + c.salesCommission, 0);
                    const totalBbpComm = saleComms.reduce((sum, c) => sum + c.bbpCommission, 0);

                    return (
                      <tr key={sale.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4 font-medium">{sale.customerName}</td>
                        <td className="py-3 px-4 text-muted-foreground">{sp?.name}</td>
                        <td className="py-3 px-4 text-right">{formatCurrency(sale.setupAmount)}</td>
                        <td className="py-3 px-4 text-right">{formatCurrency(sale.monthlyRecurring)}</td>
                        <td className="py-3 px-4 text-right font-semibold text-orange-600">
                          {formatCurrency(totalSalesComm)}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-slate-600">
                          {formatCurrency(totalBbpComm)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
