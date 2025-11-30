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
  // Use state to trigger re-renders, but the source of truth is billingHistory
  const [bills, setBills] = useState<Bill[]>(billingHistory);

  const billsWithUser = bills.map((bill) => {
    const user = users.find(u => u.id === bill.userId);
    return { ...bill, userName: user?.name ?? 'N/A', userEmail: user?.email ?? 'N/A' };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleGenerateBill = (newBillData: {userId: string, reading: number}) => {
    const { userId, reading } = newBillData;
    const user = users.find(u => u.id === userId);
    if (!user) return;

    const amount = reading * currentBillingRates.ratePerCubicMeter + currentBillingRates.serviceCharge;
    const newBill: Bill = {
        id: (billingHistory.length + 1).toString(),
        userId: userId,
        invoiceNumber: `INV-${new Date().getFullYear()}${Math.floor(Math.random() * 10000)}`,
        date: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        usage: reading,
        amount: amount,
        status: 'Due',
    };

    // Mutate the "global" data source and update state to re-render
    billingHistory.unshift(newBill);
    setBills([...billingHistory]);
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
