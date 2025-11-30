import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { billingHistory } from "@/lib/data"

function getBadgeVariant(status: string): "secondary" | "destructive" | "default" {
    switch (status) {
        case "Paid":
            return "secondary";
        case "Due":
            return "destructive";
        case "Overdue":
            return "destructive";
        default:
            return "default";
    }
}

export default function BillingHistoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Billing History</CardTitle>
        <CardDescription>A list of your past water bills.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Usage</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {billingHistory.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">{bill.invoiceNumber}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(bill.status)}>
                    {bill.status}
                  </Badge>
                </TableCell>
                <TableCell>{bill.date}</TableCell>
                <TableCell>{bill.usage} m³</TableCell>
                <TableCell className="text-right">PKR {bill.amount.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                    {bill.status !== "Paid" && <Button size="sm">Pay Now</Button>}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
