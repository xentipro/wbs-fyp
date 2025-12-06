
export function PublicFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container flex h-16 items-center justify-center px-4 md:px-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Water Billing System. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
