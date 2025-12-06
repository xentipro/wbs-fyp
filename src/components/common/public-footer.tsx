import { Logo } from './logo';

export function PublicFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container flex flex-col items-center justify-center gap-4 py-8 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo iconClassName="text-chart-1" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} Water Billing System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
