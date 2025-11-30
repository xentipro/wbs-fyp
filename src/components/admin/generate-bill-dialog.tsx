'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, currentBillingRates } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

type GenerateBillDialogProps = {
    users: User[];
    onGenerateBill: (data: { userId: string, reading: number }) => void;
}

export function GenerateBillDialog({ users, onGenerateBill }: GenerateBillDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState('');
  const [reading, setReading] = useState('');
  const [amount, setAmount] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (reading) {
        const calculatedAmount = parseFloat(reading) * currentBillingRates.ratePerCubicMeter + currentBillingRates.serviceCharge;
        setAmount(calculatedAmount);
    } else {
        setAmount(0);
    }
  }, [reading])

  const handleSubmit = () => {
    if (selectedUser && reading) {
      onGenerateBill({ userId: selectedUser, reading: parseFloat(reading) });
      toast({
        title: 'Bill Generated',
        description: `A new bill has been created for the selected user.`,
      });
      setOpen(false);
      setSelectedUser('');
      setReading('');
      setAmount(0);
    } else {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: 'Please select a user and enter a meter reading.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Generate Bill</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Generate New Bill</DialogTitle>
          <DialogDescription>
            Select a customer and enter their meter reading to generate a bill.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="customer" className="text-right">
              Customer
            </Label>
            <Select onValueChange={setSelectedUser} value={selectedUser}>
                <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a customer" />
                </SelectTrigger>
                <SelectContent>
                    {users.map(user => (
                        <SelectItem key={user.id} value={user.id}>{user.name} ({user.email})</SelectItem>
                    ))}
                </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reading" className="text-right">
              Reading (m³)
            </Label>
            <Input
              id="reading"
              type="number"
              value={reading}
              onChange={(e) => setReading(e.target.value)}
              className="col-span-3"
              placeholder="e.g. 150"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
             <Label htmlFor="amount" className="text-right">
              Amount
            </Label>
            <Input
              id="amount"
              type="text"
              value={`PKR ${amount.toFixed(2)}`}
              className="col-span-3"
              disabled
              readOnly
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>Save Bill</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
