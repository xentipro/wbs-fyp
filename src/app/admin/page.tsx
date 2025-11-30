'use client';

import { useState, useEffect } from "react";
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
import { DollarSign, Users, Activity, FileWarning } from "lucide-react"
import { users as initialUsers, billingHistory as initialBillingHistory } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

export default function AdminDashboardPage() {
    const [users, setUsers] = useState(initialUsers);
    const [billingHistory, setBillingHistory] = useState(initialBillingHistory);

    useEffect(() => {
        // Poll for changes in the mock data since we don't have a real database.
        const interval = setInterval(() => {
            if (initialUsers.length !== users.length || initialBillingHistory.length !== billingHistory.length) {
                setUsers([...initialUsers]);
                setBillingHistory([...initialBillingHistory]);
            }
        }, 1000); // Check every second

        return () => clearInterval(interval);
    }, [users.length, billingHistory.length]);

    const totalRevenue = billingHistory.reduce((sum, bill) => sum + bill.amount, 0);
    const activeUsers = users.filter(u => u.status === 'Active').length;
    const outstandingBills = billingHistory.filter(b => b.status === 'Due' || b.status === 'Overdue').reduce((sum, bill) => sum + bill.amount, 0);
    const recentUsers = [...users].sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime()).slice(0, 4);

  return (
    <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">PKR {totalRevenue.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">All-time revenue from all users</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{activeUsers}</div>
                    <p className="text-xs text-muted-foreground">out of {users.length} total users</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Outstanding Bills</CardTitle>
                    <FileWarning className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">PKR {outstandingBills.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">Total amount of unpaid bills</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Recent Signups</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+{users.filter(u => new Date(u.joinDate) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}</div>
                    <p className="text-xs text-muted-foreground">in the last 30 days</p>
                </CardContent>
            </Card>
         </div>
         <Card>
            <CardHeader>
                <CardTitle>Recent Users</CardTitle>
                <CardDescription>A list of recently registered users.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Join Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentUsers.map(user => (
                            <TableRow key={user.id}>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell><Badge variant={user.status === 'Active' ? 'secondary' : 'outline'}>{user.status}</Badge></TableCell>
                                <TableCell>{user.joinDate}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
         </Card>
    </div>
  )
}
