
import {
  CreditCard,
  DollarSign,
  Droplets,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { billingHistory, usageData } from "@/lib/data"
import { UsageOverviewChart } from "@/components/dashboard/usage-overview-chart"
import { MeterReadingForm } from "@/components/dashboard/meter-reading-form"

export default function DashboardPage() {
    const totalSpent = billingHistory.filter(b => b.status === 'Paid').reduce((sum, bill) => sum + bill.amount, 0);
    const averageUsage = usageData.reduce((sum, data) => sum + data.usage, 0) / usageData.length;
    const currentBill = billingHistory.find(b => b.status === 'Due');

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Spent
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">PKR {totalSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Based on all-time paid bills
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Monthly Usage
            </CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageUsage.toFixed(1)} m³</div>
            <p className="text-xs text-muted-foreground">
              Over the last 7 months
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Bill</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">PKR {currentBill?.amount.toFixed(2) ?? '0.00'}</div>
            <p className="text-xs text-muted-foreground">
              {currentBill ? `Due on ${currentBill.dueDate}` : 'No outstanding bills'}
            </p>
          </CardContent>
        </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                Last Month vs. Prior
                </CardTitle>
                <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-destructive">-12.7%</div>
                <p className="text-xs text-muted-foreground">
                vs. previous month
                </p>
            </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Usage Overview</CardTitle>
            <CardDescription>
              Your water usage over the last 7 months.
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <UsageOverviewChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Submit Meter Reading</CardTitle>
            <CardDescription>
              Enter your latest meter reading to check for anomalies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <MeterReadingForm />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
