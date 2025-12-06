'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Bill } from '@/lib/data';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

// TODO: Replace with your actual Stripe public key
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_...YOUR_KEY_HERE');

type PaymentDialogProps = {
  bill: Bill;
  onConfirmPayment: (billId: string) => void;
};

function CheckoutForm({ bill, onConfirmPayment }: PaymentDialogProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    // TODO: Step 1 - Create a Payment Intent on your server
    // You'll need to create a backend endpoint that takes an amount
    // and returns a `client_secret`.
    // Example: const response = await fetch('/api/create-payment-intent', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ amount: bill.amount * 100 }), // amount in cents
    // });
    // const { clientSecret } = await response.json();
    
    // For this example, we'll simulate a successful payment without a backend.
    // In a real app, you would use the `clientSecret` from your server here.
    
    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
        setError("Card details not found.");
        setIsProcessing(false);
        return;
    }

    // This is where you would confirm the payment with Stripe
    // const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
    //   payment_method: { card: cardElement },
    // });

    // Simulating the Stripe API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In a real app, check `paymentIntent.status`
    // if (error) {
    //   setError(error.message ?? 'An unexpected error occurred.');
    //   setIsProcessing(false);
    // } else if (paymentIntent && paymentIntent.status === 'succeeded') {
    //   onConfirmPayment(bill.id);
    // }

    // Simulating a successful payment for the prototype
    onConfirmPayment(bill.id);
    setIsProcessing(false);

  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: 'hsl(var(--foreground))',
        '::placeholder': {
          color: 'hsl(var(--muted-foreground))',
        },
      },
      invalid: {
        color: 'hsl(var(--destructive))',
        iconColor: 'hsl(var(--destructive))',
      },
    },
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-4 py-4">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Amount Due</p>
          <p className="text-3xl font-bold">PKR {bill.amount.toFixed(2)}</p>
        </div>
        
        <div className="space-y-2">
            <label className="text-sm font-medium">Card Details</label>
            <div className="rounded-md border border-input p-3">
                <CardElement options={cardElementOptions} />
            </div>
        </div>

        {error && <div className="text-destructive text-sm text-center">{error}</div>}

      </div>
      <DialogFooter>
        <Button 
          type="submit" 
          disabled={!stripe || isProcessing} 
          className="w-full"
        >
          {isProcessing ? 'Processing...' : `Pay PKR ${bill.amount.toFixed(2)}`}
        </Button>
      </DialogFooter>
    </form>
  )
}

export function PaymentDialog({ bill, onConfirmPayment }: PaymentDialogProps) {
  const [open, setOpen] = useState(false);

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
        // Reset state or perform actions when dialog closes
    }
    setOpen(isOpen);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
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
        <Elements stripe={stripePromise}>
            <CheckoutForm bill={bill} onConfirmPayment={() => {
                onConfirmPayment(bill.id);
                setOpen(false);
            }} />
        </Elements>
      </DialogContent>
    </Dialog>
  );
}
