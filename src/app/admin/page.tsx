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
import { users, billingHistory } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

export default function AdminDashboardPage() {
    const totalRevenue = billingHistory.reduce((sum, bill) => sum + bill.amount, 0);
    const activeUsers = users.filter(u => u.status === 'Active').length;
    const outstandingBills = billingHistory.filter(b => b.status === 'Due' || b.status === 'Overdue').reduce((sum, bill) => sum + bill.amount, 0);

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
                    <div className="text-2xl font-bold">+2</div>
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
                        {users.slice(0, 4).map(user => (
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
