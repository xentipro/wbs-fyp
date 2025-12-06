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
import { Badge } from "@/components/ui/badge";
import { User } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { AddUserDialog } from "@/components/admin/add-user-dialog";
import { EditUserDialog } from "@/components/admin/edit-user-dialog";
import { useCollection } from "@/firebase/firestore/use-collection";
import { collection, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { useFirestore } from "@/firebase";

export default function AdminUsersPage() {
    const firestore = useFirestore();
    const { data: users, loading } = useCollection<User>(firestore ? collection(firestore, 'users') : null);
    const { toast } = useToast();

    const handleAddUser = async (newUser: Omit<User, 'id' | 'status' | 'joinDate'>) => {
        if (!firestore) return;
        try {
            await addDoc(collection(firestore, 'users'), {
                ...newUser,
                status: 'Active',
                joinDate: new Date().toISOString().split('T')[0]
            });
            toast({
                title: 'User Added',
                description: `${newUser.name} has been added to the system.`,
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to add user.',
            });
        }
    }

    const handleEditUser = async (updatedUser: User) => {
        if (!firestore || !updatedUser.id) return;
        try {
            const userRef = doc(firestore, 'users', updatedUser.id);
            await updateDoc(userRef, { ...updatedUser });
             toast({
                title: 'User Updated',
                description: `${updatedUser.name}'s details have been updated.`,
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to update user.',
            });
        }
    }

    const handleDeleteUser = async (userId: string) => {
        if (!firestore) return;
        try {
            await deleteDoc(doc(firestore, 'users', userId));
            toast({
                title: "User Deleted",
                description: "The user has been successfully removed.",
            })
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to delete user.',
            });
        }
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
                        {loading && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center">Loading...</TableCell>
                            </TableRow>
                        )}
                        {!loading && users?.map(user => (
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
                                        <DropdownMenuItem onClick={() => handleDeleteUser(user.id!)}>Delete</DropdownMenuItem>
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
