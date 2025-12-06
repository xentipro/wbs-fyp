'use client';

import { useState } from 'react';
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
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Bill } from '@/lib/data';
import { Banknote, CreditCard } from 'lucide-react';

type PaymentDialogProps = {
  bill: Bill;
  onConfirmPayment: (billId: string) => void;
};

export function PaymentDialog({ bill, onConfirmPayment }: PaymentDialogProps) {
  const [open, setOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit-card');

  const handleSubmit = () => {
    onConfirmPayment(bill.id);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">Pay Now</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete Your Payment</DialogTitle>
          <DialogDescription>
            You are paying for invoice {bill.invoiceNumber}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Amount Due</p>
            <p className="text-3xl font-bold">PKR {bill.amount.toFixed(2)}</p>
          </div>
          
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <Label htmlFor="payment-method" className="mb-2">Select Payment Method</Label>
            <div className="space-y-2">
                <Label htmlFor="credit-card" className="flex items-center gap-3 rounded-md border p-3 hover:bg-accent has-[[data-state=checked]]:border-primary">
                    <RadioGroupItem value="credit-card" id="credit-card" />
                    <CreditCard className="h-5 w-5" />
                    <span>Credit / Debit Card</span>
                </Label>
                 <Label htmlFor="mobile-wallet" className="flex items-center gap-3 rounded-md border p-3 hover:bg-accent has-[[data-state=checked]]:border-primary">
                    <RadioGroupItem value="mobile-wallet" id="mobile-wallet" />
                    <Banknote className="h-5 w-5" />
                    <span>JazzCash / EasyPaisa</span>
                </Label>
            </div>
          </RadioGroup>

        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit} className="w-full">
            Pay PKR {bill.amount.toFixed(2)}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
