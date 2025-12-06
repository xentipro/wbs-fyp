'use client';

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
import { billingHistory, Bill } from "@/lib/data"
import { useEffect, useState } from "react";
import { PaymentDialog } from "@/components/dashboard/payment-dialog";
import { useToast } from "@/hooks/use-toast";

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
  const [loggedInUserId, setLoggedInUserId] = useState<string|null>(null);
  const [bills, setBills] = useState<Bill[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const userId = sessionStorage.getItem('loggedInUserId');
    setLoggedInUserId(userId);
    // Filter bills for the logged-in user when the component mounts
    const userBills = billingHistory
      .filter(bill => bill.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setBills(userBills);
  }, []);

  const handlePayment = (billId: string) => {
    // Update the status in the main data source
    const billIndex = billingHistory.findIndex(b => b.id === billId);
    if (billIndex !== -1) {
      billingHistory[billIndex].status = 'Paid';
    }
    
    // Update the local state to trigger a re-render
    const updatedBills = bills.map(bill => 
      bill.id === billId ? { ...bill, status: 'Paid' } : bill
    );
    setBills(updatedBills);

    toast({
      title: "Payment Successful",
      description: "Your bill has been marked as paid.",
    });
  };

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
            {bills.map((bill) => (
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
                    {bill.status !== "Paid" && (
                      <PaymentDialog bill={bill} onConfirmPayment={handlePayment} />
                    )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
