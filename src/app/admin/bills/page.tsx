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
import { billingHistory, users, Bill, currentBillingRates } from '@/lib/data';
import { useState } from 'react';
import { GenerateBillDialog } from '@/components/admin/generate-bill-dialog';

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

  const billsWithUser = bills.map((bill) => {
    // Note: In a real app, the bill would have a userId to look up the user.
    // Here we'll just assign them cyclically for demonstration.
    const user = users.find(u => u.id === bill.id) || users[parseInt(bill.id) % users.length];
    return { ...bill, userName: user.name, userEmail: user.email };
  });

  const handleGenerateBill = (newBillData: {userId: string, reading: number}) => {
    const { userId, reading } = newBillData;
    const user = users.find(u => u.id === userId);
    if (!user) return;

    const amount = reading * currentBillingRates.ratePerCubicMeter + currentBillingRates.serviceCharge;
    const newBill: Bill = {
        id: userId,
        invoiceNumber: `INV-${new Date().getFullYear()}${Math.floor(Math.random() * 10000)}`,
        date: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        usage: reading,
        amount: amount,
        status: 'Due',
    };

    setBills(prevBills => [newBill, ...prevBills]);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>All Customer Bills</CardTitle>
            <CardDescription>A list of all bills in the system.</CardDescription>
        </div>
        <GenerateBillDialog users={users} onGenerateBill={handleGenerateBill} />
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
            {billsWithUser.map((bill, index) => (
              <TableRow key={`${bill.invoiceNumber}-${index}`}>
                <TableCell className="font-medium">{bill.invoiceNumber}</TableCell>
                <TableCell>{bill.userName}</TableCell>
                <TableCell>{bill.userEmail}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(bill.status)}>{bill.status}</Badge>
                </TableCell>
                <TableCell>{bill.date}</TableCell>
                <TableCell className="text-right">PKR {bill.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
