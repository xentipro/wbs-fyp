'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { currentBillingRates } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { users } from "@/lib/data";

export default function AdminBillingPage() {
    const { toast } = useToast();

    const handleSave = () => {
        toast({
            title: "Settings Saved",
            description: "Billing rates have been updated.",
        });
    }

    const handleGenerateBill = () => {
        toast({
            title: "Bills Generated",
            description: "New bills have been generated for the selected user.",
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Billing Settings</CardTitle>
                <CardDescription>Manage billing rates and generate new bills for users.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="rate">Rate per Cubic Meter ($)</Label>
                    <Input id="rate" type="number" defaultValue={currentBillingRates.ratePerCubicMeter} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="service-charge">Service Charge ($)</Label>
                    <Input id="service-charge" type="number" defaultValue={currentBillingRates.serviceCharge} />
                </div>
                 <div className="border-t pt-4 mt-4">
                    <h3 className="text-lg font-medium">Generate Bills</h3>
                    <p className="text-sm text-muted-foreground mb-2">Select a user to generate a new bill for.</p>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button>Generate Bills</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Generate New Bill</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will generate a new bill for the selected user. This action cannot be undone.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid gap-2">
                                <Label htmlFor="user">Select User</Label>
                                 <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a user" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {users.map(user => (
                                            <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                </div>
                                <div className="grid gap-2">
                                     <Label htmlFor="usage">Water Usage (m³)</Label>
                                    <Input id="usage" type="number" placeholder="e.g. 25" />
                                </div>
                            </div>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleGenerateBill}>Generate</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSave}>Save Settings</Button>
            </CardFooter>
        </Card>
    )
}
