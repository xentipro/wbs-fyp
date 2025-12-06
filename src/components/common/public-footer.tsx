import { Logo } from './logo';

export function PublicFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Logo iconClassName="text-chart-1" />
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © {new Date().getFullYear()} Water Billing System.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground md:text-left">
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
