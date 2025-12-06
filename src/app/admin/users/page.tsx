'use client';

import { useEffect, useState } from "react";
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
import { Badge } from "@/components/ui/badge";
import { users as initialUsers, User } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { AddUserDialog } from "@/components/admin/add-user-dialog";
import { EditUserDialog } from "@/components/admin/edit-user-dialog";

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>(initialUsers);
    const { toast } = useToast();

    useEffect(() => {
        // This is a simple way to refresh the user list if it's updated elsewhere.
        // In a real app with a database, you'd likely re-fetch or use websockets.
        const interval = setInterval(() => {
            // A simple check to see if the array reference or length has changed.
            if (initialUsers !== users || initialUsers.length !== users.length) {
                setUsers([...initialUsers]);
            }
            // A more robust check could be to stringify and compare, but that's expensive.
            // For this mock, we'll just check for updates periodically.
            setUsers([...initialUsers]);

        }, 1000); // Poll every second
        return () => clearInterval(interval);
    }, [users]);

    const handleAddUser = (newUser: Omit<User, 'id' | 'status' | 'joinDate'>) => {
        const userToAdd: User = {
            ...newUser,
            id: (initialUsers.length + 1).toString(),
            status: 'Active',
            joinDate: new Date().toISOString().split('T')[0]
        }
        initialUsers.push(userToAdd);
        setUsers([...initialUsers]);
    }

    const handleEditUser = (updatedUser: User) => {
        const userIndex = initialUsers.findIndex(user => user.id === updatedUser.id);
        if (userIndex > -1) {
            initialUsers[userIndex] = updatedUser;
        }
        setUsers([...initialUsers]);
    }

    const handleDeleteUser = (userId: string) => {
        const userIndex = initialUsers.findIndex(user => user.id === userId);
        if (userIndex > -1) {
            initialUsers.splice(userIndex, 1);
        }
        setUsers([...initialUsers]);
        toast({
            title: "User Deleted",
            description: "The user has been successfully removed.",
        })
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>View and manage all user accounts in the system.</CardDescription>
                </div>
                <AddUserDialog onAddUser={handleAddUser} />
            </CardHeader>
            <CardContent>
               <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Address</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Join Date</TableHead>
                             <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map(user => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell className="hidden md:table-cell">{user.address}</TableCell>
                                <TableCell><Badge variant={user.status === 'Active' ? 'secondary' : 'outline'}>{user.status}</Badge></TableCell>
                                <TableCell className="hidden md:table-cell">{user.joinDate}</TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                        <EditUserDialog user={user} onEditUser={handleEditUser}>
                                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>
                                        </EditUserDialog>
                                        <DropdownMenuItem onClick={() => handleDeleteUser(user.id)}>Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
