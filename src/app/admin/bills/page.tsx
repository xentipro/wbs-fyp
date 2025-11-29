'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { billingHistory, users, Bill } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

function getBadgeVariant(status: string): 'secondary' | 'destructive' | 'default' {
  switch (status) {
    case 'Paid':
      return 'secondary';
    case 'Due':
      return 'destructive';
    case 'Overdue':
      return 'destructive';
    default:
      return 'default';
  }
}

export default function AdminBillsPage() {
  const [bills, setBills] = useState<Bill[]>(billingHistory);
  const { toast } = useToast();

  const billsWithUser = bills.map((bill) => {
    // Note: In a real app, the bill would have a userId to look up the user.
    // Here we'll just assign them cyclically for demonstration.
    const user = users[parseInt(bill.id) % users.length];
    return { ...bill, userName: user.name, userEmail: user.email };
  });

  const handleGenerateBills = () => {
    toast({
      title: 'Generating Bills...',
      description: 'New bills are being generated for all active users.',
    });
    // This is a simulation. In a real app, this would trigger a backend process.
    setTimeout(() => {
        toast({
            title: "Bills Generated",
            description: "New bills for the current period have been successfully generated.",
        })
    }, 2000)
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>All Customer Bills</CardTitle>
            <CardDescription>A list of all bills in the system.</CardDescription>
        </div>
        <Button onClick={handleGenerateBills}>Generate New Bills</Button>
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
                <TableCell className="font-medium">{bill.invoiceNumber}</TableCell>
                <TableCell>{bill.userName}</TableCell>
                <TableCell>{bill.userEmail}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(bill.status)}>{bill.status}</Badge>
                </TableCell>
                <TableCell>{bill.date}</TableCell>
                <TableCell className="text-right">${bill.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
