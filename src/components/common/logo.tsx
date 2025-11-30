import { Droplets } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, iconClassName }: { className?: string, iconClassName?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Droplets className={cn("h-7 w-7 text-chart-1", iconClassName)} />
      <h1 className="text-2xl font-bold font-headline sr-only">Water Billing System</h1>
    </div>
  );
}
