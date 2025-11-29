import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { billingHistory, users } from "@/lib/data";

function getBadgeVariant(
  status: string
): "secondary" | "destructive" | "default" {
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

export default function AdminBillsPage() {
  const billsWithUser = billingHistory.map((bill) => {
    // Note: In a real app, the bill would have a userId to look up the user.
    // Here we'll just assign them cyclically for demonstration.
    const user = users[parseInt(bill.id) % users.length];
    return { ...bill, userName: user.name, userEmail: user.email };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Customer Bills</CardTitle>
        <CardDescription>A list of all bills in the system.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {billsWithUser.map((bill) => (
              <TableRow key={bill.id}>
                <TableCell className="font-medium">
                  {bill.invoiceNumber}
                </TableCell>
                <TableCell>{bill.userName}</TableCell>
                <TableCell>{bill.userEmail}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(bill.status)}>
                    {bill.status}
                  </Badge>
                </TableCell>
                <TableCell>{bill.date}</TableCell>
                <TableCell className="text-right">
                  ${bill.amount.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
